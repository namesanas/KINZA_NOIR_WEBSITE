/**
 * KINZA NOIR website server (Cloudflare Worker).
 *
 * Serves the static site from /out, and handles one private endpoint:
 *   POST /api/order  (multipart: "payload" JSON + up to 10 "artwork" files)
 * It checks Cloudflare Turnstile (bot check), uploads up to 10 design files to HQ's private
 * storage and hands the order to HQ's `receive_web_order`. The HQ key never
 * reaches the browser.
 *
 * Settings (Cloudflare → this Worker → Settings → Variables and secrets):
 *   HQ_SUPABASE_URL          e.g. https://xxxx.supabase.co           (variable)
 *   HQ_BUSINESS_ID           the business id from HQ                 (variable)
 *   HQ_SERVICE_KEY           Supabase service_role / secret key      (SECRET)
 *   TURNSTILE_SECRET_KEY     Turnstile secret                        (SECRET)
 * Until the HQ_* values are set, /api/order answers 503 and the site falls
 * back to WhatsApp-only ordering.
 */

export interface Env {
  ASSETS: { fetch: (req: Request) => Promise<Response> };
  HQ_SUPABASE_URL?: string;
  HQ_BUSINESS_ID?: string;
  HQ_SERVICE_KEY?: string;
  TURNSTILE_SECRET_KEY?: string;
}

const MAX_FILES = 10;
const MAX_FILE_BYTES = 15 * 1024 * 1024;
const ARTWORK_TYPES: Record<string, string> = {
  "image/png": "png",
  "image/jpeg": "jpg",
  "image/webp": "webp",
  "image/svg+xml": "svg",
  "application/pdf": "pdf",
};

type Fetch = typeof fetch;

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" } });

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    if (url.pathname === "/api/order") return handleOrder(request, env, fetch);
    if (url.pathname.startsWith("/api/")) return json({ error: "not_found" }, 404);
    return env.ASSETS.fetch(request);
  },
};

export async function handleOrder(request: Request, env: Env, fetchImpl: Fetch): Promise<Response> {
  if (request.method !== "POST") return json({ error: "method_not_allowed" }, 405);
  const base = env.HQ_SUPABASE_URL?.replace(/\/+$/, "");
  if (!base || !env.HQ_BUSINESS_ID || !env.HQ_SERVICE_KEY) return json({ error: "not_configured" }, 503);

  // Same-site only: browsers always send Origin on POST.
  const origin = request.headers.get("origin");
  if (origin && new URL(origin).host !== new URL(request.url).host) return json({ error: "forbidden" }, 403);

  const len = Number(request.headers.get("content-length") ?? 0);
  if (len > MAX_FILES * MAX_FILE_BYTES + 512 * 1024) return json({ error: "too_large", message: "Files are too large." }, 413);

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return json({ error: "bad_request" }, 400);
  }

  // Bot check (skipped only if no secret is configured, e.g. a test deploy).
  if (env.TURNSTILE_SECRET_KEY) {
    const token = String(form.get("turnstile") ?? "");
    const ok = token && (await verifyTurnstile(token, env.TURNSTILE_SECRET_KEY, request.headers.get("cf-connecting-ip"), fetchImpl));
    if (!ok) return json({ error: "bot_check_failed", message: "Please complete the security check and try again." }, 400);
  }

  let payload: Record<string, unknown>;
  try {
    payload = JSON.parse(String(form.get("payload") ?? ""));
    if (!payload || typeof payload !== "object" || Array.isArray(payload)) throw new Error();
  } catch {
    return json({ error: "bad_request" }, 400);
  }
  const ref = String(payload.external_ref ?? "");
  if (!/^KN-\d{6}-\d{4,6}$/.test(ref)) return json({ error: "bad_request", message: "Bad order reference." }, 400);

  // Artwork → HQ's private "vault" bucket under <business>/web-orders/<ref>/
  const files = form.getAll("artwork").filter((f): f is File => typeof f !== "string");
  if (files.length > MAX_FILES) return json({ error: "too_many_files", message: `Attach up to ${MAX_FILES} files.` }, 400);
  const artwork: { path: string; name: string; mime: string; size: number }[] = [];
  for (const f of files) {
    const ext = ARTWORK_TYPES[f.type];
    if (!ext) return json({ error: "bad_file", message: "Artwork must be PNG, JPG, WebP, SVG or PDF." }, 400);
    if (f.size === 0 || f.size > MAX_FILE_BYTES) return json({ error: "bad_file", message: "Each file can be up to 15 MB." }, 400);
    const safe = (f.name || `artwork.${ext}`).replace(/[^A-Za-z0-9._-]+/g, "-").slice(-60);
    const path = `${env.HQ_BUSINESS_ID}/web-orders/${ref}/${crypto.randomUUID()}-${safe}`;
    const up = await fetchImpl(`${base}/storage/v1/object/vault/${path.split("/").map(encodeURIComponent).join("/")}`, {
      method: "POST",
      headers: { apikey: env.HQ_SERVICE_KEY, authorization: `Bearer ${env.HQ_SERVICE_KEY}`, "content-type": f.type, "x-upsert": "false" },
      body: f.stream(),
      // @ts-expect-error: required by fetch for streamed bodies (Workers/undici)
      duplex: "half",
    });
    if (!up.ok) return json({ error: "upload_failed", message: "We couldn't upload your artwork. Please try again or send it on WhatsApp." }, 502);
    artwork.push({ path, name: f.name || safe, mime: f.type, size: f.size });
  }

  const res = await fetchImpl(`${base}/rest/v1/rpc/receive_web_order`, {
    method: "POST",
    headers: { apikey: env.HQ_SERVICE_KEY, authorization: `Bearer ${env.HQ_SERVICE_KEY}`, "content-type": "application/json" },
    body: JSON.stringify({ p_business: env.HQ_BUSINESS_ID, p: { ...payload, artwork } }),
  });
  if (res.ok) {
    const data = (await res.json()) as { external_ref: string; duplicate: boolean };
    return json({ ok: true, ref: data.external_ref, duplicate: data.duplicate });
  }
  const err = (await res.json().catch(() => ({}))) as { message?: string; details?: string };
  // Database errors arrive as {message: code, details: sentence}
  const code = err.message && /^[a-z_]+$/.test(err.message) ? err.message : "server_error";
  const status = code === "ref_taken" ? 409 : code === "rate_limited" ? 429 : code === "server_error" ? 502 : 400;
  return json({ error: code, message: code === "server_error" ? "Something went wrong on our side." : err.details }, status);
}

async function verifyTurnstile(token: string, secret: string, ip: string | null, fetchImpl: Fetch) {
  const body = new FormData();
  body.set("secret", secret);
  body.set("response", token);
  if (ip) body.set("remoteip", ip);
  try {
    const r = await fetchImpl("https://challenges.cloudflare.com/turnstile/v0/siteverify", { method: "POST", body });
    const data = (await r.json()) as { success?: boolean };
    return Boolean(data.success);
  } catch {
    return false;
  }
}

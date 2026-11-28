import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section container page-top center notfound">
      <p className="eyebrow">404</p>
      <h1 className="h1">This page came unstitched.</h1>
      <p className="muted">The link might be old, or the piece has sold out for good.</p>
      <Link href="/shop/" className="btn btn--dark">
        Back to the shop
      </Link>
    </section>
  );
}

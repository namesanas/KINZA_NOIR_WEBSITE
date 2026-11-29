import type { Metadata } from "next";
import { CustomStudio } from "@/components/CustomStudio";

export const metadata: Metadata = { title: "Custom print studio", description: "Plan a custom tee and share your print brief with KINZA NOIR." };

export default function CustomPage() {
  return (
    <section className="container collection-page">
      <header className="page-intro">
        <p className="overline ruled">KINZA NOIR / Custom prints</p>
        <h1 className="editorial">The print <em>studio.</em></h1>
        <p>Try a colour and placement, then tell us what you have in mind. We’ll confirm the artwork and quote with you on WhatsApp.</p>
      </header>
      <CustomStudio />
    </section>
  );
}

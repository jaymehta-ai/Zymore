import type { Metadata } from "next";
import ContactForm from "@/components/contact-form";
import JsonLd from "@/components/json-ld";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";
import { ORGANIZATION_ID, ZYMORE_SITE_URL, buildBreadcrumbSchema } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Contact Zymore & Jay Mehta",
  description:
    "Tell Zymore and founder Jay Mehta (Jay Abhay Mehta) about the AI SaaS product or business workflow you want automated in weeks.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="site-shell">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "ContactPage",
              url: `${ZYMORE_SITE_URL}/contact`,
              name: "Contact Zymore",
              mainEntity: { "@id": ORGANIZATION_ID },
            },
            buildBreadcrumbSchema([
              { name: "Zymore", url: ZYMORE_SITE_URL },
              { name: "Contact", url: `${ZYMORE_SITE_URL}/contact` },
            ]),
          ],
        }}
      />
      <SiteHeader active="none" />
      <main className="contact-page">
        <section className="contact-intro reveal">
          <p className="eyebrow">Start a conversation</p>
          <h1>Tell us what you want to automate.</h1>
          <p className="lead">
            Share the manual workflows or AI SaaS product goals on your roadmap. Founder Jay Mehta and our engineering
            team will follow up directly with a focused plan to ship in weeks.
          </p>
          <div className="contact-direct">
            <span className="meta">Prefer email?</span>
            <a href="mailto:support@zymore.tech">support@zymore.tech</a>
          </div>
        </section>

        <section className="contact-form-wrap reveal delay-1" aria-label="Project enquiry form">
          <ContactForm />
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}

import ContactForm from "@/components/contact-form";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";

export const metadata = {
  title: "Talk with Our Team",
  description: "Tell Zymore about the SaaS product or business workflow you want automated in weeks.",
};

export default function ContactPage() {
  return (
    <div className="site-shell">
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

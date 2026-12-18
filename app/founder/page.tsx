import Link from "next/link";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";

export const metadata = {
  title: "Jay Abhay Mehta — Founder",
  description: "Meet Jay Abhay Mehta, founder and principal engineer of Zymore, leading fast-delivering AI SaaS and open-source AI engineering.",
};

export default function FounderPage() {
  return (
    <div className="site-shell">
      <SiteHeader active="about" />
      <main className="about-page founder-page">
        <section className="about-hero reveal">
          <p className="eyebrow">Founder &amp; Principal Engineer · Zymore</p>
          <h1>Jay Abhay Mehta</h1>
          <p className="lead">
            Architecting fast-delivering AI SaaS platforms, end-to-end business automation, and open-source AI tooling
            from first principles.
          </p>
        </section>

        <section className="about-story reveal delay-1">
          <p className="meta">Founder story</p>
          <div>
            <h2>Closing the gap between slow promises and shipping software.</h2>
            <p>
              Jay graduated with a Bachelor of Computer Applications in 2025 and started his career building applied AI
              automation and full-stack workflow systems. During a nine-month internship, he saw first-hand how often
              enterprise software engagements stalled behind layers of overhead without giving clients decisive speed
              or technical craftsmanship.
            </p>
            <p>
              He founded Zymore with a sharper standard: stay close to the architecture, build with deep technical
              rigor, and deliver production AI SaaS systems that automate core business operations in weeks rather
              than dragging through multi-quarter cycles.
            </p>
            <p>
              Beyond client SaaS engineering, Jay authors independent research on AI safety and human cognition
              (including published work on Zenodo) and directs Zymore Labs&apos; open-source community contributions—spanning
              Veil, BoundaryWard, and Zymor Health.
            </p>
          </div>
        </section>

        <section className="founder-values reveal delay-2">
          <div>
            <p className="meta">Operating philosophy</p>
            <h2>Direct leadership. High-velocity execution.</h2>
          </div>
          <p>
            Working directly with Jay and Zymore&apos;s compact engineering team means clear architectural decisions,
            transparent milestones, and resilient AI software built cleanly from day one.
          </p>
        </section>

        <p className="founder-back-link"><Link href="/about">&larr; Back to About Us</Link></p>
      </main>
      <SiteFooter />
    </div>
  );
}

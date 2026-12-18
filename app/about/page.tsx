import Link from "next/link";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";

export const metadata = {
  title: "About Us",
  description: "Learn how Zymore builds and ships AI-based SaaS and business automation in weeks, led by founder Jay Mehta.",
};

export default function AboutPage() {
  return (
    <div className="site-shell">
      <SiteHeader active="about" />
      <main className="about-page">
        <section className="about-hero reveal">
          <p className="eyebrow">About Zymore</p>
          <h1>Fast-delivering AI SaaS that automates how businesses actually work.</h1>
          <p className="lead">
            Zymore is an AI-based SaaS and business automation company helping teams eliminate repetitive
            operations with dependable software shipped in weeks rather than months.
          </p>
        </section>

        <section className="about-story reveal delay-1">
          <p className="meta">How Zymore began</p>
          <div>
            <h2>Built to ship stronger engineering, faster.</h2>
            <p>
              Zymore was founded by Jay Abhay Mehta after seeing first-hand how much potential AI SaaS and
              workflow automation had to transform day-to-day business operations. Jay graduated with a Bachelor
              of Computer Applications in 2025 and began his career building applied AI systems and automation pipelines.
            </p>
            <p>
              During a nine-month internship, he saw client engagements move slowly while technical depth and
              engineering care fell short of what businesses were paying for. Rather than follow a sluggish agency
              template, he started Zymore to pair hands-on architecture with rapid product delivery—taking core
              SaaS and automation workflows from scoping to live deployment in weeks.
            </p>
            <p>
              Alongside commercial SaaS engineering, Zymore leads open-source community contributions through Zymore
              Labs—building public tools like Veil, BoundaryWard, and Zymor Health while keeping security and human
              control at the center of every release.
            </p>
          </div>
        </section>

        <section className="about-founder reveal delay-2">
          <div>
            <p className="meta">Founder &amp; Principal Engineer</p>
            <h2>Jay Abhay Mehta</h2>
            <p>
              Discover the engineering vision, speed-to-production discipline, and open-source leadership behind
              Zymore&apos;s AI SaaS platform builds.
            </p>
            <Link className="about-founder-link" href="/founder">
              Read the founder story <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
          <div className="about-founder-mark" aria-hidden="true">
            <span>JM</span>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}

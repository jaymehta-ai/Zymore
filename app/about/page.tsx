import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/json-ld";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";
import { FounderAvatarMotion, ZymoreLineLogo } from "@/components/zymore-line-motion";
import { FOUNDER_ID, ORGANIZATION_ID, ZYMORE_SITE_URL, buildBreadcrumbSchema } from "@/lib/seo";

export const metadata: Metadata = {
  title: "About Zymore & Zymore Labs",
  description:
    "Learn how Zymore builds and ships AI-based SaaS and business automation in weeks, founded by Jay Abhay Mehta (Jay Mehta) alongside Zymore Labs open source.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div className="site-shell">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "AboutPage",
              url: `${ZYMORE_SITE_URL}/about`,
              name: "About Zymore & Zymore Labs",
              mainEntity: { "@id": ORGANIZATION_ID },
              author: { "@id": FOUNDER_ID },
            },
            buildBreadcrumbSchema([
              { name: "Zymore", url: ZYMORE_SITE_URL },
              { name: "About", url: `${ZYMORE_SITE_URL}/about` },
            ]),
          ],
        }}
      />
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
              template, he started Zymore to pair hands-on architecture with rapid product delivery, taking core
              SaaS and automation workflows from scoping to live deployment in weeks.
            </p>
            <p>
              Alongside commercial SaaS engineering, Zymore leads open-source community contributions through Zymore
              Labs, building public tools like Veil, BoundaryWard, and Zymore Health while keeping security and human
              control at the center of every release.
            </p>
          </div>
        </section>

        <section className="about-story reveal delay-1" id="zymore-labs">
          <div className="about-labs-meta">
            <p className="meta">Open Source &amp; R&amp;D</p>
            <div className="about-labs-badge" aria-hidden="true">
              <ZymoreLineLogo showWordmark compact />
              <span className="about-labs-label">Labs</span>
            </div>
          </div>
          <div>
            <h2>What is Zymore Labs?</h2>
            <p>
              <strong>Zymore Labs</strong> (<a href="https://labs.zymore.tech" target="_blank" rel="noreferrer">labs.zymore.tech</a>) is Zymore&apos;s open-source engineering and experimental systems laboratory. It is where we build foundational AI tooling in public, turning security, desktop automation, and small-model research into freely available software with transparent documentation and honest limits.
            </p>
            <p>
              Flagship community releases under Zymore Labs include <strong>Veil</strong> (a capture-excluded Windows voice and vision desktop AI copilot), <strong>BoundaryWard</strong> (a runtime Information Flow Control firewall for tool-using AI agents), <strong>ZYMORE ZT-1</strong> (an 80M-parameter transformer trained from scratch to run in under 500 MB VRAM), and <strong>Zymore Health</strong> (an interoperable FHIR R4 clinical vault workbench).
            </p>
          </div>
        </section>

        <section className="about-founder about-founder--recessed reveal delay-2">
          <div>
            <p className="meta">Founder &amp; Principal Engineer</p>
            <h2>
              Jay Mehta<span className="sr-only"> (Jay Abhay Mehta)</span>
            </h2>
            <p>
              Discover the engineering vision, speed-to-production discipline, and open-source leadership behind
              Zymore&apos;s AI SaaS platform builds.
            </p>
            <Link className="about-founder-link" href="/founder">
              Read the founder story <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
          <div className="about-founder-mark">
            <FounderAvatarMotion size={148} />
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}

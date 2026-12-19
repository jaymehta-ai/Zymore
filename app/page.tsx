import type { Metadata } from "next";
import Image from "next/image";
import FeaturedArticles from "@/components/featured-articles";
import JsonLd from "@/components/json-ld";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";
import { FounderAvatarMotion, ZymoreHeroOrbit, ZymoreLineLogo } from "@/components/zymore-line-motion";
import { getPublicPosts } from "@/lib/posts";
import {
  FOUNDER_ID,
  ORGANIZATION_ID,
  ZYMORE_FAQ_ITEMS,
  ZYMORE_SITE_URL,
  buildFaqSchema,
} from "@/lib/seo";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Zymore | Fast-Delivering AI SaaS & Business Automation - Jay Mehta",
  description:
    "Zymore (Zymore Technologies), founded by Jay Abhay Mehta (Jay Mehta), builds custom AI SaaS products, agentic workflows, and business automation shipped in weeks.",
  alternates: { canonical: "/" },
};

export default async function HomePage() {
  const posts = await getPublicPosts();
  const articles = posts.slice(0, 8).map(({ slug, title, excerpt, published, category, coverImage, coverAlt }) => ({
    slug, title, excerpt, published, category, coverImage, coverAlt,
  }));

  return (
    <div className="site-shell">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "WebPage",
              "@id": `${ZYMORE_SITE_URL}/#webpage`,
              url: ZYMORE_SITE_URL,
              name: "Zymore | AI SaaS & Rapid Business Automation - Founded by Jay Abhay Mehta",
              about: { "@id": ORGANIZATION_ID },
              author: { "@id": FOUNDER_ID },
            },
            buildFaqSchema(ZYMORE_FAQ_ITEMS),
          ],
        }}
      />
      <SiteHeader active="home" />
      <main>
        <section className="home-hero research-hero reveal">
          <ZymoreHeroOrbit />
          <div className="hero-center">
            <p className="eyebrow">AI SaaS · Business Automation · Built in Weeks</p>
            <h1>
              <span className="hero-line">AI SaaS &amp; business automation</span>
              <span className="hero-line">shipped in weeks, not months.</span>
            </h1>
            <p className="lead">
              Founded by Jay Mehta, Zymore builds custom AI-powered SaaS products, agentic workflows,
              and resilient automation software tailored around how your business operates.
            </p>
            <div className="hero-cta center">
              <Link className="btn btn-primary" href="/contact">
                Launch in weeks <span aria-hidden="true">→</span>
              </Link>
              <Link className="btn btn-ghost" href="/founder">
                Meet Founder Jay Mehta <span aria-hidden="true">→</span>
              </Link>
            </div>
            <p className="hero-note">High-velocity AI SaaS · Workflow automation · Open-source engineering</p>
          </div>
        </section>

        <section className="work-section reveal delay-1" id="our-work" aria-labelledby="work-title">
          <div className="work-heading">
            <p className="eyebrow">Execution &amp; Ecosystem</p>
            <h2 id="work-title">From manual bottlenecks to production AI SaaS.</h2>
            <p>Zymore combines rapid commercial SaaS engineering with open-source tooling and independent technical research.</p>
          </div>
          <div className="work-grid">
            <Link className="work-card work-card-research" href="/technical-capabilities">
              <span className="work-card-index">01 / AI SaaS Studio</span>
              <span className="work-card-mark" aria-hidden="true">Z</span>
              <span className="work-card-title">Rapid Business Automation</span>
              <span className="work-card-description">Shipping production automation in weeks, not months, custom AI SaaS apps, guarded LLM agents, and end-to-end workflow orchestration.</span>
              <span className="work-card-pills">
                <span>AI SaaS (Next.js · Python)</span>
                <span>Guarded LLM Agents &amp; n8n</span>
                <span>Local Inference &amp; LoRA</span>
                <span>OCR · Docker · CI/CD</span>
              </span>
              <span className="work-card-link">Explore technical capabilities <span aria-hidden="true">→</span></span>
            </Link>
            <a className="work-card work-card-labs" href="https://labs.zymore.tech" target="_blank" rel="noreferrer">
              <span className="work-card-top">
                <span className="work-card-index">02 / Open Source</span>
                <span className="work-card-labs-brand">
                  <ZymoreLineLogo showWordmark compact />
                  <span>Labs</span>
                </span>
              </span>
              <span className="work-card-mark" aria-hidden="true">L</span>
              <span className="work-card-title">Zymore Labs</span>
              <span className="work-card-description">Open-source community contributions including Veil, BoundaryWard, ZYMORE ZT-1, and Zymore Health, built in the open.</span>
              <span className="work-card-link">Visit labs.zymore.tech <span aria-hidden="true">↗</span></span>
            </a>
          </div>
        </section>

        <section className="about-founder about-founder--recessed reveal delay-1" aria-labelledby="home-founder-title">
          <div>
            <p className="meta">Founder &amp; Principal Engineer · Jay Mehta</p>
            <h2 id="home-founder-title">Led directly by the builder behind every system.</h2>
            <p>
              Shipping production automation in weeks, not months. Jay Mehta founded Zymore to replace bloated,
              slow-moving software engagements with sharp architecture, direct engineering accountability, and
              fast-delivering AI SaaS products built for operational leverage.
            </p>
            <Link className="about-founder-link" href="/founder">
              Read Jay Mehta&apos;s founder story <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
          <div className="about-founder-mark">
            <FounderAvatarMotion size={148} />
          </div>
        </section>

        <section className="client-track-record reveal delay-1" aria-labelledby="client-proof-title">
          <p className="eyebrow">Production Track Record · Focused Execution</p>
          <h2 id="client-proof-title">Delivered for 2–4 clients - engineered to ship fast and hold up under real operations.</h2>
          <div className="client-track-grid">
            <p>
              Across two to four direct client engagements, Zymore has turned multi-step manual bottlenecks into
              dependable AI SaaS products and automated operational workflows. Every build begins by stripping
              away brittle spreadsheets and hand-offs, then shipping an end-to-end production release in weeks
              rather than multi-quarter agency timelines.
            </p>
            <p>
              Each system pairs clear user dashboards, guarded LLM orchestration, structured JSON extraction, and
              automated error fallbacks with deterministic human approval thresholds, so founders and operators get
              measurable leverage without sacrificing control or reliability.
            </p>
          </div>
        </section>

        <FeaturedArticles articles={articles} />

        <section className="aeo-faq reveal delay-2" aria-labelledby="home-faq-title">
          <p className="eyebrow">Key Questions · Zymore &amp; Jay Mehta</p>
          <h2 id="home-faq-title">Fast facts about Zymore</h2>
          <div className="aeo-faq-grid">
            {ZYMORE_FAQ_ITEMS.map((item) => (
              <article className="aeo-faq-item" key={item.question}>
                <h3>{item.question}</h3>
                <p>{item.answer}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="home-resources reveal delay-2" aria-label="Explore more from Zymore">
          <Link className="home-resource-link" href="/technical-capabilities">
            <span><span className="meta">SaaS architecture &amp; stack</span><strong>Technical capabilities</strong></span>
            <span aria-hidden="true">→</span>
          </Link>
          <a className="home-resource-link" href="https://research.zymore.tech" target="_blank" rel="noreferrer">
            <span><span className="meta">Applied safety &amp; governance</span><strong>Zymore Research</strong></span>
            <span aria-hidden="true">↗</span>
          </a>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}

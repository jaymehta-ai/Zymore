import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import JsonLd from "@/components/json-ld";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";
import {
  DEVPOST_URL,
  FOUNDER_FAQ_ITEMS,
  FOUNDER_ID,
  FOUNDER_URL,
  GITHUB_PROFILE_URL,
  INSTAGRAM_URL,
  LABS_SITE_URL,
  LINKEDIN_URL,
  ORCID_URL,
  RESEARCH_SITE_URL,
  SUPPORT_EMAIL,
  ZENODO_PAPER_URL,
  ZYMORE_SITE_URL,
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildFounderPersonSchema,
} from "@/lib/seo";

export const metadata: Metadata = {
  title: "Jay Mehta - Founder of Zymore & Zymore Health",
  description:
    "Official profile of Jay Mehta, founder and principal engineer of Zymore, Zymore Labs, and Zymore Health, and Google Buildathon Qualifier (Top 100 Across India). Fast-delivering AI SaaS, open-source AI systems, and published AI research.",
  alternates: {
    canonical: "/founder",
  },
  openGraph: {
    type: "profile",
    title: "Jay Mehta - Founder of Zymore & Zymore Health",
    description:
      "Official profile of Jay Mehta, founder of Zymore, Zymore Labs, and Zymore Health, and Google Buildathon Qualifier (Top 100 Across India).",
    url: FOUNDER_URL,
    firstName: "Jay",
    lastName: "Mehta",
    username: "jaymehta-ai",
    images: [{ url: "/og-zymore.png", width: 1200, height: 630, alt: "Jay Mehta - Zymore" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Jay Mehta - Founder & Principal Engineer",
    description: "Founder & Principal Engineer of Zymore and Zymore Labs. Building fast-delivering AI SaaS and open-source AI tools.",
    images: ["/og-zymore.png"],
  },
};

export default function FounderPage() {
  return (
    <div className="site-shell">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "ProfilePage",
              "@id": `${FOUNDER_URL}#profilepage`,
              url: FOUNDER_URL,
              name: "Jay Mehta - Founder & Principal Engineer of Zymore",
              mainEntity: { "@id": FOUNDER_ID },
              about: buildFounderPersonSchema(),
            },
            buildFaqSchema(FOUNDER_FAQ_ITEMS),
            buildBreadcrumbSchema([
              { name: "Zymore", url: ZYMORE_SITE_URL },
              { name: "Founder - Jay Mehta", url: FOUNDER_URL },
            ]),
          ],
        }}
      />
      <SiteHeader active="about" />
      <main className="about-page founder-page">
        <section className="about-hero founder-hero-banner reveal">
          <div className="founder-hero-bg" aria-hidden="true">
            <Image
              src="/founder-banner.jpg"
              alt=""
              fill
              priority
              sizes="100vw"
              className="founder-hero-bg-img"
            />
          </div>
          <div className="founder-hero-grid">
            <div className="founder-avatar-ring">
              <Image
                src="/founder-portrait.jpg"
                alt="Jay Mehta at Google DeepMind Startup Buildathon India 2026"
                width={180}
                height={180}
                priority
                className="founder-avatar-img"
              />
            </div>
            <div className="founder-hero-copy">
              <p className="eyebrow">Founder &amp; Principal Engineer · Zymore · Zymore Health</p>
              <h1>
                Jay Mehta<span className="sr-only"> (Jay Abhay Mehta)</span>
              </h1>
              <p className="lead">
                Founder of Zymore, Zymore Labs, and Zymore Health, architecting fast-delivering AI SaaS platforms,
                end-to-end business automation, and open-source AI tooling from first principles.
              </p>
              <div className="founder-links-row" aria-label="Verified founder profiles">
                <a href={LINKEDIN_URL} target="_blank" rel="noreferrer">LinkedIn ↗</a>
                <a href={GITHUB_PROFILE_URL} target="_blank" rel="noreferrer">GitHub @jaymehta-ai ↗</a>
                <a href={DEVPOST_URL} target="_blank" rel="noreferrer">Devpost ↗</a>
                <a href={ORCID_URL} target="_blank" rel="noreferrer">ORCID 0009-0008-0375-0268 ↗</a>
                <a href={ZENODO_PAPER_URL} target="_blank" rel="noreferrer">Zenodo Research ↗</a>
                <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer">Instagram @alwaysonsidequest ↗</a>
                <a href={LABS_SITE_URL} target="_blank" rel="noreferrer">Zymore Labs ↗</a>
                <a href={RESEARCH_SITE_URL} target="_blank" rel="noreferrer">Zymore Research ↗</a>
                <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>
              </div>
            </div>
          </div>
        </section>

        <section className="about-story reveal delay-1">
          <p className="meta">Founder story</p>
          <div>
            <h2>Closing the gap between slow promises and shipping software.</h2>
            <p>
              Jay Mehta graduated with a Bachelor of Computer Applications in 2025 and started his
              career building applied AI automation and full-stack workflow systems. During a nine-month internship, he
              saw first-hand how often enterprise software engagements stalled behind layers of overhead without giving
              clients decisive speed or technical craftsmanship.
            </p>
            <p>
              He founded Zymore with a sharper standard: stay close to the architecture, build with deep technical
              rigor, and deliver production AI SaaS systems that automate core business operations in weeks rather
              than dragging through multi-quarter cycles.
            </p>
            <p>
              Beyond client SaaS engineering, Jay authors independent research on AI safety and human cognition
              (including published work on Zenodo) and directs Zymore Labs&apos; open-source community contributions, spanning
              Veil, BoundaryWard, ZYMORE ZT-1, and Zymore Health.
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

        <section className="about-story founder-achievements reveal delay-2" aria-labelledby="founder-achievements-title">
          <p className="meta">Achievements</p>
          <div>
            <h2 id="founder-achievements-title">Recognition &amp; milestones.</h2>
            <p>
              <strong>Google Buildathon Qualifier, Top 100 Across India (2026)</strong>, recognized among the top 100
              builders nationwide at Google DeepMind and Google Cloud Startup Buildathon India.
            </p>
          </div>
        </section>

        <section className="about-story founder-personal reveal delay-2" aria-labelledby="founder-personal-title">
          <p className="meta">Beyond engineering</p>
          <div>
            <h2 id="founder-personal-title">Solo travel, music, hands-on making &amp; training.</h2>
            <p>
              Outside of shipping software, Jay spends time on the road through solo travel, writes songs and poetry,
              sings, and plays multiple musical instruments.
            </p>
            <p>
              He likes working with his hands, building wooden tables from scratch, fixing and renovating old bikes,
              and cooking meals for his family, alongside informal MMA and boxing sessions on the heavy punching bag.
            </p>
            <div className="work-card-pills" style={{ marginTop: 18 }}>
              <span>Solo travel</span>
              <span>Songwriting &amp; poetry</span>
              <span>Singing &amp; instruments</span>
              <span>Building tables &amp; bike restoration</span>
              <span>Cooking for family</span>
              <span>MMA &amp; boxing bag work</span>
            </div>
          </div>
        </section>

        <section className="aeo-faq reveal delay-2" aria-labelledby="founder-faq-title">
          <p className="eyebrow">Profile Summary &amp; Quick Facts</p>
          <h2 id="founder-faq-title">About Jay Mehta &amp; Zymore</h2>
          <div className="aeo-faq-grid">
            {FOUNDER_FAQ_ITEMS.map((item) => (
              <article className="aeo-faq-item" key={item.question}>
                <h3>{item.question}</h3>
                <p>{item.answer}</p>
              </article>
            ))}
          </div>
        </section>

        <p className="founder-back-link"><Link href="/about">&larr; Back to About Us</Link></p>
      </main>
      <SiteFooter />
    </div>
  );
}

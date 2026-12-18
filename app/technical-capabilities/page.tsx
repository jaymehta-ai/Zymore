import type { Metadata } from "next";
import JsonLd from "@/components/json-ld";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";
import { ORGANIZATION_ID, ZYMORE_SITE_URL, buildBreadcrumbSchema } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Technical Capabilities — AI SaaS & Business Automation",
  description:
    "Full-stack AI SaaS engineering, business workflow automation, LLM orchestration, and deployment infrastructure built at Zymore by Jay Mehta.",
  alternates: { canonical: "/technical-capabilities" },
};

const capabilityGroups = [
  {
    number: "01",
    title: "AI SaaS product engineering",
    description: "Designing and shipping multi-tenant AI SaaS platforms, customer dashboards, role-based access controls, and production APIs in weeks rather than months.",
    items: ["Next.js", "React", "TypeScript", "Node.js", "Python", "REST & Webhook APIs"],
  },
  {
    number: "02",
    title: "Business workflow & agent orchestration",
    description: "Automating repetitive back-office, support, CRM, and document-heavy workflows with guarded tool-calling agents and reliable fallback pipelines.",
    items: ["n8n", "Custom agent pipelines", "Tool-use guardrails", "CRM & ERP connectors", "Human-in-the-loop review"],
  },
  {
    number: "03",
    title: "Machine learning & model adaptation",
    description: "Selecting and evaluating models against defined business metrics, then fine-tuning where specialized accuracy improves ROI.",
    items: ["Model evaluation", "Supervised fine-tuning", "LoRA / QLoRA", "PEFT", "Hugging Face Transformers", "TRL"],
  },
  {
    number: "04",
    title: "Low-latency local & cloud inference",
    description: "Running quantized open models or cloud LLM gateways with strict latency budgets, structured outputs, and predictable unit economics.",
    items: ["Whisper large-v3", "CTranslate2", "Llama 3 8B Instruct", "AWQ quantization", "Structured JSON outputs", "Inference gateways"],
  },
  {
    number: "05",
    title: "Document & multimodal automation",
    description: "Extracting structured business records from invoices, PDFs, screenshots, and voice streams for downstream SaaS pipelines.",
    items: ["OCR pipelines", "Vision-language models", "Document parsing", "Voice-to-action", "Structured extraction"],
  },
  {
    number: "06",
    title: "Containers, security & rapid deployment",
    description: "Shipping repeatable builds with automated CI/CD, observability, and tight scope control so production launches happen on schedule.",
    items: ["Docker", "Kubernetes", "Vercel", "CI/CD", "Vercel Blob", "Security boundaries"],
  },
];

export default function TechnicalCapabilitiesPage() {
  return (
    <div className="site-shell">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Service",
              name: "Zymore AI SaaS & Business Automation Engineering",
              provider: { "@id": ORGANIZATION_ID },
              serviceType: "Custom AI SaaS Development & Business Workflow Automation",
              url: `${ZYMORE_SITE_URL}/technical-capabilities`,
              hasOfferCatalog: {
                "@type": "OfferCatalog",
                name: "Technical Capabilities",
                itemListElement: capabilityGroups.map((group) => ({
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: group.title,
                    description: group.description,
                  },
                })),
              },
            },
            buildBreadcrumbSchema([
              { name: "Zymore", url: ZYMORE_SITE_URL },
              { name: "Technical Capabilities", url: `${ZYMORE_SITE_URL}/technical-capabilities` },
            ]),
          ],
        }}
      />
      <SiteHeader active="capabilities" />
      <main className="editorial-page capabilities-page">
        <header className="editorial-page-heading reveal">
          <p className="eyebrow">AI SaaS · Business Automation · Rapid Execution</p>
          <h1>Technical Capabilities</h1>
          <p className="lead">
            Engineering full-stack AI SaaS products, autonomous business workflows, and hardened inference pipelines
            built to move from kickoff to production in weeks.
          </p>
        </header>

        <section className="capability-groups reveal delay-1" aria-label="Technical stack and capabilities">
          {capabilityGroups.map((group) => (
            <article className="capability-group" key={group.number}>
              <span className="capability-number">{group.number}</span>
              <div className="capability-group-copy">
                <h2>{group.title}</h2>
                <p>{group.description}</p>
              </div>
              <ul className="capability-tags">
                {group.items.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </article>
          ))}
        </section>

        <section className="storage-note reveal delay-2" aria-labelledby="delivery-title">
          <div>
            <p className="eyebrow">Delivery cadence</p>
            <h2 id="delivery-title">Built to reach production in weeks.</h2>
          </div>
          <div className="storage-note-copy">
            <p><strong>Focused sprints over bloated roadmaps:</strong> Zymore scopes the highest-leverage manual bottlenecks first, ships a working AI SaaS release early, and iterates against real operational usage.</p>
            <p>Published site articles and media use <strong>Vercel Blob</strong> in production with local JSON backing during development.</p>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}

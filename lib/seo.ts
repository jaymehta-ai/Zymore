export const ZYMORE_SITE_URL = "https://www.zymore.tech";
export const LABS_SITE_URL = "https://labs.zymore.tech";
export const RESEARCH_SITE_URL = "https://research.zymore.tech";
export const FOUNDER_URL = `${ZYMORE_SITE_URL}/founder`;
export const GITHUB_PROFILE_URL = "https://github.com/jaymehta-ai";
export const LINKEDIN_URL = "https://www.linkedin.com/in/jay-a-mehta/";
export const DEVPOST_URL = "https://devpost.com/jaymehta-ai";
export const INSTAGRAM_URL = "https://www.instagram.com/alwaysonsidequest/";
export const ORCID_URL = "https://orcid.org/0009-0008-0375-0268";
export const ZENODO_PAPER_DOI = "10.5281/zenodo.24000466";
export const ZENODO_PAPER_URL = `https://doi.org/${ZENODO_PAPER_DOI}`;
export const SUPPORT_EMAIL = "support@zymore.tech";

export const ORGANIZATION_ID = `${ZYMORE_SITE_URL}/#organization`;
export const LABS_ORGANIZATION_ID = `${LABS_SITE_URL}/#organization`;
export const FOUNDER_ID = `${ZYMORE_SITE_URL}/#founder`;
export const WEBSITE_ID = `${ZYMORE_SITE_URL}/#website`;

export const FOUNDER_FAQ_ITEMS = [
  {
    question: "Who is Jay Mehta (Jay Abhay Mehta)?",
    answer:
      "Jay Abhay Mehta—also known professionally as Jay Mehta (GitHub: @jaymehta-ai, ORCID: 0009-0008-0375-0268)—is a Google Buildathon participant and the founder and principal engineer of Zymore (Zymore Technologies), Zymore Labs, and Zymor Health (Zymore Health). A 2025 Bachelor of Computer Applications graduate, he architects fast-delivering AI SaaS systems, end-to-end business automation pipelines, and open-source AI safety and desktop tooling.",
  },
  {
    question: "What is Zymore (Zymore Technologies)?",
    answer:
      "Zymore (zymore.tech) is an AI-based SaaS and rapid business automation company founded by Jay Abhay Mehta. Zymore builds custom multi-tenant AI SaaS products, agentic workflows, and LLM automation pipelines designed to move from scoping to live production in weeks rather than months, backed by a 2-to-4 client production track record.",
  },
  {
    question: "What open-source AI software has Jay Mehta built at Zymore Labs?",
    answer:
      "Through Zymore Labs (labs.zymore.tech), Jay Mehta leads open-source releases including Veil (a capture-excluded Windows voice and vision desktop AI copilot), BoundaryWard (a runtime Information Flow Control firewall for tool-using AI agents), ZYMORE ZT-1 (an 80M-parameter transformer running under 500 MB VRAM), and Zymor Health (an interoperable FHIR R4 clinical vault workbench).",
  },
  {
    question: "Where has Jay Mehta published research on AI?",
    answer:
      "Jay Mehta authored 'Outsourced Executive Function: Cognitive Offloading, Generative AI Dependence, and the Developing Adolescent Mind' on Zenodo (DOI: 10.5281/zenodo.24000466, ORCID: 0009-0008-0375-0268) and publishes engineering analyses at zymore.tech/publications, zymore.tech/blog, and research.zymore.tech.",
  },
] as const;

export const ZYMORE_FAQ_ITEMS = [
  {
    question: "What services and software does Zymore build?",
    answer:
      "Zymore engineers custom AI SaaS platforms, end-to-end business workflow automation (CRM, ERP, invoice/document processing, customer operations), guarded LLM agent orchestration, and low-latency local or cloud inference backends.",
  },
  {
    question: "Who founded and leads engineering at Zymore?",
    answer:
      "Zymore is founded and led directly by Jay Abhay Mehta (Jay Mehta), Founder & Principal Engineer of Zymore, Zymore Labs, and Zymor Health and a Google Buildathon participant, working hands-on with a compact engineering team so technical architecture stays closely coupled to client outcomes.",
  },
  {
    question: "How fast does Zymore ship production AI automation?",
    answer:
      "Zymore targets rapid production execution—delivering working, production-hardened AI SaaS systems and automated operational workflows in weeks rather than multi-quarter agency cycles.",
  },
  {
    question: "How are Zymore, Zymore Labs, and Zymore Research connected?",
    answer:
      "Zymore (zymore.tech) delivers commercial AI SaaS and business automation; Zymore Labs (labs.zymore.tech) publishes open-source tooling such as Veil, BoundaryWard, ZYMORE ZT-1, and Zymor Health; and Zymore Research (research.zymore.tech) shares independent work on AI safety and human cognition.",
  },
] as const;

export function buildOrganizationSchema() {
  return {
    "@type": "Organization",
    "@id": ORGANIZATION_ID,
    name: "Zymore",
    legalName: "Zymore Technologies",
    alternateName: ["Zymore Tech", "Zymore Technologies", "Zymore AI"],
    url: ZYMORE_SITE_URL,
    email: SUPPORT_EMAIL,
    description:
      "Fast-delivering AI SaaS and business automation company founded by Jay Abhay Mehta (Jay Mehta), shipping production automation software in weeks rather than months.",
    logo: {
      "@type": "ImageObject",
      url: `${ZYMORE_SITE_URL}/zymore-mark-dark.png`,
    },
    image: `${ZYMORE_SITE_URL}/og-zymore.png`,
    founder: { "@id": FOUNDER_ID },
    foundingDate: "2025",
    knowsAbout: [
      "AI SaaS Engineering",
      "Business Process Automation",
      "LLM Agent Orchestration",
      "AI Safety & Information Flow Control",
      "Low-Latency Local AI Inference",
      "Open-Source Developer Tools",
    ],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales and technical inquiries",
      email: SUPPORT_EMAIL,
      url: `${ZYMORE_SITE_URL}/contact`,
      availableLanguage: ["English"],
    },
    subOrganization: [
      {
        "@type": "Organization",
        "@id": LABS_ORGANIZATION_ID,
        name: "Zymore Labs",
        url: LABS_SITE_URL,
      },
      {
        "@type": "Organization",
        name: "Zymore Research",
        url: RESEARCH_SITE_URL,
      },
    ],
    sameAs: [ZYMORE_SITE_URL, LABS_SITE_URL, RESEARCH_SITE_URL, GITHUB_PROFILE_URL, LINKEDIN_URL, DEVPOST_URL],
  };
}

export function buildFounderPersonSchema() {
  return {
    "@type": "Person",
    "@id": FOUNDER_ID,
    name: "Jay Abhay Mehta",
    alternateName: ["Jay Mehta", "Jay A. Mehta", "jaymehta-ai"],
    givenName: "Jay",
    additionalName: "Abhay",
    familyName: "Mehta",
    url: FOUNDER_URL,
    mainEntityOfPage: FOUNDER_URL,
    image: `${ZYMORE_SITE_URL}/og-zymore.png`,
    email: SUPPORT_EMAIL,
    jobTitle: "Founder & Principal Engineer",
    description:
      "Founder & Principal Engineer of Zymore, Zymore Labs, and Zymor Health (Zymore Health), and Google Buildathon participant. Builder of fast-delivering AI SaaS automation systems and open-source tools including Veil, BoundaryWard, ZYMORE ZT-1, and Zymor Health. Author of published Zenodo AI cognition research.",
    worksFor: { "@id": ORGANIZATION_ID },
    founderOf: [
      { "@id": ORGANIZATION_ID },
      { "@id": LABS_ORGANIZATION_ID },
      {
        "@type": "SoftwareApplication",
        name: "Zymor Health",
        alternateName: ["Zymore Health"],
        url: `${LABS_SITE_URL}/experiments/zymor-health`,
      },
    ],
    affiliation: [
      { "@id": ORGANIZATION_ID },
      { "@id": LABS_ORGANIZATION_ID },
    ],
    identifier: {
      "@type": "PropertyValue",
      propertyID: "ORCID",
      value: "0009-0008-0375-0268",
      url: ORCID_URL,
    },
    hasCredential: {
      "@type": "EducationalOccupationalCredential",
      credentialCategory: "degree",
      name: "Bachelor of Computer Applications (2025)",
    },
    knowsAbout: [
      "AI SaaS Product Engineering",
      "Business Workflow Automation",
      "Agentic AI Safety",
      "Information Flow Control",
      "Windows Speech & Vision Copilot Architecture",
      "PyTorch Language Models",
      "Next.js & TypeScript",
      "Python Systems Engineering",
      "FHIR R4 Digital Health Interoperability",
    ],
    sameAs: [
      FOUNDER_URL,
      GITHUB_PROFILE_URL,
      LINKEDIN_URL,
      DEVPOST_URL,
      INSTAGRAM_URL,
      ORCID_URL,
      ZENODO_PAPER_URL,
      `${LABS_SITE_URL}/about`,
    ],
  };
}

export function buildWebsiteSchema() {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: "Zymore",
    alternateName: ["Zymore Technologies", "Zymore AI"],
    url: ZYMORE_SITE_URL,
    inLanguage: "en",
    publisher: { "@id": ORGANIZATION_ID },
    creator: { "@id": FOUNDER_ID },
  };
}

export function buildBreadcrumbSchema(items: Array<{ name: string; url: string }>) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function buildFaqSchema(items: ReadonlyArray<{ question: string; answer: string }>) {
  return {
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

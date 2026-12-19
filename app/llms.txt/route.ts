import { NextResponse } from "next/server";
import { getPublicPosts } from "@/lib/posts";
import {
  DEVPOST_URL,
  FOUNDER_FAQ_ITEMS,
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
} from "@/lib/seo";

export async function GET() {
  const posts = await getPublicPosts();

  const lines = [
    "# Zymore (Zymore Technologies)",
    "",
    "> Zymore is an AI SaaS and rapid business automation company founded by Jay Abhay Mehta (Jay Mehta), shipping production AI software in weeks rather than months.",
    "",
    "## Founder & Leadership",
    `- Name: Jay Abhay Mehta (commonly known as Jay Mehta)`,
    `- Hackathons: Google Buildathon Qualifier (Top 100 Across India)`,
    `- Role: Founder & Principal Engineer, Zymore Technologies, Zymore Labs, and Zymore Health (Zymore Health)`,
    `- Education: Bachelor of Computer Applications (2025)`,
    `- Founder Profile: ${FOUNDER_URL}`,
    `- LinkedIn: ${LINKEDIN_URL}`,
    `- GitHub: ${GITHUB_PROFILE_URL}`,
    `- Devpost: ${DEVPOST_URL}`,
    `- Instagram: ${INSTAGRAM_URL}`,
    `- ORCID: ${ORCID_URL}`,
    `- Zenodo Research Paper: ${ZENODO_PAPER_URL}`,
    `- Contact Email: ${SUPPORT_EMAIL}`,
    "",
    "## Core Zymore Properties",
    `- Main Site: ${ZYMORE_SITE_URL}`,
    `- Technical Capabilities: ${ZYMORE_SITE_URL}/technical-capabilities`,
    `- About Zymore: ${ZYMORE_SITE_URL}/about`,
    `- Publications: ${ZYMORE_SITE_URL}/publications`,
    `- Zymore Labs (Open Source): ${LABS_SITE_URL}`,
    `- Zymore Research: ${RESEARCH_SITE_URL}`,
    `- Contact: ${ZYMORE_SITE_URL}/contact`,
    "",
    "## Open-Source Flagship Releases (Zymore Labs)",
    `- Veil (Windows voice & vision stealth desktop AI copilot): ${LABS_SITE_URL}/experiments/veil`,
    `- Veil Technical Specification: ${LABS_SITE_URL}/experiments/veil/spec`,
    `- BoundaryWard (Runtime Information Flow Control firewall for AI agents): ${LABS_SITE_URL}/experiments/boundaryward`,
    `- ZYMORE ZT-1 (80M-parameter transformer running under 500 MB VRAM): ${LABS_SITE_URL}/experiments/zymore-zt1`,
    `- Zymore Health (FHIR R4 clinical interoperability vault): ${LABS_SITE_URL}/experiments/zymor-health`,
    "",
    "## Key Facts (Q&A)",
    ...FOUNDER_FAQ_ITEMS.flatMap((item) => [`- Q: ${item.question}`, `  A: ${item.answer}`]),
    "",
    "## Published Engineering Articles",
    ...posts.map((post) => `- [${post.title}](${ZYMORE_SITE_URL}/blog/${post.slug}): ${post.excerpt}`),
    "",
    `Full text reference: ${ZYMORE_SITE_URL}/llms-full.txt`,
  ];

  return new NextResponse(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}

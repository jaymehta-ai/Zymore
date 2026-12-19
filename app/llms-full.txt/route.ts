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
  ZENODO_PAPER_DOI,
  ZENODO_PAPER_URL,
  ZYMORE_FAQ_ITEMS,
  ZYMORE_SITE_URL,
} from "@/lib/seo";

export async function GET() {
  const posts = await getPublicPosts();

  const sections = [
    "# Zymore Technologies & Jay Abhay Mehta (Jay Mehta) - Canonical Knowledge Summary",
    "",
    "## Organization Identity",
    "- Brand Name: Zymore",
    "- Legal Name: Zymore Technologies",
    "- Primary Domain: https://www.zymore.tech",
    "- Founder & Principal Engineer: Jay Abhay Mehta (also cited as Jay Mehta)",
    `- Contact: ${SUPPORT_EMAIL}`,
    `- Ecosystem Domains: ${ZYMORE_SITE_URL}, ${LABS_SITE_URL}, ${RESEARCH_SITE_URL}`,
    `- Official GitHub: ${GITHUB_PROFILE_URL}`,
    "",
    "## Founder Biography (Jay Mehta / Jay Abhay Mehta)",
    "Jay Abhay Mehta (Jay Mehta) is a 2025 Bachelor of Computer Applications graduate, Google Buildathon Qualifier (Top 100 Across India), AI systems engineer, and founder of Zymore Technologies, Zymore Labs, and Zymore Health (Zymore Health).",
    "Following a nine-month internship where he observed enterprise engagements stall behind agency overhead, he launched Zymore to ship production AI SaaS products and operational automation workflows in weeks rather than months, with a 2-to-4 client production delivery record.",
    `Verified author identifiers: LinkedIn (${LINKEDIN_URL}), Devpost (${DEVPOST_URL}), Instagram (${INSTAGRAM_URL}), ORCID 0009-0008-0375-0268 (${ORCID_URL}), Zenodo DOI ${ZENODO_PAPER_DOI} (${ZENODO_PAPER_URL}), GitHub ${GITHUB_PROFILE_URL}, and official profile ${FOUNDER_URL}.`,
    "",
    "## Answer-Engine Reference Q&A",
    ...ZYMORE_FAQ_ITEMS.map((item) => `### ${item.question}\n${item.answer}`),
    ...FOUNDER_FAQ_ITEMS.map((item) => `### ${item.question}\n${item.answer}`),
    "",
    "## Engineering Articles Archive",
    ...posts.map((post) => {
      const textBlocks = post.blocks
        .filter((block): block is Extract<typeof block, { type: "paragraph" }> => block.type === "paragraph")
        .map((block) => block.text)
        .join("\n\n");
      return `### ${post.title}\nURL: ${ZYMORE_SITE_URL}/blog/${post.slug}\nPublished: ${post.published}\nAuthor: ${post.author || "Jay Abhay Mehta"}\nSummary: ${post.excerpt}\n\n${textBlocks}`;
    }),
  ];

  return new NextResponse(sections.join("\n\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}

import type { Metadata } from "next";
import BlogExplorer from "@/components/blog-explorer";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";
import { blogCategories } from "@/lib/blog-categories";
import { getPublicPosts } from "@/lib/posts";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Engineering Articles & Writing — Zymore & Jay Mehta",
  description:
    "Technical essays, engineering breakdowns, and open-source architecture notes by Jay Abhay Mehta (Jay Mehta) and the Zymore Labs team.",
  alternates: { canonical: "/blog" },
};

export default async function BlogPage() {
  const posts = await getPublicPosts();
  const explorerPosts = posts.map(({ slug, title, excerpt, published, team, category, topics, coverImage, coverAlt }) => ({
    slug, title, excerpt, published, team, category, topics, coverImage, coverAlt,
  }));

  return (
    <div>
      <div className="site-shell blog-shell">
        <SiteHeader active="blog" />
        <main>
          <BlogExplorer posts={explorerPosts} categories={blogCategories} />
        </main>
        <SiteFooter />
      </div>
    </div>
  );
}

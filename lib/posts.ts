import { promises as fs } from "node:fs";
import path from "node:path";
import { get, list, put } from "@vercel/blob";
import bundledSeedPosts from "@/data/posts.json";

export type ContentBlock =
  | {
      id: string;
      type: "paragraph";
      text: string;
      fontSize: number;
    }
  | {
      id: string;
      type: "image";
      src: string;
      alt: string;
      caption?: string;
      width?: number;
      align?: "left" | "center" | "right";
      frame?: boolean;
    };

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  readTime: string;
  published: string;
  team: string;
  author?: string;
  category: string;
  topics: string[];
  coverImage: string;
  coverAlt: string;
  coverAspectRatio?: "16:9" | "3:2" | "4:3" | "1:1" | "4:5";
  relatedSlugs: string[];
  showRelated?: boolean;
  blocks: ContentBlock[];
};

export type ArticleHeading = {
  id: string;
  title: string;
  level: 2 | 3;
  blockId: string;
  lineIndex: number;
};

const postsFilePath = path.join(process.cwd(), "data", "posts.json");
const postsBlobPath = "content/posts.json";

async function readLocalPosts(): Promise<unknown> {
  try {
    return JSON.parse(await fs.readFile(postsFilePath, "utf8")) as unknown;
  } catch (error) {
    if (process.env.NODE_ENV !== "production") throw error;

    // Keep the seed content in the server bundle as a final fallback when the
    // deployment filesystem does not include the source JSON file.
    console.error("Unable to read the local blog content file; using bundled seed posts.", error);
    return bundledSeedPosts as unknown;
  }
}

function hasBlobConnection(): boolean {
  return Boolean(
    process.env.BLOB_READ_WRITE_TOKEN ||
      (process.env.BLOB_STORE_ID &&
        (process.env.VERCEL === "1" || process.env.VERCEL_OIDC_TOKEN)),
  );
}

function normalizePosts(raw: unknown): BlogPost[] {
  if (!Array.isArray(raw)) {
    return [];
  }

  return raw.filter((item): item is BlogPost => {
    if (!item || typeof item !== "object") {
      return false;
    }

    const post = item as Partial<BlogPost>;
    return (
      typeof post.slug === "string" &&
      typeof post.title === "string" &&
      typeof post.excerpt === "string" &&
      typeof post.readTime === "string" &&
      typeof post.published === "string" &&
      typeof post.team === "string" &&
      typeof post.category === "string" &&
      Array.isArray(post.topics) &&
      typeof post.coverImage === "string" &&
      typeof post.coverAlt === "string" &&
      Array.isArray(post.relatedSlugs) &&
      Array.isArray(post.blocks)
    );
  });
}

function normalizeRelatedLinks(posts: BlogPost[]): BlogPost[] {
  const postSlugs = new Set(posts.map((post) => post.slug));
  const linksBySlug = new Map<string, Set<string>>(
    posts.map((post) => [
      post.slug,
      new Set(post.relatedSlugs.filter((slug) => slug !== post.slug && postSlugs.has(slug))),
    ] as const),
  );

  for (const [slug, relatedSlugs] of linksBySlug) {
    for (const relatedSlug of relatedSlugs) {
      linksBySlug.get(relatedSlug)?.add(slug);
    }
  }

  return posts.map((post) => ({
    ...post,
    relatedSlugs: [...(linksBySlug.get(post.slug) ?? [])],
  }));
}

export function formatPublishedDate(input: string): string {
  const date = new Date(input);
  if (Number.isNaN(date.getTime())) {
    return input;
  }

  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
  }).format(date);
}

export async function getAllPosts(options: { fallbackToLocal?: boolean } = {}): Promise<BlogPost[]> {
  let parsed: unknown;
  if (hasBlobConnection()) {
    try {
      const { blobs } = await list({ prefix: postsBlobPath, limit: 1 });
      if (blobs[0]) {
        // Use the Blob SDK so private stores are read with the configured token/OIDC
        // credentials instead of fetching the URL anonymously.
        const access = new URL(blobs[0].url).hostname.includes(".private.blob.")
          ? "private"
          : "public";
        const result = await get(blobs[0].url, { access });
        if (!result || result.statusCode !== 200) {
          throw new Error("The blog content blob could not be read.");
        }
        parsed = await new Response(result.stream).json() as unknown;
      } else {
        parsed = await readLocalPosts();
      }
    } catch (error) {
      if (!options.fallbackToLocal) {
        throw new Error("Unable to load blog content from Vercel Blob.", { cause: error });
      }

      console.error("Unable to load blog content from Vercel Blob; using the local content backup.", error);
      parsed = await readLocalPosts();
    }
  } else {
    parsed = await readLocalPosts();
  }
  const posts = normalizeRelatedLinks(normalizePosts(parsed));

  return posts.sort((a, b) => {
    const left = new Date(a.published).getTime();
    const right = new Date(b.published).getTime();
    return right - left;
  });
}

export async function getPublicPosts(): Promise<BlogPost[]> {
  try {
    return await getAllPosts({ fallbackToLocal: true });
  } catch (error) {
    console.error("Unable to load published posts; using bundled seed posts.", error);
    return normalizeRelatedLinks(normalizePosts(bundledSeedPosts));
  }
}

export async function getPostBySlug(
  slug: string,
  options: { fallbackToLocal?: boolean } = {},
): Promise<BlogPost | undefined> {
  const posts = await getAllPosts(options);
  return posts.find((post) => post.slug === slug);
}

export async function getPostsByCategory(category: string): Promise<BlogPost[]> {
  const posts = await getAllPosts();
  return posts.filter((post) => post.category === category);
}

export function getRelatedPosts(post: BlogPost, allPosts: BlogPost[]): BlogPost[] {
  return post.relatedSlugs
    .map((slug) => allPosts.find((candidate) => candidate.slug === slug))
    .filter((candidate): candidate is BlogPost => Boolean(candidate));
}

function headingLabel(markdown: string): string {
  return markdown
    .replace(/\[([^\]]+)\]\(https?:\/\/[^)\s]+\)/g, "$1")
    .replace(/\*\*(.*?)\*\*/g, "$1")
    .replace(/__(.*?)__/g, "$1")
    .replace(/\*(.*?)\*/g, "$1")
    .replace(/`(.*?)`/g, "$1")
    .trim();
}

export function getArticleHeadings(post: BlogPost): ArticleHeading[] {
  const headings: ArticleHeading[] = [];
  const occurrences = new Map<string, number>();

  for (const block of post.blocks) {
    if (block.type !== "paragraph") continue;

    const lines = block.text
      .replace(/\r\n?/g, "\n")
      .replace(/<br\s*\/?>/gi, "\n\n")
      .split("\n");

    lines.forEach((line, lineIndex) => {
      const match = line.match(/^\s*#{1,3}\s+(.+)$/);
      if (!match) return;

      const title = headingLabel(match[1]);
      const base = title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "") || `section-${headings.length + 1}`;
      const occurrence = (occurrences.get(base) ?? 0) + 1;
      occurrences.set(base, occurrence);
      const id = `article-${base}${occurrence > 1 ? `-${occurrence}` : ""}`;

      headings.push({
        id,
        title,
        level: /^\s*###/.test(line) ? 3 : 2,
        blockId: block.id,
        lineIndex,
      });
    });
  }

  return headings;
}

export async function savePosts(posts: BlogPost[]): Promise<void> {
  const contents = JSON.stringify(posts, null, 2);
  if (hasBlobConnection()) {
    await put(postsBlobPath, contents, {
      access: "public",
      addRandomSuffix: false,
      allowOverwrite: true,
      contentType: "application/json",
      cacheControlMaxAge: 60,
    });
    return;
  }
  if (process.env.NODE_ENV === "production") {
    throw new Error("Vercel Blob is not configured. Connect a Blob store before saving posts.");
  }
  await fs.writeFile(postsFilePath, contents);
}

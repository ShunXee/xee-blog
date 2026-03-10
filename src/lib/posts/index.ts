import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { remark } from "remark";
import html from "remark-html";
import gfm from "remark-gfm";
import { codeToHtml } from "shiki";

export type PostMeta = {
  slug: string;
  title: string;
  date: string;
  description?: string;
  tags?: string[];
};

const POSTS_DIR = path.join(process.cwd(), "content", "posts");

function assertPostsDir() {
  if (!fs.existsSync(POSTS_DIR)) {
    throw new Error(`Posts directory not found: ${POSTS_DIR}`);
  }
}

export function getAllPostSlugs(): string[] {
  assertPostsDir();

  return fs
    .readdirSync(POSTS_DIR)
    .filter((file) => file.endsWith(".md"))
    .map((file) => file.replace(/\.md$/, ""));
}

export function getAllPostsMeta(): PostMeta[] {
  const slugs = getAllPostSlugs();

  const posts = slugs.map((slug) => {
    const fullPath = path.join(POSTS_DIR, `${slug}.md`);
    const file = fs.readFileSync(fullPath, "utf8");
    const { data } = matter(file);

    return {
      slug,
      title: String(data.title ?? slug),
      date: String(data.date ?? "1970-01-01"),
      description: data.description ? String(data.description) : undefined,
      tags: Array.isArray(data.tags) ? data.tags.map(String) : undefined,
    } satisfies PostMeta;
  });

  posts.sort((a, b) => (a.date < b.date ? 1 : -1));
  return posts;
}

async function highlightCodeBlocks(markdown: string): Promise<string> {
  const codeBlockRegex = /```(\w+)?\n([\s\S]*?)```/g;

  const matches = Array.from(markdown.matchAll(codeBlockRegex));

  if (matches.length === 0) {
    return markdown;
  }

  let result = markdown;

  for (const match of matches) {
    const fullMatch = match[0];
    const lang = match[1] || "txt";
    const code = match[2];

    const highlighted = await codeToHtml(code, {
      lang,
      theme: "github-dark",
    });

    result = result.replace(fullMatch, highlighted);
  }

  return result;
}

export async function getPostBySlug(slug: string): Promise<{
  meta: PostMeta;
  contentHtml: string;
}> {
  const fullPath = path.join(POSTS_DIR, `${slug}.md`);

  if (!fs.existsSync(fullPath)) {
    throw new Error(`Post not found: ${slug}`);
  }

  const file = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(file);

  const contentWithHighlightedCode = await highlightCodeBlocks(content);

  const processed = await remark()
    .use(gfm)
    .use(html, { sanitize: false })
    .process(contentWithHighlightedCode);

  const meta: PostMeta = {
    slug,
    title: String(data.title ?? slug),
    date: String(data.date ?? "1970-01-01"),
    description: data.description ? String(data.description) : undefined,
    tags: Array.isArray(data.tags) ? data.tags.map(String) : undefined,
  };

  return {
    meta,
    contentHtml: processed.toString(),
  };
}

export function formatDate(date: string): string {
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date(date));
}

export function getAdjacentPosts(slug: string): {
  prev: PostMeta | null;
  next: PostMeta | null;
} {
  const posts = getAllPostsMeta();
  const index = posts.findIndex((post) => post.slug === slug);

  if (index === -1) {
    return { prev: null, next: null };
  }

  return {
    prev: posts[index + 1] ?? null,
    next: posts[index - 1] ?? null,
  };
}

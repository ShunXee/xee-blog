import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const SITE_URL = "https://shunxee.xyz";
const SITE_TITLE = "Xee Blog";
const SITE_DESCRIPTION = "A Xee's blog.";

const POSTS_DIR = path.join(process.cwd(), "content", "posts");
const OUTPUT_FILE = path.join(process.cwd(), "public", "rss.xml");

type PostMeta = {
  slug: string;
  title: string;
  date: string;
  description?: string;
};

function getAllPostsMeta(): PostMeta[] {
  if (!fs.existsSync(POSTS_DIR)) {
    return [];
  }

  const files = fs
    .readdirSync(POSTS_DIR)
    .filter((file) => file.endsWith(".md"));

  const posts = files.map((file) => {
    const slug = file.replace(/\.md$/, "");
    const fullPath = path.join(POSTS_DIR, file);
    const source = fs.readFileSync(fullPath, "utf8");
    const { data } = matter(source);

    return {
      slug,
      title: String(data.title ?? slug),
      date: String(data.date ?? "1970-01-01"),
      description: data.description ? String(data.description) : undefined,
    };
  });

  posts.sort((a, b) => (a.date < b.date ? 1 : -1));

  return posts;
}

function escapeXml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

function generateRssXml(posts: PostMeta[]): string {
  const items = posts
    .map((post) => {
      const url = `${SITE_URL}/blog/${post.slug}/`;

      return `
    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${url}</link>
      <guid>${url}</guid>
      <pubDate>${new Date(post.date).toUTCString()}</pubDate>
      <description>${escapeXml(post.description ?? "")}</description>
    </item>`;
    })
    .join("");

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>${escapeXml(SITE_TITLE)}</title>
    <link>${SITE_URL}</link>
    <description>${escapeXml(SITE_DESCRIPTION)}</description>${items}
  </channel>
</rss>
`;
}

function main() {
  const posts = getAllPostsMeta();

  fs.mkdirSync(path.dirname(OUTPUT_FILE), { recursive: true });
  fs.writeFileSync(OUTPUT_FILE, generateRssXml(posts), "utf8");

  console.log(`Generated RSS: ${OUTPUT_FILE}`);
}

main();

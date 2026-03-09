import type { MetadataRoute } from "next";
import { getAllPostSlugs } from "@/lib/posts";

export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://shunxee.xyz";
  const slugs = getAllPostSlugs();

  const postUrls = slugs.map((slug) => ({
    url: `${baseUrl}/blog/${slug}/`,
    lastModified: new Date(),
  }));

  return [
    {
      url: `${baseUrl}/`,
      lastModified: new Date(),
    },
    {
      url: `${baseUrl}/blog/`,
      lastModified: new Date(),
    },
    ...postUrls,
  ];
}

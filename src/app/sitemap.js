import { connection } from "next/server";
import { getBlogPosts } from "@/lib/blogs";
import { getHomePath, supportedHomeLocales } from "@/lib/homeTranslations";
import { getSiteUrl } from "@/lib/siteUrl";

const publicPagePaths = ["/blog", "/privacy-policy", "/terms-and-conditions"];

export default async function sitemap() {
  await connection();

  const siteUrl = getSiteUrl();
  const homePaths = [
    "/",
    ...supportedHomeLocales
      .filter((locale) => locale !== "us")
      .map((locale) => getHomePath(locale)),
  ];
  const staticPaths = [...new Set([...homePaths, ...publicPagePaths])];
  const blogPosts = await getBlogPosts();

  return [
    ...staticPaths.map((path) => ({
      url: new URL(path, siteUrl).toString(),
    })),
    ...blogPosts.map((post) => ({
      url: new URL(`/blog/${post.slug}`, siteUrl).toString(),
      ...(post.dateTime ? { lastModified: new Date(post.dateTime) } : {}),
    })),
  ];
}

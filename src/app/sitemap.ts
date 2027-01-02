import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { listHandbookSlugs } from "@/lib/handbook";
import { getAllPosts } from "@/lib/blog";
import { chapterHref, getBooks } from "@/lib/books";
import { CATALOG, productHref } from "@/lib/products";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = site.url;
  const now = new Date();

  const staticRoutes = [
    "",
    "/about",
    "/handbook",
    "/blog",
    "/books",
    "/careers",
    "/products",
    "/games",
    "/not-for-everyone",
    "/media",
    "/people",
    "/side-projects",
    "/work",
    "/contact",
    "/teams",
    "/terms",
    "/privacy",
  ].map((p) => ({
    url: `${base}${p}`,
    lastModified: now,
  }));

  const handbook = (await listHandbookSlugs()).map((slug) => ({
    url: `${base}/handbook/${slug}`,
    lastModified: now,
  }));

  const blog = getAllPosts().map((p) => ({
    url: `${base}/blog/${p.slug}`,
    lastModified: p.date ? new Date(p.date) : now,
  }));

  const products = CATALOG.map((p) => ({
    url: `${base}${productHref(p)}`,
    lastModified: now,
  }));

  const books = getBooks().flatMap((b) => {
    const lastModified = b.published ? new Date(b.published) : now;
    return [
      { url: `${base}/books/${b.slug}`, lastModified },
      ...b.chapters.map((c) => ({ url: `${base}${chapterHref(b, c)}`, lastModified })),
    ];
  });

  return [...staticRoutes, ...products, ...handbook, ...books, ...blog];
}

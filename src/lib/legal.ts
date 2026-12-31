import "server-only";
import { readDoc } from "@/lib/content";

/**
 * The company's legal pages, one MDX file each in content/legal. They cover
 * every product: general rules first, then a short section per product at the
 * end. A new product adds its section to both files, and its own site links
 * here instead of carrying a copy.
 */
export type LegalSlug = "terms" | "privacy";

export type LegalDoc = {
  title: string;
  description: string;
  /** The day the text last changed, YYYY-MM-DD. Set it by hand with each change. */
  updated: string;
  content: string;
  /** Source path relative to the repo root, for the history link. */
  source: string;
};

export function getLegalDoc(slug: LegalSlug): LegalDoc {
  const doc = readDoc("legal", slug);
  if (!doc) throw new Error(`content/legal/${slug}.mdx is missing`);
  const { title, description, updated } = doc.data;
  return {
    title: String(title),
    description: String(description),
    // gray-matter reads an unquoted YAML date as a Date.
    updated: updated instanceof Date ? updated.toISOString().slice(0, 10) : String(updated),
    content: doc.content,
    source: `content/legal/${slug}.mdx`,
  };
}

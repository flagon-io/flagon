import { Frame } from "@/components/frame";
import { Mdx } from "@/components/mdx";
import { Toc } from "@/components/toc";
import { formatDate } from "@/lib/blog";
import { getLegalDoc, type LegalSlug } from "@/lib/legal";
import { site } from "@/lib/site";
import { extractToc } from "@/lib/toc";

/** Terms and Privacy: a readable column with "On this page" beside it. */
export function LegalPage({ slug }: { slug: LegalSlug }) {
  const doc = getLegalDoc(slug);

  return (
    <Frame>
      <div className="mx-auto w-full max-w-5xl px-6 py-12 sm:px-8 sm:py-16 xl:grid xl:grid-cols-[minmax(0,1fr)_14rem] xl:gap-16">
        <main className="min-w-0">
          <article className="max-w-2xl">
            <header className="border-b border-hairline pb-8">
              <p className="font-mono text-[11px] uppercase tracking-widest text-subtle">
                Last updated <time dateTime={doc.updated}>{formatDate(doc.updated)}</time>
              </p>
              <h1 className="mt-4 text-balance text-3xl font-semibold leading-[1.15] tracking-tight sm:text-4xl">
                {doc.title}
              </h1>
              <p className="mt-4 text-pretty text-lg/relaxed text-muted-foreground">
                {doc.description}
              </p>
            </header>

            <div className="prose mt-10">
              <Mdx source={doc.content} />
            </div>

            <div className="mt-12 border-t border-hairline pt-6">
              <a
                href={`${site.links.repo}/commits/main/${doc.source}`}
                target="_blank"
                rel="noreferrer"
                className="font-mono text-[11px] uppercase tracking-widest text-subtle transition hover:text-foreground"
              >
                Every earlier version on GitHub →
              </a>
            </div>
          </article>
        </main>
        <aside className="hidden xl:block">
          <div className="sticky top-24 max-h-[calc(100dvh-8rem)] overflow-y-auto">
            <Toc items={extractToc(doc.content)} />
          </div>
        </aside>
      </div>
    </Frame>
  );
}

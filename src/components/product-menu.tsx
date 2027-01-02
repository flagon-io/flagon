import type { CSSProperties, ReactElement, ReactNode } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/cn";
import { SCENES } from "@/components/art/scenes";
import { Tag } from "@/components/slant";
import { KINDS, productHref, type Product, type ProductKind } from "@/lib/products";

/** One line about the list, for the strip under the panels. */
const LINE: Record<ProductKind, string> = {
  product: "Software we'd want to use ourselves, built in the open.",
  game: "Free to play, and money never buys an advantage.",
};

type MenuProps = {
  kind: ProductKind;
  isCurrent: (href: string) => boolean;
  /** Lets a menu wrap each link in its own link part. */
  renderLink?: (link: ReactElement) => ReactNode;
  /** Runs when a link is followed. */
  onNavigate?: () => void;
};

/**
 * Our products (or our games) in the site's menus: big panels lit in each
 * one's own colors, cut from each other along the site's slant. In the header
 * they stand side by side and fill the page's column, and the one you point at
 * takes more of the stage while the others step back. On small screens they
 * stack as banners. The shapes and motion are .stage in globals.css.
 */
export function ProductStage({ kind, layout, isCurrent, renderLink = (l) => l, onNavigate }: MenuProps & { layout: "row" | "stack" }) {
  const row = layout === "row";
  return (
    <ul className={cn("stage", row ? "stage-row" : "stage-stack")}>
      {KINDS[kind].items.map((p, i) => (
        <li
          key={p.id}
          className="stage-slot"
          style={{ "--i": i, "--accent": p.card.accent } as CSSProperties}
        >
          {renderLink(
            <Link
              href={productHref(p)}
              aria-current={isCurrent(productHref(p)) ? "page" : undefined}
              onClick={onNavigate}
              className="stage-panel art-host group"
              style={{ background: p.card.background, color: p.card.ink }}
            >
              <Panel product={p} row={row} />
            </Link>,
          )}
        </li>
      ))}
    </ul>
  );
}

function Panel({ product, row }: { product: Product; row: boolean }) {
  const { card, logo } = product;
  const Scene = SCENES[card.scene];
  return (
    <>
      {/* The set: a pool of light behind the drawing, and beams through it. */}
      <span aria-hidden className="stage-glow" />
      <span aria-hidden className="stage-beams">
        <i />
        <i />
        <i />
      </span>

      <span aria-hidden className={cn("stage-art", card.artClass)}>
        <Scene id={`menu-${product.id}`} />
      </span>

      <span className="stage-copy">
        {/* eslint-disable-next-line @next/next/no-img-element -- the product's own published file */}
        <img
          src={logo.dark}
          alt={product.name}
          className={row ? "h-10 w-auto xl:h-12" : "h-7 w-auto"}
          style={{ aspectRatio: logo.aspect }}
        />
        <span
          className={cn(
            "block text-balance font-medium opacity-85",
            row ? "mt-4 max-w-60 text-base/snug xl:text-lg/snug" : "mt-2 max-w-44 text-[13px]/snug",
          )}
        >
          {product.tagline}
        </span>
        <span className={cn("flex items-center gap-4", row ? "mt-5" : "mt-2.5")}>
          <Tag
            className="whitespace-nowrap before:border before:border-(--accent) before:bg-black/30"
            style={{ color: card.accent }}
          >
            {product.status}
          </Tag>
          {row && (
            <ArrowRight
              className="size-5 -translate-x-2 text-(--accent) opacity-0 transition duration-300 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 motion-reduce:transition-none"
              strokeWidth={2}
              aria-hidden
            />
          )}
        </span>
      </span>
    </>
  );
}

/** The header's dropdown for a list: the stage, and a way to the whole list. */
export function ProductMegaMenu({ kind, isCurrent, renderLink = (l) => l }: MenuProps) {
  const { label, path } = KINDS[kind];
  return (
    <div className="mx-auto w-full max-w-7xl px-px">
      <ProductStage kind={kind} layout="row" isCurrent={isCurrent} renderLink={renderLink} />
      <div className="flex h-14 items-center justify-between gap-6 px-6">
        <p className="text-sm text-muted-foreground">{LINE[kind]}</p>
        {renderLink(
          <Link
            href={path}
            aria-current={isCurrent(path) ? "page" : undefined}
            className="group inline-flex items-center gap-1.5 whitespace-nowrap rounded-md text-sm font-medium outline-none transition-colors hover:text-link focus-visible:ring-2 focus-visible:ring-brand"
          >
            All {label.toLowerCase()}
            <ArrowRight
              className="size-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5"
              strokeWidth={2}
              aria-hidden
            />
          </Link>,
        )}
      </div>
    </div>
  );
}

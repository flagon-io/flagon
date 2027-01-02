import type { ComponentProps, CSSProperties, ReactElement, ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, Code2, Gamepad2, Globe, Keyboard, Monitor, Plug, Terminal } from "lucide-react";
import { cn } from "@/lib/cn";
import { SCENES } from "@/components/art/scenes";
import { slantForAspect } from "@/lib/slant";
import { Tag } from "@/components/slant";
import { FlagonMark } from "@/brand/flagon-mark";
import {
  KINDS,
  productHref,
  type Product,
  type ProductKind,
  type ProductSurface,
} from "@/lib/products";

/**
 * Our products (or our games), side by side, as tall cards with slanted edges that scroll
 * sideways: each product shown in its own colors, the way a studio lines up
 * its games. Products we haven't announced yet hold their place as quiet
 * placeholders, and the last card is an invitation to come build one. Before
 * the first product ships, the row opens on a card for the one that's brewing.
 *
 * The slant is a clip-path (.product-rail-clip), so the content inside stays
 * upright. Unlike the rest of the site's slanted shapes, the rail clips rather
 * than skews, because its cards overlap by exactly their slant to keep the
 * gaps between them even. The slant is the site's tilt over the card's aspect
 * (--slant in globals.css), so the cards lean at the same angle as everything
 * else. Because a clip also clips focus rings and borders, each card draws its
 * outline with an SVG polygon that follows the same shape.
 */

/** The share of a card's width its top is shifted right, on phones (3:5
 * cards) and from md up (5:7). Keep the aspects in step with globals.css. */
const SLANT_NARROW = slantForAspect(3 / 5);
const SLANT_WIDE = slantForAspect(5 / 7);
/** The small cards in the site's menus (.product-menu in globals.css). */
const SLANT_MENU = slantForAspect(4 / 5);

/** How far content keeps clear of the slanted edges, as a fraction of width. */
const CLEARANCE = 0.08;

/**
 * Side padding for a block spanning `top` to `bottom` (fractions of the card's
 * height), so it sits CLEARANCE clear of both slanted edges. A flat padding
 * would crowd content near the top-left and bottom-right corners, where the
 * edges lean in. Percentages resolve against the card's width, so the block's
 * parent must span the full card.
 */
function clearOfSlant(top: number, bottom: number): CSSProperties {
  return {
    paddingLeft: `calc((var(--slant) * ${1 - top} + ${CLEARANCE}) * 100%)`,
    paddingRight: `calc((var(--slant) * ${bottom} + ${CLEARANCE}) * 100%)`,
  };
}

/** The header near the top of a card, and the details along the bottom. The
 * header's padding is lopsided by the slant, so centering inside it centers
 * on the visible band rather than the card's bounding box. */
const HEAD = clearOfSlant(0.08, 0.25);
const FOOT = clearOfSlant(0.7, 0.95);
const MENU_HEAD = clearOfSlant(0.07, 0.2);

const SURFACE: Record<ProductSurface, { label: string; icon: typeof Globe }> = {
  web: { label: "Web", icon: Globe },
  git: { label: "Git", icon: Terminal },
  mcp: { label: "MCP", icon: Plug },
  api: { label: "API", icon: Code2 },
  desktop: { label: "Windows, macOS & Linux", icon: Monitor },
  keyboard: { label: "Keyboard", icon: Keyboard },
  controller: { label: "Controllers", icon: Gamepad2 },
};

/** Our products, or our games. */
export function ProductRail({ kind, className }: { kind: ProductKind; className?: string }) {
  const { items, label } = KINDS[kind];
  // Nothing has shipped yet, so the rail leads with what's brewing.
  const brewing = items.length === 0;
  // The next, unannounced one, held in place on the rail. While the first is
  // brewing, its own card stands in for "Next up". Just one, so the real
  // products keep enough width for their cards.
  const placeholder = brewing
    ? { label: "After that", note: "Still a sketch on a whiteboard." }
    : { label: "Next up", note: "In the workshop. We'll show it when it's ready." };
  // The products (or the one brewing), the placeholder, and the invitation.
  const count = Math.max(items.length, 1) + 2;
  return (
    <div
      role="region"
      aria-label={`Our ${label.toLowerCase()}`}
      tabIndex={0}
      // Card width and overlap are worked out in CSS from the rail's own
      // width (.product-rail in globals.css), so the row fills on wide screens
      // and swipes on phones.
      style={{ "--n": count } as CSSProperties}
      className={cn(
        "product-rail flex scroll-px-6 snap-x sm:scroll-px-8 snap-mandatory overflow-x-auto overscroll-x-contain px-6 pb-6 pt-2 md:pb-14 outline-none scrollbar-thin focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand sm:px-8",
        className,
      )}
    >
      <ul className="flex">
        {brewing && (
          <Slot>
            <BrewingTile />
          </Slot>
        )}
        {items.map((p) => (
          <Slot key={p.id}>
            <ProductTile product={p} />
          </Slot>
        ))}
        <Slot>
          <PlaceholderTile label={placeholder.label} note={placeholder.note} />
        </Slot>
        <Slot>
          <JoinTile />
        </Slot>
      </ul>
    </div>
  );
}

function Slot({ children }: { children: ReactNode }) {
  return (
    <li
      className="product-rail-slot shrink-0 snap-start"
    >
      {children}
    </li>
  );
}

/** The card's outline, following the same slanted shape as its clip. The
 * slant changes with the card's aspect at md, so there's one of each. */
function Outline({ className, dashed = false }: { className?: string; dashed?: boolean }) {
  return (
    <>
      <OutlineShape slant={SLANT_NARROW} dashed={dashed} className={cn("md:hidden", className)} />
      <OutlineShape slant={SLANT_WIDE} dashed={dashed} className={cn("hidden md:block", className)} />
    </>
  );
}

function OutlineShape({ slant, dashed, className }: { slant: number; dashed: boolean; className?: string }) {
  const s = slant * 100;
  return (
    <svg
      aria-hidden
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      className={cn("pointer-events-none absolute inset-0 size-full", className)}
    >
      {/* Stroke is centered on the edge and half of it is clipped away, so the
          visible line is half the stroke width. */}
      <polygon
        points={`${s},0 100,0 ${100 - s},100 0,100`}
        fill="none"
        stroke="currentColor"
        strokeWidth={dashed ? 2 : 3}
        strokeDasharray={dashed ? "6 5" : undefined}
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

const tileBase =
  "art-host product-rail-clip group relative flex aspect-(--card-aspect) flex-col outline-none motion-safe:transition-transform motion-safe:duration-300";

/**
 * The products or games in the site's menus: the rail's cards, smaller, with
 * just the logo, the drawing, and the status. `renderLink` lets a menu wrap
 * the links in its own link part, and `onNavigate` runs when one is followed. `all` adds a last card that goes
 * to the page listing them.
 */
export function ProductMenu({
  kind,
  all = false,
  renderLink = (link) => link,
  isCurrent,
  onNavigate,
  className,
}: {
  kind: ProductKind;
  all?: boolean;
  renderLink?: (link: ReactElement) => ReactNode;
  isCurrent: (href: string) => boolean;
  onNavigate?: () => void;
  className?: string;
}) {
  const { items, label, path } = KINDS[kind];
  const current = (href: string) => (isCurrent(href) ? "page" : undefined);
  return (
    <ul
      className={cn("product-menu flex", className)}
      style={{ "--n": items.length + (all ? 1 : 0) } as CSSProperties}
    >
      {items.map((p) => (
        <li key={p.id} className="product-menu-slot shrink-0">
          {renderLink(<MenuTile product={p} aria-current={current(productHref(p))} onClick={onNavigate} />)}
        </li>
      ))}
      {all && (
        <li className="product-menu-slot shrink-0">
          {renderLink(
            <AllTile
              href={path}
              label={`All ${label.toLowerCase()}`}
              aria-current={current(path)}
              onClick={onNavigate}
            />,
          )}
        </li>
      )}
    </ul>
  );
}

type TileLinkProps = Omit<ComponentProps<typeof Link>, "href" | "className" | "style" | "children">;

function MenuTile({ product, ...props }: { product: Product } & TileLinkProps) {
  const { card } = product;
  const Scene = SCENES[card.scene];
  return (
    <Link
      {...props}
      href={productHref(product)}
      className={cn(tileBase, "w-full")}
      style={{ background: card.background, color: card.ink }}
    >
      <div className="relative flex flex-1 flex-col pb-4 pt-5">
        <div className="flex justify-center" style={MENU_HEAD}>
          {/* eslint-disable-next-line @next/next/no-img-element -- the product's own published file */}
          <img
            src={product.logo.dark}
            alt={product.name}
            className="h-7 w-auto"
            style={{ aspectRatio: product.logo.aspect }}
          />
        </div>
        <div
          className={cn(
            card.artClass,
            "mx-[3%] my-auto motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.04]",
          )}
        >
          <Scene id={`menu-${product.id}`} />
        </div>
        <div style={FOOT}>
          <Tag
            className="whitespace-nowrap before:border before:border-(--tag) max-sm:px-2 max-sm:tracking-normal"
            style={{ "--tag": card.accent, color: card.accent } as CSSProperties}
          >
            {product.status}
          </Tag>
        </div>
      </div>
      <OutlineShape
        slant={SLANT_MENU}
        dashed={false}
        className="text-white/10 transition-colors group-hover:text-white/40 group-focus-visible:text-brand"
      />
    </Link>
  );
}

function AllTile({ href, label, ...props }: { href: string; label: string } & TileLinkProps) {
  return (
    <Link {...props} href={href} className={cn(tileBase, "w-full text-foreground")}>
      <div className="relative flex flex-1 flex-col justify-end pb-4" style={FOOT}>
        <span className="inline-flex items-center gap-1.5 whitespace-nowrap text-sm font-medium group-hover:text-brand">
          {label}
          <ArrowRight
            className="size-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5"
            strokeWidth={2}
            aria-hidden
          />
        </span>
      </div>
      <OutlineShape
        slant={SLANT_MENU}
        dashed
        className="text-mark transition-colors group-hover:text-brand group-focus-visible:text-brand"
      />
    </Link>
  );
}

function ProductTile({ product }: { product: Product }) {
  const { card } = product;
  const Scene = SCENES[card.scene];
  return (
    <Link
      href={productHref(product)}
      className={cn(tileBase, "motion-safe:hover:-translate-y-1.5 motion-safe:focus-visible:-translate-y-1.5")}
      style={{ background: card.background, color: card.ink } as CSSProperties}
    >
      <div className="relative flex flex-1 flex-col pb-8 pt-10">
        {/* Centered between the slanted edges at this height, not on the
            card's box, so the logo sits in the middle of what you see. */}
        <div className="flex flex-col items-center text-center" style={HEAD}>
          {/* eslint-disable-next-line @next/next/no-img-element -- the product's own published file */}
          <img
            src={product.logo.dark}
            alt={product.name}
            className="h-9 w-auto"
            style={{ aspectRatio: product.logo.aspect }}
          />
          <p className="mt-4 text-sm/snug font-medium opacity-90">
            {product.tagline}
          </p>
        </div>

        {/* The product's drawing, in its own palette, wider than the text. */}
        <div
          className={cn(
            card.artClass,
            "mx-[3%] my-auto motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.03]",
          )}
        >
          <Scene id={`rail-${product.id}`} />
        </div>

        <div className="flex flex-col gap-3" style={FOOT}>
          <Tag
            className="self-start whitespace-nowrap before:border before:border-(--tag)"
            style={{ "--tag": card.accent, color: card.accent } as CSSProperties}
          >
            {product.status}
          </Tag>
          <ul className="flex items-center gap-2.5" aria-label="Works with">
            {card.surfaces.map((s) => {
              const { label, icon: Icon } = SURFACE[s];
              return (
                <li key={s} title={label}>
                  <Icon className="size-4 opacity-80" strokeWidth={2} aria-hidden />
                  <span className="sr-only">{label}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      <Outline className="text-white/10 transition-colors group-focus-visible:text-brand group-hover:text-white/25" />
    </Link>
  );
}

/**
 * The first product, still in the workshop: the Flagon mark pouring on a card
 * in the company's own brew, since the product doesn't have colors of its own
 * to show yet. Links to /products, which says a little more.
 */
function BrewingTile() {
  return (
    <Link
      href="/products"
      className={cn(tileBase, "bg-panel text-foreground motion-safe:hover:-translate-y-1.5 motion-safe:focus-visible:-translate-y-1.5")}
      style={{
        backgroundImage: [
          "radial-gradient(70% 45% at 50% 46%, color-mix(in oklab, var(--brew-top) 26%, transparent), transparent 70%)",
          "radial-gradient(var(--hairline) 1px, transparent 1px)",
        ].join(", "),
        backgroundSize: "100% 100%, 18px 18px",
      }}
    >
      <div className="relative flex flex-1 flex-col pb-8 pt-10">
        <div className="flex flex-col items-center text-center" style={HEAD}>
          <p className="font-mono text-[11px] uppercase tracking-widest text-subtle">
            Product no. 01
          </p>
          <p className="mt-3 text-balance text-lg/snug font-semibold tracking-tight group-hover:text-brand">
            Our first product is brewing.
          </p>
        </div>

        <div className="m-auto w-[46%] motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.04]">
          <FlagonMark animated className="h-auto w-full" title="A flagon, filling" />
        </div>

        <div className="flex flex-col gap-3" style={FOOT}>
          <Tag className="self-start text-brand before:border before:border-brand/40 before:bg-background">
            In the workshop
          </Tag>
          <p className="min-h-[2lh] text-sm/snug text-muted-foreground">
            We&rsquo;ll pour it here when it&rsquo;s ready.
          </p>
        </div>
      </div>

      <Outline className="text-mark transition-colors group-hover:text-brand group-focus-visible:text-brand" />
    </Link>
  );
}

function PlaceholderTile({ label, note }: { label: string; note: string }) {
  return (
    <div
      className={cn(tileBase, "bg-panel text-subtle")}
      style={{
        backgroundImage: "radial-gradient(var(--hairline) 1px, transparent 1px)",
        backgroundSize: "18px 18px",
      }}
    >
      <div className="relative flex flex-1 flex-col items-start justify-end pb-8 pt-10" style={FOOT}>
        <span className="font-mono text-6xl font-semibold leading-none text-mark" aria-hidden>
          ?
        </span>
        <p className="mt-6 font-mono text-[11px] uppercase tracking-widest text-foreground">
          {label}
        </p>
        {/* Two lines reserved, so labels line up across placeholders. */}
        <p className="mt-2 min-h-[2lh] text-sm/snug">{note}</p>
      </div>
      <Outline dashed className="text-mark" />
    </div>
  );
}

function JoinTile() {
  return (
    <Link
      href="/careers"
      className={cn(tileBase, "text-foreground motion-safe:hover:-translate-y-1.5 motion-safe:focus-visible:-translate-y-1.5")}
    >
      <div className="relative flex flex-1 flex-col items-start justify-end pb-8 pt-10" style={FOOT}>
        <p className="text-balance text-xl/snug font-semibold tracking-tight group-hover:text-brand">
          Want to build the next one?
        </p>
        <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-brand">
          Join the team
          <ArrowRight
            className="size-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5"
            strokeWidth={2}
            aria-hidden
          />
        </span>
      </div>
      <Outline dashed className="text-mark transition-colors group-hover:text-brand group-focus-visible:text-brand" />
    </Link>
  );
}

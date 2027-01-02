import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Frame } from "@/components/frame";
import { HexField } from "@/components/hex-field";
import { FlagonPour } from "@/components/flagon-pour";
import { Section, SectionHeader } from "@/components/section";
import { Cta } from "@/components/cta";
import { ArtCard } from "@/components/art-card";
import type { SceneName } from "@/components/art/scenes";
import { ProductRail } from "@/components/product-rail";
import { SlantBeams, SlantSplit } from "@/components/slant";
import { site } from "@/lib/site";
import { KINDS, type ProductKind } from "@/lib/products";

type Trait = { title: string; body: string; art: SceneName };

/** What each list's page says. The layout is shared. */
const COPY: Record<
  ProductKind,
  {
    title: string;
    intro: string;
    lead: string;
    brewing: string;
    standard: string;
    traits: Trait[];
    other: { lead: string; label: string };
    join: string;
  }
> = {
  product: {
    title: "Software we build.",
    intro: `${site.legalName} makes software people are glad to use, at work and at home. Each product is its own thing, with its own site and the team that builds it. This is where we introduce them.`,
    lead: "Pick one to hear why we're building it and how it works, then head over to the product itself. More are on the way.",
    brewing:
      "Our first product is still brewing. We'll introduce it here when it's ready to pour, with why we're building it and how it works.",
    standard: "Different products, one bar. Here's what every one of them is held to, whichever team builds it.",
    traits: [
      {
        title: "Crafted, not cranked out",
        art: "craft",
        body: "Quality over quantity, down to the empty states and error copy. If a competitor could slap their logo on it and nobody would notice, it isn't finished.",
      },
      {
        title: "Its own thing",
        art: "panels",
        body: "Every product gets its own site and brand, and a small team that owns it end to end. Flagon is the company behind it, not a logo stamped on top.",
      },
      {
        title: "Open by default",
        art: "open",
        body: "We build in public and open source what we can. You can see how the work gets made and argue with the decisions while they're still being made.",
      },
      {
        title: "Here for the long game",
        art: "stairs",
        body: "We'd rather build a few things people rely on for years than chase whatever's loud this quarter. Products earn their place by being useful.",
      },
    ],
    other: { lead: "We make games, too.", label: "See our games" },
    join: "Want to build the next one?",
  },
  game: {
    title: "Games we make.",
    intro: `${site.legalName} makes games, too: the ones we kept wishing somebody would make. Each has its own world, its own site, and the team that builds it. This is where we introduce them.`,
    lead: "Pick one to hear why we're making it and how it plays, then head over to the game itself. More are on the way.",
    brewing:
      "Our first game is still in the workshop. We'll introduce it here when it's ready to show, with why we're making it and how it plays.",
    standard: "Different worlds, one bar. Here's what every one of our games is held to, whichever team makes it.",
    traits: [
      {
        title: "Fun before features",
        art: "craft",
        body: "A game earns its place by being good to play. If a part of it isn't fun, another mode on top won't save it.",
      },
      {
        title: "Money buys no advantage",
        art: "pricing",
        body: "You can chip in if you like what we make, and we'll be grateful. Nobody plays a better game because they paid.",
      },
      {
        title: "Yours to add to",
        art: "panels",
        body: "Bring your own charts, houses, and ideas. Our games are made to be built on by the people who play them.",
      },
      {
        title: "Open by default",
        art: "open",
        body: "The code is out where you can read it, change it, and argue with it, the same as everything else we make.",
      },
    ],
    other: { lead: "We make software, too.", label: "See our products" },
    join: "Want to make the next one?",
  },
};

/**
 * The page that introduces our products (/products) or our games (/games):
 * the same layout, with each list's own words.
 */
export function ProductIndex({ kind }: { kind: ProductKind }) {
  const { items } = KINDS[kind];
  const copy = COPY[kind];
  const other = KINDS[kind === "product" ? "game" : "product"];
  return (
    <Frame>
      <main>
        {/* Hero */}
        <section className="relative isolate flex flex-col items-center justify-center px-6 pb-14 pt-20 text-center sm:pt-24">
          <HexField />
          <SlantBeams />
          <div className="rise">
            <FlagonPour className="relative size-32 sm:size-40" />
          </div>
          <h1 className="mt-8 max-w-3xl text-balance text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl">
            {copy.title}
          </h1>
          <p className="mt-6 max-w-xl text-pretty text-base/relaxed text-muted-foreground sm:text-lg/relaxed">
            {copy.intro}
          </p>
        </section>

        {/* The portfolio */}
        <Section divider>
          {items.length > 0 ? (
            <SectionHeader
              title={`Our ${KINDS[kind].label.toLowerCase()}`}
              lead={copy.lead}
            />
          ) : (
            <SectionHeader
              title="On the workbench"
              lead={copy.brewing}
            />
          )}
          <ProductRail kind={kind} className="mt-8" />
          <p className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 px-6 text-sm text-muted-foreground sm:px-8">
            {copy.other.lead}
            <Link
              href={other.path}
              className="group inline-flex items-center gap-1.5 font-medium text-brand"
            >
              {copy.other.label}
              <ArrowRight
                className="size-4 transition-transform group-hover:translate-x-0.5"
                strokeWidth={2}
                aria-hidden
              />
            </Link>
          </p>
          {items.length === 0 && (
            <div className="mt-4 flex flex-col gap-3 px-6 sm:flex-row sm:px-8">
              <Cta href="/blog" variant="secondary">
                Follow along on the blog
              </Cta>
              <Cta href={site.links.discord} external variant="secondary">
                Hear first on Discord
              </Cta>
            </div>
          )}
        </Section>

        {/* The standard */}
        <Section divider>
          <SectionHeader
            title="Held to a standard"
            lead={copy.standard}
          />
          <div className="mt-10 grid gap-x-4 gap-y-12 px-6 sm:px-8 md:grid-cols-2 lg:grid-cols-4">
            {copy.traits.map((t) => (
              <ArtCard key={t.title} title={t.title} art={t.art} artId={`standard-${t.art}`}>
                {t.body}
              </ArtCard>
            ))}
          </div>
        </Section>

        {/* CTA */}
        <SlantSplit art="panels" artId="products-cta">
          <h2 className="max-w-md text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
            {copy.join}
          </h2>
          <p className="mt-4 max-w-md text-pretty text-muted-foreground">
            Read how the company works, then come talk to us. The handbook is
            the job description.
          </p>
          <div className="mt-8 flex flex-col items-start gap-3 sm:flex-row">
            <Cta href="/careers">Join the team</Cta>
            <Cta href="/handbook" variant="secondary">
              Read the handbook
            </Cta>
          </div>
        </SlantSplit>
      </main>
    </Frame>
  );
}

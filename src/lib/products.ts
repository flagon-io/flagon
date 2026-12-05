import type { SceneName } from "@/components/art/scenes";

/**
 * The products Flagon, Inc. builds. Each one is its own thing, with its own
 * site, docs, and brand. This site gives each a page of its own at
 * /products/<id>, told in the company's voice (why we're building it, how it
 * works, how it's priced), and then sends people on to the product itself.
 * Adding a product is one object in the PRODUCTS array: the home page, the
 * products page, its landing page, and the nav all read from here.
 */

/** A friendly way into the product, out on its own site. */
export type ProductLink = {
  /** What you'll do there, as a verb ("Take a look around"). */
  label: string;
  href: string;
  /** Where it goes, as people should read it ("docs.example.dev"). */
  hint: string;
};

/** Where a product can be used, shown as small icons on its card. */
export type ProductSurface =
  | "web"
  | "git"
  | "mcp"
  | "api"
  | "windows"
  | "keyboard"
  | "controller";

export type ProductStep = { title: string; body: string };
export type ProductFeature = { title: string; body: string };
export type ProductSectionHeader = { title: string; lead: string };

export type Product = {
  /** Stable key, used for the landing page URL (/products/<id>). */
  id: string;
  name: string;
  /** The product's own site; the main way out from its landing page. */
  url: string;
  /** The domain as people should read it ("example.dev"). */
  domain: string;
  /** One line: what it is. */
  tagline: string;
  /** A short paragraph: who it's for and why it exists. */
  description: string;
  status: "In development" | "Beta" | "Live";
  /**
   * The product's logo, linked straight from the files its own site publishes,
   * so it follows the product's brand as it changes and is never redrawn here.
   * Until a product publishes one, a file rendered from its own logo source
   * can sit in public/products/<id>/, never a hand-drawn copy.
   */
  logo: {
    /** For light backgrounds. */
    light: string;
    /** For dark backgrounds, including the product's own card art. */
    dark: string;
    /** The logo file's width / height, so it can be sized before it loads. */
    aspect: number;
  };

  /**
   * The product's card in the products rail, in the product's own colors (not
   * Flagon's), the way a studio shows each game in its own art. The art is
   * fixed: it does not follow the site's light and dark theme.
   */
  card: {
    /** CSS background for the card: the product's art. */
    background: string;
    /** Text color on that background. */
    ink: string;
    /** Accent for small details (status, icons). */
    accent: string;
    surfaces: ProductSurface[];
    /** The product's line drawing (components/art/scenes.tsx). */
    scene: SceneName;
    /** A class that repaints the drawing in the product's palette. */
    artClass: string;
  };

  /** The landing page. Everything below is only shown at /products/<id>. */
  page: {
    /** The one sentence that says why the product exists. */
    pitch: string;
    /** Why we're building it, a few short paragraphs in the company's voice. */
    story: string[];
    /** How it works, as a short sequence of up to four steps. */
    stepsHeader: ProductSectionHeader;
    steps: ProductStep[];
    /** What sets it apart, in rows of three. */
    featuresHeader: ProductSectionHeader;
    features: ProductFeature[];
    /** How it's priced, plainly. */
    pricing: { summary: string; points: string[] };
    /** A command or two to get going, if there is one. */
    tryIt?: { lead: string; command: string };
    /** Ways into the product, out on its own site. The first is the main one. */
    links: ProductLink[];
  };
};

/**
 * Every page that lists products still handles an empty list (the rail shows
 * what's brewing, and the nav and footer point at /products instead), so a
 * product can be taken off without breaking anything.
 */
export const PRODUCTS: Product[] = [
  {
    id: "riffover",
    name: "Riffover",
    url: "https://www.riffover.com",
    domain: "riffover.com",
    tagline: "Play along to any song on your PC.",
    description:
      "Riffover is a rhythm game you build your own setlist for. Play along with whatever is playing on your Windows PC, grab openly licensed songs and charts the community shares on its marketplace, or pull tracks from sources that have them licensed. Whatever you pick, you're on stage with a crowd, a count-in, and a note highway for guitar or drums.",
    status: "In development",
    logo: {
      // Rendered from Riffover's own logotype source (web/lib/wordmark.ts in
      // its repo) until riffover.com publishes a logo file. It carries its own
      // dark outline, so one file reads on light and dark.
      light: "/products/riffover/wordmark.svg",
      dark: "/products/riffover/wordmark.svg",
      aspect: 833.39 / 201.34,
    },
    card: {
      background: [
        "radial-gradient(80% 50% at 50% 42%, rgba(255, 46, 136, 0.22), transparent 70%)",
        "radial-gradient(60% 40% at 50% 100%, rgba(255, 178, 46, 0.16), transparent 70%)",
        "linear-gradient(180deg, #15111d, #06040a)",
      ].join(", "),
      ink: "#f2f0ec",
      accent: "#ffb22e",
      surfaces: ["windows", "keyboard", "controller"],
      scene: "highway",
      artClass: "art-riffover",
    },
    page: {
      pitch: "Your setlist, from anywhere you're allowed to play it.",
      story: [
        "Rhythm games have always had the same ceiling: you play the songs one company licensed and charted for you, and when the setlist runs out, so does the game. The music you actually listen to is almost never on it, and the charts people make for each other live in a gray area nobody can build on.",
        "Riffover is built to be the other thing: a game you shape around the music you have the right to play. It can listen to a song playing in your own music app, once and right there on your PC, and chart it for guitar and drums. It can download songs and charts from a community marketplace, where everything is openly licensed and credited. And it's growing a way for anyone with licensed music, a label, a store, or a charting community, to offer songs straight into the game.",
        "The rules stay simple. Audio on the marketplace is only accepted under open licenses like CC0, CC BY, CC BY-SA, or MIT, every upload is reviewed before it's listed, and every song carries its credits. Audio Riffover listens to on your PC is never saved or uploaded. No account is needed to play, and it's open source, built in public like everything we make.",
        "It's early: pre-alpha dev builds, before early access, with a lot in flight on the marketplace and the sources behind it. We've applied to bring it to Steam.",
      ],
      stepsHeader: {
        title: "How it works",
        lead: "Bring a song in whichever way suits you, and Riffover gets it on the highway.",
      },
      steps: [
        {
          title: "Pick a song",
          body: "Play a track in your music app, download an openly licensed song from the marketplace, or point Riffover at a folder of charts you already have.",
        },
        {
          title: "Get a chart",
          body: "Shared songs come with hand-made charts. Anything else, Riffover listens to once and charts for guitar and drums at four difficulties.",
        },
        {
          title: "Pick your part",
          body: "Choose Play, then guitar or drums and a difficulty. The crowd fires up and four clicks count you in.",
        },
        {
          title: "Hit the notes",
          body: "The song comes in on the downbeat with the highway rolling. Hit the notes as they cross the line to build your multiplier.",
        },
      ],
      featuresHeader: {
        title: "What makes it different",
        lead: "A rhythm game that's open about where its music comes from, and lets you decide what's on the setlist.",
      },
      features: [
        {
          title: "Any song you can play",
          body: "If it plays in a music app on your PC, Riffover can learn it in one listen. Charting happens locally, and the audio is gone the moment the chart is built.",
        },
        {
          title: "A community marketplace",
          body: "Players share songs and charts at riffover.com. Audio is only accepted under open licenses, every upload is reviewed, and every listing carries full credits.",
        },
        {
          title: "Licensed sources",
          body: "An open protocol, in the works, lets anyone with the rights, a label, a store, or a charting community, offer songs that show up right in the game.",
        },
        {
          title: "Make it yours",
          body: "Import a folder of charts you already have, hand-tune a chart and share it back, and set up the game the way you like to play.",
        },
        {
          title: "Guitar or drums",
          body: "Every song gets both parts at four difficulties, with their own best scores. Vocals are on the way.",
        },
        {
          title: "Real controllers",
          body: "Xbox 360 and Xbox One and Series guitars work with no setup, tilt and whammy included. No controller? Play on the keyboard.",
        },
      ],
      pricing: {
        summary:
          "Riffover is open source, so the code and the dev builds on GitHub are free for anyone. It's coming to Steam at a pocket-change price, for anyone who wants it in their library or just wants to chip in.",
        points: [
          "Free dev builds for Windows, straight from GitHub",
          "A small one-time price on Steam, when it lands",
          "No subscription, no ads, no account to play",
        ],
      },
      links: [
        { label: "Visit riffover.com", href: "https://www.riffover.com", hint: "riffover.com" },
        { label: "Get a dev build", href: "https://www.riffover.com/download", hint: "riffover.com/download" },
        { label: "Browse the marketplace", href: "https://www.riffover.com/marketplace", hint: "riffover.com/marketplace" },
        { label: "See how it works", href: "https://www.riffover.com/how-it-works", hint: "riffover.com/how-it-works" },
      ],
    },
  },
];

export function getProduct(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id);
}

/** The product's page on this site. */
export function productHref(p: Product): string {
  return `/products/${p.id}`;
}

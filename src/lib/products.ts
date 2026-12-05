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
      "Riffover is a rhythm game that plays along with whatever music is playing on your Windows PC. Start a song in the app you already use, and Riffover learns it in one listen, then puts you on stage with a crowd, a count-in, and a note highway for guitar or drums.",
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
      pitch: "Your music library is the setlist.",
      story: [
        "Rhythm games have always had the same ceiling: you play the songs someone licensed and charted for you, and when the setlist runs out, so does the game. The music you actually listen to is almost never on it.",
        "Riffover flips that around. Whatever app you already play music in is the song picker and the sound. Riffover listens to a song once, right there on your PC, and writes a chart for guitar and drums at four difficulties. Then you play it.",
        "It needs no music-service API, no login, and no upload. Riffover reads the \"now playing\" state Windows already shows in its media controls, analyzes the audio locally, and deletes it the moment the chart is built. It's also open source, built in public like everything we make.",
        "It's early: pre-alpha dev builds, before early access, and the charts get better with every build. We've applied to bring it to Steam.",
      ],
      stepsHeader: {
        title: "How it works",
        lead: "No song packs and no store to browse. Play something, and Riffover takes it from there.",
      },
      steps: [
        {
          title: "Play any song",
          body: "Start a track in whatever music app you use, as long as it shows up in Windows' media controls. Desktop players work best.",
        },
        {
          title: "Choose Learn",
          body: "Riffover listens once, finds the beat, every hit, and the shape of the melody, and charts it for guitar and drums at four difficulties.",
        },
        {
          title: "Pick your part",
          body: "Choose Play, then guitar or drums and a difficulty. Riffover pauses your app, the crowd fires up, and four clicks count you in.",
        },
        {
          title: "Hit the notes",
          body: "Your song comes back in on the downbeat with the highway rolling. Hit the notes as they cross the line to build your multiplier.",
        },
      ],
      featuresHeader: {
        title: "What makes it different",
        lead: "A rhythm game built around the music you already have, and around keeping it yours.",
      },
      features: [
        {
          title: "Any song you can play",
          body: "If it plays on your PC and reports to Windows' media controls, Riffover can learn it. Your library is the setlist.",
        },
        {
          title: "Guitar or drums",
          body: "Every song you learn gets both parts, at four difficulties, and each part keeps its own best scores. Vocals are on the way.",
        },
        {
          title: "Your audio stays yours",
          body: "Charting happens on your PC. The audio is never saved or uploaded, and it's gone the moment the chart is built.",
        },
        {
          title: "Real controllers",
          body: "Xbox 360 and Xbox One and Series guitars work with no setup, tilt and whammy included. No controller? Play on the keyboard.",
        },
        {
          title: "No account to play",
          body: "Learning, playing, and keeping scores all work without signing in. Online extras like leaderboards will be optional.",
        },
        {
          title: "Free songs, too",
          body: "No music app handy? The marketplace has free, openly licensed songs with hand-made charts that play right inside Riffover.",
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
        { label: "See how it works", href: "https://www.riffover.com/how-it-works", hint: "riffover.com/how-it-works" },
        { label: "Read the FAQ", href: "https://www.riffover.com/faq", hint: "riffover.com/faq" },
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

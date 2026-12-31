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
  | "desktop"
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
  status: "In development" | "Pre-Alpha" | "Beta" | "Live";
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
 *
 * Newest first: a new product goes at the top, so it leads the rail, the nav,
 * and the footer.
 */
export const PRODUCTS: Product[] = [
  {
    id: "exoverse",
    name: "Exoverse",
    url: "https://exoverse.io",
    domain: "exoverse.io",
    tagline: "Get out of the house. Experiment irresponsibly.",
    description:
      "Exoverse is a free, open-source story game that runs in your browser. You wake up at home on an ordinary day, at your real address if you like, and there are dishes. Your neighbor is hiding the only portal gun there is. Outside is the real earth, built from open map data, and past it the moon, the planets, and other stars.",
    status: "In development",
    logo: {
      // Copied from Exoverse's own site (web/www/art/logo.ts in its repo),
      // which draws it inline, until exoverse.io publishes a logo file. It
      // carries its own dark outline, so one file reads on light and dark.
      light: "/products/exoverse/wordmark.svg",
      dark: "/products/exoverse/wordmark.svg",
      aspect: 624 / 168,
    },
    card: {
      background: [
        "radial-gradient(75% 45% at 50% 46%, rgba(141, 252, 90, 0.16), transparent 70%)",
        "radial-gradient(70% 40% at 50% 100%, rgba(141, 150, 240, 0.2), transparent 70%)",
        "linear-gradient(180deg, #1c1838, #0d0a1c)",
      ].join(", "),
      ink: "#f1f2ff",
      accent: "#8dfc5a",
      surfaces: ["web", "keyboard", "controller"],
      scene: "portal",
      artClass: "art-exoverse",
    },
    page: {
      pitch: "It starts with the dishes, and ends a long way from home.",
      story: [
        "Most games about space start you on a ship, already somebody important. We wanted one that starts where you are: in a kitchen, on your own street, with chores to do. Then a neighbor steps out of a door in the air, and everything past the front yard is suddenly closer than it was.",
        "The world is the real one. Streets, houses, and rivers come from open map data as you get to them, and every planet is at its real size, in its real place. You earn your way outward: you start with a rake, and it gets better from there. The story works alone and is better with friends.",
        "It's yours, too. Your home is a file in an open format, so you can build one by hand or in the game, bring it in, and take it to another server. The whole game is open source under the MIT License, and anyone can run a server of their own that doesn't depend on ours.",
        "It's still in the lab. The first chapter is finished, the later ones are being worked on, and our server isn't open to new players yet. Homes stand in the United States for now, though you can travel the rest of the earth already. You can read the comics, look around, and follow the work on GitHub while we get it ready.",
      ],
      stepsHeader: {
        title: "How it goes",
        lead: "From the kitchen sink to other people's suns. We'll leave the surprises to the game.",
      },
      steps: [
        {
          title: "Wake up at home",
          body: "Pick a starter home or bring your own, on a real lot. There are dishes, there are leaves to rake, and every screen in the house says LOOK OUTSIDE.",
        },
        {
          title: "Meet the neighbor",
          body: "Tilda wears tinfoil, pays in cash, and has a portal gun on her belt. First she wants to see what you'd do with it.",
        },
        {
          title: "See the earth",
          body: "Walk your street, drive to another state if you have the weekend, or find a shorter way.",
        },
        {
          title: "Keep going up",
          body: "Past the space station, where it really is right now, to the first footprints on the moon, through Saturn's rings, and on to other stars.",
        },
      ],
      featuresHeader: {
        title: "What makes it different",
        lead: "A story game set on the real earth, open enough that you can add to it, or run all of it yourself.",
      },
      features: [
        {
          title: "Your own street",
          body: "The neighborhood outside your door is built from open maps, and so is the rest of the earth.",
        },
        {
          title: "Real sizes, real places",
          body: "Every planet is at its real size and in its real place, and you can fly to the stars beyond them.",
        },
        {
          title: "In your browser",
          body: "Nothing to install. Open a link and you're standing in a kitchen.",
        },
        {
          title: "Homes you can take with you",
          body: "Draw your house in the game's editor, write it by hand, or have your AI build it. It's one file, and it's yours.",
        },
        {
          title: "Made to be added to",
          body: "Capitals, landmarks, and lore are plain files in the repo. If something's missing, you can put it there.",
        },
        {
          title: "Run your own server",
          body: "Your server has the whole game in it, with its own accounts, homes, and stories. If ours ever goes away, yours keeps going.",
        },
      ],
      pricing: {
        summary:
          "Exoverse is free, all of it, for everybody. The servers aren't free to run, so you can donate if you'd like to help. It unlocks nothing: nobody plays a better game because they paid.",
        points: [
          "The whole game, free, with no ads",
          "Nothing to buy with real money",
          "Open source under MIT, and free to host yourself",
        ],
      },
      links: [
        { label: "Visit exoverse.io", href: "https://exoverse.io", hint: "exoverse.io" },
        { label: "See what's behind it", href: "https://exoverse.io/story", hint: "exoverse.io/story" },
        { label: "Make something for it", href: "https://exoverse.io/make", hint: "exoverse.io/make" },
        { label: "Run your own server", href: "https://exoverse.io/host", hint: "exoverse.io/host" },
      ],
    },
  },
  {
    id: "riffover",
    name: "Riffover",
    url: "https://www.riffover.com",
    domain: "riffover.com",
    tagline: "Play any song. Bring the band.",
    description:
      "Riffover is a free, open-source rhythm game that plays along with the music app you already use. If your app plays it, Riffover charts it in one listen. Add free, openly licensed songs from Explore, community charts from any source you add, or charts you record yourself, and play them with up to four players on one computer, on Windows, macOS, or Linux.",
    status: "Pre-Alpha",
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
      surfaces: ["desktop", "keyboard", "controller"],
      scene: "highway",
      artClass: "art-riffover",
    },
    page: {
      pitch: "Your setlist: every song you've charted, downloaded, or imported.",
      story: [
        "Rhythm games have always had the same ceiling: you play the songs one company licensed and charted for you, and when the setlist runs out, so does the game. The music you actually listen to is almost never on it, and the charts people make for each other live in a gray area nobody can build on.",
        "Riffover is built to be the other thing: a game you shape around the music you already have. It follows the song playing in your own music app, listens once right there on your computer, and charts it. It downloads free, openly licensed songs from Explore, each with a hand-made chart and its credits. It searches community charts from any source you add, over an open protocol anyone can implement. And its Studio lets you record a chart by playing along, or edit one right on the highway.",
        "The rules stay simple. Charts are welcome for any song, but audio is only shared when it's the uploader's own work or openly licensed (CC0, CC BY, CC BY-SA, MIT, or public domain), and every upload is reviewed by a person before it's listed. Audio Riffover listens to on your computer is never saved or uploaded. No account is needed to play, and it's open source under the MIT License, built in public like everything we make.",
        "It's early: pre-alpha dev builds for Windows, macOS, and Linux, earlier than early access. Following your music app is Windows-only for now, with macOS and Linux coming.",
      ],
      stepsHeader: {
        title: "How it works",
        lead: "Any song to the stage in three steps, and then it's yours to make.",
      },
      steps: [
        {
          title: "Play a song",
          body: "Play a track in your music app and Riffover listens, or open a free song from Explore or a chart you already have. Anything without a chart gets one in a single listen.",
        },
        {
          title: "Pick your part",
          body: "Guitar, bass, drums, or vocals, at Easy, Medium, Hard, or Expert. The crowd fires up and you get counted in.",
        },
        {
          title: "Hit the notes",
          body: "Hit the notes as they cross the line on the beat to build your multiplier and fill Surge. Miss too much and the crowd meter fails the song.",
        },
        {
          title: "Make it yours",
          body: "Record your own chart, tune it in the editor, keep every version, and share it back through Explore.",
        },
      ],
      featuresHeader: {
        title: "What makes it different",
        lead: "A rhythm game that's open about where its music comes from, and lets you decide what's on the setlist.",
      },
      features: [
        {
          title: "The music app you already use",
          body: "If your app plays it, Riffover can chart it in one listen. Charting happens locally, never touches your accounts, and AUTO CHART never saves or uploads your audio.",
        },
        {
          title: "Free songs in Explore",
          body: "Openly licensed songs that play right inside Riffover: the music, a hand-made chart, and the credits in one download. Player uploads are reviewed before they're listed.",
        },
        {
          title: "Any source you add",
          body: "Riffover's own listings are just one source. The source protocol is open, so anyone can run one, and Riffover searches every source you add for charts to the song playing.",
        },
        {
          title: "A Studio for your charts",
          body: "RECORD writes down everything you play, EDIT IT opens any chart on the highway itself, and every chart is kept as a version with its own scores.",
        },
        {
          title: "Bring the band",
          body: "Up to four players on one computer, on guitar and drum controllers, a USB-MIDI kit, a microphone, or the keyboard.",
        },
        {
          title: "Verified leaderboards",
          body: "Every leaderboard score is re-judged by Riffover's server from the run's inputs, never taken on the game's word.",
        },
      ],
      pricing: {
        summary:
          "Riffover is free to download, and the download is the whole game. If you can, chip in: the suggested $10 keeps Riffover going, unlocks nothing in the game, and puts a Supporter badge on your profile.",
        points: [
          "Free dev builds for Windows, macOS, and Linux",
          "Optional support, $10 suggested, pay what you like",
          "Open source under MIT, no ads, no account to play",
        ],
      },
      links: [
        { label: "Visit riffover.com", href: "https://www.riffover.com", hint: "riffover.com" },
        { label: "Get a dev build", href: "https://www.riffover.com/download", hint: "riffover.com/download" },
        { label: "Browse Explore", href: "https://www.riffover.com/explore", hint: "riffover.com/explore" },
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

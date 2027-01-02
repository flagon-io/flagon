import type { SceneName } from "@/components/art/scenes";

/**
 * What Flagon, Inc. builds: software products and games. Each one is its own
 * thing, with its own site, docs, and brand. This site gives each a page of its
 * own, at /products/<id> or /games/<id>, told in the company's voice (why we're building it, how it
 * works, how it's priced), and then sends people on to the product itself.
 * Adding one is one object in the CATALOG array, with its `kind`: the home
 * page, the products and games pages, its landing page, and the nav all read
 * from here.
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

/** Software people use, or a game people play. They're listed separately. */
export type ProductKind = "product" | "game";

export type Product = {
  /** Stable key, used for the landing page URL (/products/<id>, /games/<id>). */
  id: string;
  kind: ProductKind;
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

  /** The landing page. Everything below is only shown there. */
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
 * Newest first: a new product or game goes at the top, so it leads the rail,
 * the nav, and the footer.
 */
export const CATALOG: Product[] = [
  {
    id: "chat",
    kind: "product",
    name: "Flagon Chat",
    url: "https://flagon.chat",
    domain: "flagon.chat",
    tagline: "One chat app for work and everyone else.",
    description:
      "Flagon Chat puts your company, your guild, and your family in one fast, native app, with your email, calendar, and tasks beside them. It's open source and yours to run, and it will never be priced per seat.",
    status: "In development",
    logo: {
      // Rendered from the header of Flagon Chat's own site (its inline mark,
      // and the name in Hanken Grotesk Bold), until flagon.chat publishes a
      // logo file.
      light: "/products/chat/wordmark-light.svg",
      dark: "/products/chat/wordmark-dark.svg",
      aspect: 122.88 / 26,
    },
    card: {
      background: [
        "radial-gradient(75% 45% at 50% 46%, rgba(45, 212, 191, 0.18), transparent 70%)",
        "radial-gradient(80% 40% at 50% 100%, rgba(20, 166, 151, 0.3), transparent 70%)",
        "linear-gradient(180deg, #0b2423, #090b0c)",
      ].join(", "),
      ink: "#f2f4f4",
      accent: "#2dd4bf",
      surfaces: ["desktop", "keyboard"],
      scene: "messages",
      artClass: "art-chat",
    },
    page: {
      pitch: "Work, friends, and family in one app, on an account that's yours.",
      story: [
        "Most of us keep one chat app for work, another for friends, and a third for family, and each of them is a web page in a window, using up memory. The work one charges for every person you add, so growing costs more even when nothing else has changed.",
        "We're building one app for all of it. You have one account, and it's yours. Every workspace sits in the same list, and none of them can tell the others are there. Nobody reads a direct message they aren't in: not the owner, not an admin, and there's no setting that changes it.",
        "It's a real app, written for your computer, with no browser hiding inside. The server will be the same open-source build for everyone, with every feature in it, whether we host it, somebody else does, or it sits on a spare computer in your cupboard.",
        "It's early, and there's nothing to download yet. The desktop app runs on Windows as an early build, filled with made-up people. The server comes next, so messages can reach someone, and macOS and Linux are on the way. Calls with sound and picture, phones, and bringing your history with you come later.",
      ],
      stepsHeader: {
        title: "How it will work",
        lead: "One app, as many workspaces as you like, on whichever servers you trust.",
      },
      steps: [
        {
          title: "Make one account",
          body: "It belongs to you, not to your employer. Leave a job and the rest of your workspaces don't notice.",
        },
        {
          title: "Pick who hosts it",
          body: "Use our cloud or someone else's, host workspaces for other people, or run just your own.",
        },
        {
          title: "See it all in one list",
          body: "The app signs in to every server you use and shows them as one, with a single bell for whatever needs you.",
        },
        {
          title: "Give the chores away",
          body: "Agents draft replies and pick up tasks, using the AI you bring. Nothing goes out until you say yes.",
        },
      ],
      featuresHeader: {
        title: "What makes it different",
        lead: "Chat that treats you as a person with a whole life, and a company as a guest in it.",
      },
      features: [
        {
          title: "Native, not a web page",
          body: "It draws every pixel itself, so your memory and battery are left for your own work.",
        },
        {
          title: "Work can't see home",
          body: "Your calendar shows work and your own life side by side. A workspace learns nothing about the others unless you let it.",
        },
        {
          title: "More than messages",
          body: "Your email, calendar, tasks, and voice rooms share the same window, and the same quiet.",
        },
        {
          title: "Agents that ask first",
          body: "Each workspace decides whose AI it allows, and everyone in it can see which. A workspace's agents never read direct messages.",
        },
        {
          title: "Every feature included",
          body: "Single sign-on, audit logs, roles, and retention are for everyone. There's no paid edition to move up to.",
        },
        {
          title: "Free to leave",
          body: "Export a workspace and take it to another host or a server of your own, or bring it back.",
        },
      ],
      pricing: {
        summary:
          "There's nothing to pay for yet. When there is, running it yourself will be free, and Flagon Chat Cloud will cost what it costs us plus a markup we state openly. We'll post prices once we know the real costs.",
        points: [
          "Never priced per seat",
          "The same features either way, and the same public price for everyone",
          "Open source under MIT, and free to run yourself",
        ],
      },
      links: [
        { label: "Visit flagon.chat", href: "https://flagon.chat", hint: "flagon.chat" },
        { label: "Look at every feature", href: "https://flagon.chat/features", hint: "flagon.chat/features" },
        { label: "See what's coming", href: "https://flagon.chat/coming-soon", hint: "flagon.chat/coming-soon" },
        { label: "Read the code", href: "https://github.com/flagon-io/chat", hint: "github.com/flagon-io/chat" },
      ],
    },
  },
  {
    id: "cask",
    kind: "product",
    name: "Cask",
    url: "https://cask.flagon.io",
    domain: "cask.flagon.io",
    tagline: "Your media. Your rules.",
    description:
      "Cask is a free, open-source media server you run at home. Point it at your folders and it organizes your movies and shows, takes requests from the household, and plays them straight in a browser.",
    status: "In development",
    logo: {
      // Cask's own lockup (the Brand component in its app: the barrel icon
      // and the lettering in wordmark.tsx), until cask.flagon.io publishes a
      // logo file. Only the lettering's color changes for light backgrounds.
      light: "/products/cask/wordmark-light.svg",
      dark: "/products/cask/wordmark-dark.svg",
      aspect: 79 / 28,
    },
    card: {
      background: [
        "radial-gradient(75% 45% at 50% 46%, rgba(255, 155, 80, 0.2), transparent 70%)",
        "radial-gradient(70% 40% at 50% 100%, rgba(255, 240, 208, 0.1), transparent 70%)",
        "linear-gradient(180deg, #241811, #0b0c0e)",
      ].join(", "),
      ink: "#faf9f6",
      accent: "#ff9955",
      surfaces: ["web", "api"],
      scene: "shelf",
      artClass: "art-cask",
    },
    page: {
      pitch: "The movies and shows you own, on a server you own.",
      story: [
        "Running your own media library at home usually means running a handful of programs: one to play things, one for movies, another for shows, one more so the family can ask for something. Each has its own settings and its own idea of what you have, and keeping them in agreement becomes a hobby.",
        "Cask does that work in one place. It knows what's in your library, which episodes are missing, who asked for what, and how much room is left. Your household gets one site to browse, ask, and watch, and you decide what each of them can do.",
        "It lives on your hardware and it's open source under the MIT License. It doesn't come with any movies or shows: you bring your own, and use sources you have permission to use.",
        "It's an early alpha, and under heavy development. You can run it today with Docker, but keep the setup you have, and try Cask next to it on sample files until you trust it.",
      ],
      stepsHeader: {
        title: "How it works",
        lead: "From a folder of files to movie night, without leaving your own network.",
      },
      steps: [
        {
          title: "Start it up",
          body: "It runs in Docker, next to whatever you already have. A one-time code makes you the owner.",
        },
        {
          title: "Point it at your folders",
          body: "Cask catalogs what's there and keeps watching. Mount them read-only and it can't touch your files.",
        },
        {
          title: "Let people ask",
          body: "Everyone in the house can browse and request. You approve, or set rules that do it for you.",
        },
        {
          title: "Press play",
          body: "Watch in a browser, switch audio tracks, and pick up where you left off on another device.",
        },
      ],
      featuresHeader: {
        title: "What makes it different",
        lead: "One server for the whole job, that gets along with the ones you already run.",
      },
      features: [
        {
          title: "One library",
          body: "Movies and episodes in one place, with what you have and what's missing side by side.",
        },
        {
          title: "Household requests",
          body: "Everyone gets their own account, with separate approval rules for streams and downloads.",
        },
        {
          title: "Plays in your browser",
          body: "Files your browser understands play as they are. Cask can convert many of the others as you watch.",
        },
        {
          title: "Storage you control",
          body: "Reserve free space, protect favorites, and see exactly which files a cleanup would remove before it does.",
        },
        {
          title: "Works with what you have",
          body: "Connect Plex and your existing media managers, and compare results before you hand anything over.",
        },
        {
          title: "More than movies",
          body: "It catalogs your music, ebooks, audiobooks, magazines, and comics too.",
        },
      ],
      pricing: {
        summary:
          "Cask is free. It runs on your own hardware, so there's nothing for us to host and nothing to bill you for.",
        points: [
          "The whole thing, free",
          "Runs on a computer you already have",
          "Open source under MIT",
        ],
      },
      links: [
        { label: "Visit cask.flagon.io", href: "https://cask.flagon.io", hint: "cask.flagon.io" },
        { label: "Try it next to your setup", href: "https://cask.flagon.io/#install", hint: "cask.flagon.io" },
        { label: "Read the docs", href: "https://github.com/flagon-io/cask#readme", hint: "github.com/flagon-io/cask" },
        { label: "Report a problem", href: "https://github.com/flagon-io/cask/issues", hint: "github.com/flagon-io/cask" },
      ],
    },
  },
  {
    id: "exoverse",
    kind: "game",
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
    kind: "game",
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

/** The two lists, each with the page that introduces it. */
export const KINDS: Record<ProductKind, { label: string; path: string; items: Product[] }> = {
  product: {
    label: "Products",
    path: "/products",
    items: CATALOG.filter((p) => p.kind === "product"),
  },
  game: {
    label: "Games",
    path: "/games",
    items: CATALOG.filter((p) => p.kind === "game"),
  },
};

export function getProduct(kind: ProductKind, id: string): Product | undefined {
  return KINDS[kind].items.find((p) => p.id === id);
}

/** The product's page on this site. */
export function productHref(p: Product): string {
  return `${KINDS[p.kind].path}/${p.id}`;
}

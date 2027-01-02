import type { ComponentType } from "react";
import {
  BookOpen,
  Boxes,
  FlaskConical,
  Gamepad2,
  Info,
  LayoutGrid,
  Megaphone,
  Package,
  Users,
} from "lucide-react";
import { SiDiscord, SiGithub } from "@icons-pack/react-simple-icons";
import { LinkedinIcon } from "@/components/linkedin-icon";
import { KINDS, productHref, type ProductKind } from "@/lib/products";

/**
 * Single source of truth for the company's identity and top-level navigation.
 * Everything that renders the name, the legal entity, links, or the nav reads
 * from here so there is exactly one place to change them.
 */

const links = {
  github: "https://github.com/flagon-io",
  /** The repo backing this site (used for "edit on GitHub" links). */
  repo: "https://github.com/flagon-io/flagon",
  discord: "https://discord.gg/dtYQs6rPXN",
  linkedin: "https://www.linkedin.com/company/flagon-io",
  email: "hey@flagon.io",
} as const;

type IconType = ComponentType<{ className?: string }>;

export type NavLink = {
  label: string;
  href: string;
  external?: boolean;
  icon?: IconType;
};
/** A dropdown: sections of links, rendered with a divider between sections.
 * With a `kind`, the menus show that kind's product cards instead. */
export type NavGroup = {
  label: string;
  kind?: ProductKind;
  sections: readonly (readonly NavLink[])[];
};
export type NavItem = NavLink | NavGroup;

/** A dropdown into each product's (or game's) page. Until the first one ships
 * there's nothing to drop down to, so it's a plain link to the page that shows
 * what's brewing. */
function listNav(kind: ProductKind, icon: IconType): NavItem {
  const { label, path, items } = KINDS[kind];
  if (items.length === 0) return { label, href: path };
  return {
    label,
    kind,
    sections: [
      items.map((p) => ({ label: p.name, href: productHref(p), icon })),
      [{ label: `All ${label.toLowerCase()}`, href: path, icon: LayoutGrid }],
    ],
  };
}

/**
 * Top nav is studio-shaped: client work comes first, since that's how Flagon
 * pays its way today. Products and games follow, each a dropdown into its pages
 * here, which then link out; the handbook, blog, and company pages come after.
 */
const nav: readonly NavItem[] = [
  { label: "Work with us", href: "/work" },
  listNav("product", Package),
  listNav("game", Gamepad2),
  { label: "Blog", href: "/blog" },
  {
    label: "Company",
    sections: [
      [
        { label: "About", href: "/about", icon: Info },
        { label: "Handbook", href: "/handbook", icon: BookOpen },
        { label: "People", href: "/people", icon: Users },
        { label: "Small teams", href: "/teams", icon: Boxes },
        { label: "Media", href: "/media", icon: Megaphone },
      ],
      [
        { label: "Side projects", href: "/side-projects", icon: FlaskConical },
        {
          label: "Discord",
          href: links.discord,
          external: true,
          icon: SiDiscord,
        },
        { label: "GitHub", href: links.github, external: true, icon: SiGithub },
        { label: "LinkedIn", href: links.linkedin, external: true, icon: LinkedinIcon },
      ],
    ],
  },
  { label: "Contact", href: "/contact" },
];

export const site = {
  name: "Flagon",
  legalName: "Flagon, Inc.",
  domain: "flagon.io",
  url: "https://www.flagon.io",
  tagline: "We build good software, in the open.",
  description:
    "Flagon, Inc. is a small, independent software studio. We build software for clients, make products and games of our own, and we run the company in the open: the handbook, the rates, and the way we decide are all public.",
  links,
  nav,
} as const;

export function isNavGroup(item: NavItem): item is NavGroup {
  return "sections" in item;
}

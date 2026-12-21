import {
  docsIntro,
  docsSections,
  type DocBlock,
  type DocSection,
} from "@/content/docs";

/** Sidebar structure. Each id must match a section id in content/docs.ts. */
const docsGroups: readonly { label: string; ids: readonly string[] }[] = [
  { label: "Getting started", ids: ["overview", "how-it-works"] },
  { label: "Trading", ids: ["trading", "funds", "perpetuals", "markets", "fees"] },
  { label: "Safety", ids: ["security", "disclaimer"] },
  { label: "Reference", ids: ["faq", "glossary", "resources"] },
];

export type DocHeading = { id: string; text: string };

export type DocPage = {
  slug: string;
  href: string;
  title: string;
  label: string;
  group: string;
  headings: DocHeading[];
  section: DocSection;
};

export type NavGroup = {
  label: string;
  pages: { href: string; label: string }[];
};

export type SearchItem = {
  href: string;
  title: string;
  crumb: string;
  text: string;
};

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function blockHeadings(blocks: readonly DocBlock[]): DocHeading[] {
  const out: DocHeading[] = [];
  for (const block of blocks) {
    if (block.type === "h3") {
      out.push({ id: slugify(block.text), text: block.text });
    } else if (block.type === "entries" && !block.items.some((i) => i.href)) {
      for (const item of block.items) {
        out.push({ id: slugify(item.title), text: item.title });
      }
    }
  }
  return out;
}

function blockText(block: DocBlock): string {
  switch (block.type) {
    case "p":
    case "h3":
      return block.text;
    case "list":
      return block.items.join(" ");
    case "steps":
      return block.items.map((i) => `${i.title} ${i.text}`).join(" ");
    case "callout":
      return `${block.label} ${block.text}`;
    case "entries":
      return block.items.map((i) => `${i.title} ${i.text}`).join(" ");
  }
}

const sectionsById = new Map(docsSections.map((s) => [s.id, s]));
const grouped = new Set(docsGroups.flatMap((g) => g.ids));
const leftovers = docsSections.filter((s) => !grouped.has(s.id)).map((s) => s.id);

const groupDefs = leftovers.length
  ? [...docsGroups, { label: "More", ids: leftovers }]
  : docsGroups;

function toPage(section: DocSection, group: string): DocPage {
  return {
    slug: section.id,
    href: `/docs/${section.id}`,
    title: section.title,
    label: section.label,
    group,
    headings: blockHeadings(section.blocks),
    section,
  };
}

export const docsPageGroups: { label: string; pages: DocPage[] }[] = groupDefs.map(
  (g) => ({
    label: g.label,
    pages: g.ids.flatMap((id) => {
      const section = sectionsById.get(id);
      return section ? [toPage(section, g.label)] : [];
    }),
  }),
);

export const docsPages: DocPage[] = docsPageGroups.flatMap((g) => g.pages);

export const navGroups: NavGroup[] = docsPageGroups.map((g) => ({
  label: g.label,
  pages: g.pages.map((p) => ({ href: p.href, label: p.label })),
}));

export function getDocPage(slug: string): DocPage | undefined {
  return docsPages.find((p) => p.slug === slug);
}

/** Previous/next in reading order. The welcome page comes first. */
export function getNeighbours(slug: string | null) {
  const welcome = { href: "/docs", title: "Welcome" };
  const order = [
    welcome,
    ...docsPages.map((p) => ({ href: p.href, title: p.title })),
  ];
  const index = slug === null ? 0 : docsPages.findIndex((p) => p.slug === slug) + 1;
  return {
    prev: index > 0 ? order[index - 1] : null,
    next: index < order.length - 1 ? order[index + 1] : null,
  };
}

export const searchIndex: SearchItem[] = [
  {
    href: "/docs",
    title: docsIntro.title,
    crumb: "Welcome",
    text: `${docsIntro.lead} ${docsIntro.paragraphs.join(" ")}`,
  },
  ...docsPages.flatMap((page) => [
    {
      href: page.href,
      title: page.title,
      crumb: page.group,
      text: page.section.blocks.map(blockText).join(" "),
    },
    ...page.headings.map((h) => ({
      href: `${page.href}#${h.id}`,
      title: h.text,
      crumb: `${page.group} › ${page.title}`,
      text: "",
    })),
  ]),
];

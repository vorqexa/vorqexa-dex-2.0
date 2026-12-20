export const siteConfig = {
  name: "Vorqexa",
  tagline: "Perpetual trading, built simply.",
  // Single source of truth for every "Launch app" / Buy / Sell link.
  dexUrl: "https://dex.vorqexa.xyz/",
  socials: {
    x: "https://x.com/Vorqexa" as string | null,
    telegram: "https://t.me/VORQEXACOMMUNITY",
    github: "https://github.com/vorqexa",
    youtube: "https://www.youtube.com/@vorqexa-DEX",
  },
  nav: [
    { label: "Features", href: "/#features" },
    { label: "How it works", href: "/#how-it-works" },
    { label: "Fees", href: "/#fees" },
    { label: "Docs", href: "/docs" },
  ],
} as const;
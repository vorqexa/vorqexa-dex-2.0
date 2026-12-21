import type { Metadata } from "next";
import Link from "next/link";
import { DocsPager } from "@/components/docs/DocsPager";
import { LegacyHashRedirect } from "@/components/docs/LegacyHashRedirect";
import { docsIntro } from "@/content/docs";
import { docsPageGroups, docsPages } from "@/lib/docs-nav";

export const metadata: Metadata = {
  title: "Vorqexa Docs — Trading Guide",
  description: docsIntro.lead,
};

function describe(page: (typeof docsPages)[number]) {
  const p = page.section.blocks.find((b) => b.type === "p");
  const text = p && "text" in p ? p.text : "";
  return text.length > 110 ? `${text.slice(0, 107).trimEnd()}…` : text;
}

export default function DocsWelcomePage() {
  return (
    <article className="max-w-[860px] [overflow-wrap:anywhere]">
      <LegacyHashRedirect slugs={docsPages.map((p) => p.slug)} />
      <p className="text-[12px] font-medium uppercase tracking-[0.12em] text-mint">
        {docsIntro.eyebrow}
      </p>
      <h1 className="mb-4 mt-2 text-[clamp(2rem,1.5rem+2vw,2.875rem)] font-semibold leading-[1.1] tracking-[-0.03em] text-white">
        {docsIntro.title}
      </h1>
      <p className="mb-4 max-w-[62ch] text-[16px] font-normal leading-[1.65] phone:text-[17px] text-white/80">
        {docsIntro.lead}
      </p>
      {docsIntro.paragraphs.map((text) => (
        <p
          key={text}
          className="mb-4 max-w-[68ch] text-[15px] font-normal leading-[1.7] text-white/65"
        >
          {text}
        </p>
      ))}

      {docsPageGroups.map((group) => (
        <section key={group.label} className="mt-10 phone:mt-12">
          <h2 className="mb-4 text-[13px] font-semibold uppercase tracking-[0.1em] text-white/45">
            {group.label}
          </h2>
          <div className="grid gap-3 phone:grid-cols-2">
            {group.pages.map((page) => (
              <Link
                key={page.slug}
                href={page.href}
                className="group flex h-full flex-col rounded-card border border-line bg-panel p-4 transition-colors phone:p-5 duration-150 hover:border-mint/40 hover:bg-panel-2"
              >
                <span className="flex items-center justify-between gap-3 text-[15.5px] font-semibold text-white">
                  {page.title}
                  <span
                    aria-hidden="true"
                    className="text-mint transition-transform duration-150 group-hover:translate-x-0.5"
                  >
                    →
                  </span>
                </span>
                <span className="mt-1.5 text-[13.5px] font-normal leading-6 text-white/60">
                  {describe(page)}
                </span>
              </Link>
            ))}
          </div>
        </section>
      ))}

      <DocsPager slug={null} />
    </article>
  );
}

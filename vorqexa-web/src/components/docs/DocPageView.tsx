import { DocBlocks } from "./DocBlocks";
import { DocsPager } from "./DocsPager";
import { DocsToc } from "./DocsToc";
import type { DocPage } from "@/lib/docs-nav";

export function DocPageView({ page }: { page: DocPage }) {
  const hasToc = page.headings.length > 1;
  return (
    <div
      className={`grid gap-12 ${
        hasToc ? "desktop:grid-cols-[minmax(0,1fr)_190px]" : ""
      }`}
    >
      <article className="min-w-0 [overflow-wrap:anywhere]">
        <p className="text-[12px] font-medium uppercase tracking-[0.12em] text-mint">
          {page.group}
        </p>
        <h1 className="mb-6 mt-2 text-[clamp(1.75rem,1.4rem+1.4vw,2.375rem)] font-semibold leading-[1.15] tracking-[-0.025em] text-white">
          {page.title}
        </h1>
        <DocBlocks blocks={page.section.blocks} />
        <DocsPager slug={page.slug} />
      </article>
      {hasToc ? (
        <aside className="hidden desktop:block">
          <div className="sticky top-6">
            <DocsToc headings={page.headings} />
          </div>
        </aside>
      ) : null}
    </div>
  );
}

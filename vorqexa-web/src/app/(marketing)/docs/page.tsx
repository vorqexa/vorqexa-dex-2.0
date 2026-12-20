import type { Metadata } from "next";
import { DocBlocks } from "@/components/docs/DocBlocks";
import { docsIntro, docsSections } from "@/content/docs";

export const metadata: Metadata = {
  title: "Vorqexa Docs — Trading Guide",
  description: docsIntro.lead,
};

export default function DocsPage() {
  return (
    <article className="[overflow-wrap:anywhere]">
      <p className="text-[10px] font-medium uppercase tracking-[0.14em] text-mint">
        {docsIntro.eyebrow}
      </p>
      <h1 className="mb-4 mt-3 font-display text-display font-semibold">
        {docsIntro.title}
      </h1>
      <p className="mb-4 max-w-[680px] text-lead text-prose">
        {docsIntro.lead}
      </p>
      {docsIntro.paragraphs.map((text) => (
        <p key={text} className="mb-4 max-w-[680px] text-lead text-prose">
          {text}
        </p>
      ))}

      {docsSections.map((section, i) => (
        <section key={section.id} id={section.id} className="mt-14 phone:mt-[72px]">
          <h2 className="mb-3.5 font-display text-title font-semibold">
            {i + 1}. {section.title}
          </h2>
          <DocBlocks blocks={section.blocks} />
        </section>
      ))}
    </article>
  );
}
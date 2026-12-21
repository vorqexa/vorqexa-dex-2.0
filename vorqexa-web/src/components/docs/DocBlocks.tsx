import Link from "next/link";
import type { DocBlock } from "@/content/docs";
import { slugify } from "@/lib/docs-nav";

const body = "mb-4 max-w-[68ch] text-[15px] font-normal leading-[1.7] text-white/75";

function Heading({ text }: { text: string }) {
  const id = slugify(text);
  return (
    <h3
      id={id}
      className="group mb-3 mt-10 scroll-mt-24 text-[19px] font-semibold tracking-[-0.01em] text-white"
    >
      <a href={`#${id}`} className="inline-flex items-center gap-2">
        {text}
        <span
          aria-hidden="true"
          className="text-base font-normal text-mint opacity-0 transition-opacity duration-150 group-hover:opacity-100"
        >
          #
        </span>
      </a>
    </h3>
  );
}

function ResourceCard({
  title,
  text,
  href,
}: {
  title: string;
  text: string;
  href: string;
}) {
  const external = /^https?:\/\//.test(href);
  const cls =
    "group flex h-full flex-col rounded-card border border-line bg-panel p-5 transition-colors duration-150 hover:border-mint/40 hover:bg-panel-2";
  const inner = (
    <>
      <span className="flex items-center justify-between gap-3 text-[15px] font-semibold text-white">
        {title}
        <span
          aria-hidden="true"
          className="text-mint transition-transform duration-150 group-hover:translate-x-0.5"
        >
          {external ? "↗" : "→"}
        </span>
      </span>
      <span className="mt-1.5 text-[13.5px] font-normal leading-6 text-white/65">
        {text}
      </span>
    </>
  );
  return external ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
      {inner}
    </a>
  ) : (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}

function Block({ block }: { block: DocBlock }) {
  switch (block.type) {
    case "p":
      return <p className={body}>{block.text}</p>;

    case "h3":
      return <Heading text={block.text} />;

    case "list":
      return (
        <ul className="mb-4 max-w-[68ch] list-disc space-y-2 pl-5 text-[15px] font-normal leading-[1.7] text-white/75 marker:text-mint/70">
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      );

    case "steps":
      return (
        <ol role="list" className="my-6 max-w-[68ch]">
          {block.items.map((step, i) => (
            <li
              key={step.title}
              className="relative pb-6 pl-11 last:pb-0 before:absolute before:left-[13px] before:top-8 before:bottom-0 before:w-px before:bg-line last:before:hidden"
            >
              <span
                aria-hidden="true"
                className="absolute left-0 top-0 grid size-7 place-items-center rounded-full border border-mint/40 bg-mint/10 text-xs font-semibold text-mint"
              >
                {i + 1}
              </span>
              <h4 className="pt-[3px] text-[15px] font-semibold text-white">
                {step.title}
              </h4>
              <p className="mt-1 text-[14.5px] font-normal leading-[1.7] text-white/70">
                {step.text}
              </p>
            </li>
          ))}
        </ol>
      );

    case "callout":
      return (
        <aside
          role="note"
          className="my-6 flex max-w-[68ch] gap-3 rounded-card border border-mint/25 bg-mint/[0.06] p-4"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 20 20"
            className="mt-0.5 size-5 flex-none text-mint"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          >
            <circle cx="10" cy="10" r="8" />
            <path d="M10 9v5M10 6.2v.1" />
          </svg>
          <p className="text-[14.5px] font-normal leading-[1.7] text-white/80">
            <strong className="font-semibold text-white">{block.label}</strong>{" "}
            {block.text}
          </p>
        </aside>
      );

    case "entries": {
      if (block.items.some((item) => item.href)) {
        return (
          <div className="my-6 grid gap-3 phone:grid-cols-2">
            {block.items.map((item) =>
              item.href ? (
                <ResourceCard
                  key={item.title}
                  title={item.title}
                  text={item.text}
                  href={item.href}
                />
              ) : null,
            )}
          </div>
        );
      }
      return (
        <>
          {block.items.map((item) => (
            <div key={item.title}>
              <Heading text={item.title} />
              <p className={body}>{item.text}</p>
            </div>
          ))}
        </>
      );
    }

    default: {
      const unreachable: never = block;
      return unreachable;
    }
  }
}

export function DocBlocks({ blocks }: { blocks: readonly DocBlock[] }) {
  return (
    <>
      {blocks.map((block, i) => (
        <Block key={i} block={block} />
      ))}
    </>
  );
}

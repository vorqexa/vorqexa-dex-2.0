"use client";

import { useEffect, useState } from "react";

type Item = { id: string; label: string };

/** Offset from the top of the viewport (sticky header + breathing room). */
const ACTIVE_OFFSET = 120;

export function DocsNav({ items }: { items: readonly Item[] }) {
  const [active, setActive] = useState(items[0]?.id ?? "");

  // Scroll-spy: the active item is the last section whose top has passed the
  // offset line; at the very bottom of the page it is always the last item.
  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2;
      let current = items[0]?.id ?? "";
      if (atBottom) {
        current = items[items.length - 1]?.id ?? current;
      } else {
        for (const { id } of items) {
          const el = document.getElementById(id);
          if (el && el.getBoundingClientRect().top <= ACTIVE_OFFSET) current = id;
        }
      }
      setActive(current);
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    frame = requestAnimationFrame(update);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [items]);

  return (
    <nav aria-label="Documentation">
      <p className="mb-3 hidden text-[10px] font-medium uppercase tracking-[0.12em] text-muted tablet:block">
        Documentation
      </p>
      <ul className="-mx-gutter flex gap-2 overflow-x-auto px-gutter pb-1 [mask-image:linear-gradient(to_right,#000_88%,transparent)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden tablet:mx-0 tablet:grid tablet:gap-0.5 tablet:overflow-visible tablet:px-0 tablet:pb-0 tablet:[mask-image:none]">
        {items.map(({ id, label }) => {
          const isActive = id === active;
          return (
            <li key={id} className="flex-none tablet:flex-auto">
              <a
                href={`#${id}`}
                aria-current={isActive ? "location" : undefined}
                className={`flex min-h-10 items-center whitespace-nowrap rounded-full border px-4 text-xs transition-colors duration-150 tablet:block tablet:min-h-0 tablet:rounded-lg tablet:border-0 tablet:px-2.5 tablet:py-[7px] ${
                  isActive
                    ? "border-mint/40 bg-panel-2 text-mint"
                    : "border-line text-muted hover:bg-panel hover:text-fg"
                }`}
              >
                {label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

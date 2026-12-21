"use client";

import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import type { SearchItem } from "@/lib/docs-nav";

function useIsMac() {
  return useSyncExternalStore(
    () => () => {},
    () => /Mac|iPhone|iPad/i.test(navigator.platform),
    () => false,
  );
}

function rank(items: readonly SearchItem[], query: string) {
  const tokens = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (!tokens.length) return items.filter((i) => !i.href.includes("#")).slice(0, 8);

  const scored: { item: SearchItem; score: number; snippet: string }[] = [];
  for (const item of items) {
    const title = item.title.toLowerCase();
    const text = item.text.toLowerCase();
    let score = 0;
    let ok = true;
    for (const t of tokens) {
      const inTitle = title.includes(t);
      const inText = text.includes(t);
      if (!inTitle && !inText) {
        ok = false;
        break;
      }
      score += (inTitle ? 10 : 0) + (inText ? 1 : 0);
    }
    if (!ok) continue;
    if (item.href.includes("#")) score += 2;
    let snippet = "";
    const at = text.indexOf(tokens[0]);
    if (at >= 0 && item.text) {
      const start = Math.max(0, at - 40);
      snippet =
        (start > 0 ? "…" : "") +
        item.text.slice(start, start + 120).trim() +
        (start + 120 < item.text.length ? "…" : "");
    }
    scored.push({ item, score, snippet });
  }
  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, 8).map((s) => ({ ...s.item, snippet: s.snippet }));
}

type Result = SearchItem & { snippet?: string };

export function DocsSearch({ index }: { index: readonly SearchItem[] }) {
  const router = useRouter();
  const isMac = useIsMac();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const listRef = useRef<HTMLUListElement>(null);

  const results = useMemo<Result[]>(() => rank(index, query), [index, query]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const close = () => {
    setOpen(false);
    setQuery("");
    setActive(0);
  };

  const go = (href: string) => {
    close();
    router.push(href);
  };

  const onInputKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      const next = Math.min(active + 1, results.length - 1);
      setActive(next);
      listRef.current?.children[next]?.scrollIntoView({ block: "nearest" });
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      const next = Math.max(active - 1, 0);
      setActive(next);
      listRef.current?.children[next]?.scrollIntoView({ block: "nearest" });
    } else if (e.key === "Enter" && results[active]) {
      e.preventDefault();
      go(results[active].href);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Search docs"
        className="order-2 flex size-11 flex-none items-center justify-center rounded-control border border-line bg-panel text-[13px] text-white/60 transition-colors duration-150 hover:border-white/25 hover:text-white/80 tablet:order-1 tablet:size-auto tablet:min-h-10 tablet:w-full tablet:justify-start tablet:gap-2.5 tablet:px-3 tablet:text-left"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 20 20"
          className="size-[18px] flex-none tablet:size-4"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
        >
          <circle cx="9" cy="9" r="5.5" />
          <path d="m13.5 13.5 3 3" />
        </svg>
        <span className="hidden flex-1 tablet:inline">Search docs</span>
        <kbd className="hidden rounded-md tablet:inline-block border border-line px-1.5 py-0.5 font-sans text-[11px] text-white/50">
          {isMac ? "⌘K" : "Ctrl K"}
        </kbd>
      </button>

      {open && (
        <div
          className="fixed inset-0 z-[1200] flex items-start justify-center bg-black/70 px-4 pt-[12vh] backdrop-blur-sm"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) close();
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Search documentation"
            className="w-full max-w-[560px] overflow-hidden rounded-card border border-line bg-panel shadow-2xl"
          >
            <input
              autoFocus
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setActive(0);
              }}
              onKeyDown={onInputKey}
              placeholder="Search the docs…"
              aria-label="Search the docs"
              className="w-full border-b border-line bg-transparent px-4 py-3.5 text-[15px] text-white outline-none placeholder:text-white/40"
            />
            {results.length === 0 ? (
              <p className="px-4 py-8 text-center text-[14px] text-white/55">
                No results for “{query}”.
              </p>
            ) : (
              <ul ref={listRef} className="max-h-[50vh] overflow-y-auto p-2">
                {results.map((r, i) => (
                  <li key={r.href}>
                    <button
                      type="button"
                      onMouseMove={() => setActive(i)}
                      onClick={() => go(r.href)}
                      className={`block w-full rounded-lg px-3 py-2.5 text-left ${
                        i === active ? "bg-mint/10" : ""
                      }`}
                    >
                      <span
                        className={`block text-[14px] font-medium ${
                          i === active ? "text-mint" : "text-white"
                        }`}
                      >
                        {r.title}
                      </span>
                      <span className="block text-[12px] text-white/45">
                        {r.crumb}
                      </span>
                      {r.snippet ? (
                        <span className="mt-0.5 block text-[12.5px] leading-5 text-white/60">
                          {r.snippet}
                        </span>
                      ) : null}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}
    </>
  );
}

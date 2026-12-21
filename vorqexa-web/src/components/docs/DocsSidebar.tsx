"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { NavGroup, SearchItem } from "@/lib/docs-nav";
import { DocsSearch } from "./DocsSearch";

export function DocsSidebar({
  groups,
  index,
}: {
  groups: readonly NavGroup[];
  index: readonly SearchItem[];
}) {
  const pathname = usePathname().replace(/\/$/, "") || "/";
  // Remember which page the mobile menu was opened on; navigating closes it.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenOn(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const all = [{ href: "/docs", label: "Welcome" }, ...groups.flatMap((g) => g.pages)];
  const current = all.find((p) => p.href === pathname)?.label ?? "Documentation";

  const link = (href: string, label: string) => {
    const active = href === pathname;
    return (
      <Link
        href={href}
        aria-current={active ? "page" : undefined}
        className={`flex min-h-11 items-center rounded-lg px-3 text-[14px] transition-colors duration-150 tablet:block tablet:min-h-0 tablet:py-[7px] tablet:text-[13.5px] ${
          active
            ? "bg-mint/10 font-medium text-mint"
            : "font-normal text-white/70 hover:bg-white/[0.05] hover:text-white"
        }`}
      >
        {label}
      </Link>
    );
  };

  return (
    <>
      {/* Phone only: tap outside the open menu to close it. */}
      {open && (
        <button
          type="button"
          aria-label="Close menu"
          onClick={() => setOpenOn(null)}
          className="fixed inset-0 -z-10 bg-black/60 tablet:hidden"
        />
      )}

      <div className="flex items-center gap-2 tablet:grid tablet:gap-3">
        <button
          type="button"
          aria-expanded={open}
          aria-controls="docs-nav"
          onClick={() => setOpenOn(open ? null : pathname)}
          className="order-1 flex min-h-11 min-w-0 flex-1 items-center gap-2.5 rounded-control border border-line bg-panel px-3.5 text-left text-[14px] text-white tablet:hidden"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 20 20"
            className="size-4 flex-none text-white/60"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          >
            {open ? <path d="m5 5 10 10M15 5 5 15" /> : <path d="M3.5 6h13M3.5 10h13M3.5 14h13" />}
          </svg>
          <span className="truncate">{current}</span>
          <svg
            aria-hidden="true"
            viewBox="0 0 20 20"
            className={`ml-auto size-4 flex-none text-white/50 transition-transform duration-150 ${open ? "rotate-180" : ""}`}
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          >
            <path d="m5 8 5 5 5-5" />
          </svg>
        </button>

        <DocsSearch index={index} />
      </div>

      <nav
        id="docs-nav"
        aria-label="Documentation"
        className={`${
          open
            ? "absolute inset-x-0 top-full block max-h-[72dvh] overflow-y-auto overscroll-contain border-b border-line bg-base px-gutter pb-5 pt-2 shadow-2xl"
            : "hidden"
        } tablet:static tablet:mt-6 tablet:block tablet:max-h-none tablet:overflow-visible tablet:border-0 tablet:bg-transparent tablet:p-0 tablet:shadow-none`}
      >
        <ul className="grid gap-0.5">
          <li>{link("/docs", "Welcome")}</li>
        </ul>
        {groups.map((group) => (
          <div key={group.label} className="mt-5 tablet:mt-6">
            <p className="mb-1 px-3 text-[11px] font-semibold uppercase tracking-[0.1em] text-white/40 tablet:mb-1.5">
              {group.label}
            </p>
            <ul className="grid gap-0.5">
              {group.pages.map((p) => (
                <li key={p.href}>{link(p.href, p.label)}</li>
              ))}
            </ul>
          </div>
        ))}
      </nav>
    </>
  );
}

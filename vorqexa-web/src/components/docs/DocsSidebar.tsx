"use client";

import { useState } from "react";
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

  const all = [{ href: "/docs", label: "Welcome" }, ...groups.flatMap((g) => g.pages)];
  const current = all.find((p) => p.href === pathname)?.label ?? "Documentation";

  const link = (href: string, label: string) => {
    const active = href === pathname;
    return (
      <Link
        href={href}
        aria-current={active ? "page" : undefined}
        className={`block rounded-lg px-3 py-[7px] text-[13.5px] transition-colors duration-150 ${
          active
            ? "bg-mint/10 font-medium text-mint"
            : "font-normal text-white/65 hover:bg-white/[0.05] hover:text-white"
        }`}
      >
        {label}
      </Link>
    );
  };

  return (
    <div className="grid gap-3">
      <DocsSearch index={index} />

      <button
        type="button"
        aria-expanded={open}
        aria-controls="docs-nav"
        onClick={() => setOpenOn(open ? null : pathname)}
        className="flex min-h-11 items-center justify-between rounded-control border border-line bg-panel px-3.5 text-[13.5px] text-white tablet:hidden"
      >
        <span>
          <span className="text-white/50">Menu · </span>
          {current}
        </span>
        <svg
          aria-hidden="true"
          viewBox="0 0 20 20"
          className={`size-4 transition-transform duration-150 ${open ? "rotate-180" : ""}`}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        >
          <path d="m5 8 5 5 5-5" />
        </svg>
      </button>

      <nav
        id="docs-nav"
        aria-label="Documentation"
        className={`${open ? "block" : "hidden"} tablet:block`}
      >
        <ul className="grid gap-0.5">
          <li>{link("/docs", "Welcome")}</li>
        </ul>
        {groups.map((group) => (
          <div key={group.label} className="mt-6">
            <p className="mb-1.5 px-3 text-[11px] font-semibold uppercase tracking-[0.1em] text-white/40">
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
    </div>
  );
}

import Link from "next/link";
import { getNeighbours } from "@/lib/docs-nav";

const card =
  "group block rounded-card border border-line bg-panel p-4 transition-colors duration-150 hover:border-mint/40 hover:bg-panel-2";

export function DocsPager({ slug }: { slug: string | null }) {
  const { prev, next } = getNeighbours(slug);
  if (!prev && !next) return null;
  return (
    <nav
      aria-label="Previous and next page"
      className="mt-16 grid gap-3 border-t border-line pt-8 phone:grid-cols-2"
    >
      {prev ? (
        <Link href={prev.href} className={card}>
          <span className="block text-[12px] text-white/45">← Previous</span>
          <span className="mt-1 block text-[15px] font-medium text-white group-hover:text-mint">
            {prev.title}
          </span>
        </Link>
      ) : (
        <span />
      )}
      {next ? (
        <Link href={next.href} className={`${card} phone:text-right`}>
          <span className="block text-[12px] text-white/45">Next →</span>
          <span className="mt-1 block text-[15px] font-medium text-white group-hover:text-mint">
            {next.title}
          </span>
        </Link>
      ) : null}
    </nav>
  );
}

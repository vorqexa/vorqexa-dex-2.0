"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

/** Old links looked like /docs#fees. Send them to the new per-page URL. */
export function LegacyHashRedirect({ slugs }: { slugs: readonly string[] }) {
  const router = useRouter();
  useEffect(() => {
    const hash = window.location.hash.slice(1);
    if (hash && slugs.includes(hash)) router.replace(`/docs/${hash}`);
  }, [router, slugs]);
  return null;
}

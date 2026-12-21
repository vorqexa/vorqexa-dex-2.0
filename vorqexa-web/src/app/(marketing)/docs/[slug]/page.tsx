import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DocPageView } from "@/components/docs/DocPageView";
import { docsPages, getDocPage } from "@/lib/docs-nav";

export function generateStaticParams() {
  return docsPages.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = getDocPage(slug);
  if (!page) return {};
  const firstParagraph = page.section.blocks.find((b) => b.type === "p");
  return {
    title: `${page.title} — Vorqexa Docs`,
    description: firstParagraph && "text" in firstParagraph ? firstParagraph.text : undefined,
  };
}

export default async function DocsSlugPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = getDocPage(slug);
  if (!page) notFound();
  return <DocPageView page={page} />;
}

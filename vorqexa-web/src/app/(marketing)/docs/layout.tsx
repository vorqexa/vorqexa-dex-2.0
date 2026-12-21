import { Container } from "@/components/ui/Container";
import { DocsSidebar } from "@/components/docs/DocsSidebar";
import { navGroups, searchIndex } from "@/lib/docs-nav";

export default function DocsLayout({ children }: { children: React.ReactNode }) {
  return (
    <Container className="grid grid-cols-[minmax(0,1fr)] gap-6 pb-16 pt-4 tablet:grid-cols-[230px_minmax(0,1fr)] tablet:gap-12 tablet:pb-24 tablet:pt-8">
      <aside className="tablet:sticky tablet:top-6 tablet:h-max tablet:max-h-[calc(100dvh-3rem)] tablet:overflow-y-auto tablet:pb-6 tablet:pr-1">
        <DocsSidebar groups={navGroups} index={searchIndex} />
      </aside>
      <div className="min-w-0">{children}</div>
    </Container>
  );
}

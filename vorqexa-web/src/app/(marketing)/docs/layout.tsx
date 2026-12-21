import { Container } from "@/components/ui/Container";
import { DocsSidebar } from "@/components/docs/DocsSidebar";
import { navGroups, searchIndex } from "@/lib/docs-nav";

export default function DocsLayout({ children }: { children: React.ReactNode }) {
  return (
    <Container className="pb-16 tablet:grid tablet:grid-cols-[230px_minmax(0,1fr)] tablet:gap-12 tablet:pb-24 tablet:pt-8">
      <aside className="sticky top-0 z-40 -mx-gutter mb-6 border-b border-line bg-base/95 px-gutter py-2 backdrop-blur tablet:top-6 tablet:z-auto tablet:mx-0 tablet:mb-0 tablet:h-max tablet:max-h-[calc(100dvh-3rem)] tablet:overflow-y-auto tablet:border-0 tablet:bg-transparent tablet:p-0 tablet:pb-6 tablet:pr-1 tablet:backdrop-blur-none">
        <DocsSidebar groups={navGroups} index={searchIndex} />
      </aside>
      <div className="min-w-0">{children}</div>
    </Container>
  );
}

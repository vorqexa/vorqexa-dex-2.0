import type { ReactNode } from "react";
import { Container } from "./Container";
import { SectionDivider } from "./Divider";

/** Plain section on the page background, opened by the shared divider line. */
export function PanelSection({
  id,
  children,
}: {
  id?: string;
  strip?: boolean;
  children: ReactNode;
}) {
  return (
    <section id={id} className="relative z-[1]">
      <SectionDivider />
      <div className="py-section">
        <Container>{children}</Container>
      </div>
    </section>
  );
}

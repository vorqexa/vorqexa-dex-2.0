import { features } from "@/content/home";
import { PanelSection } from "@/components/ui/PanelSection";
import { SectionHead } from "@/components/ui/SectionHead";
import { ApproachCards } from "@/components/ui/ApproachCards";
import {
  OrderbookIcon,
  MarketsIcon,
  PnlIcon,
  ShieldIcon,
} from "@/components/ui/Icons";

export function Features() {
  return (
    <PanelSection id="features" strip>
      <SectionHead title={features.heading} intro={features.intro} />
      <ApproachCards
        items={features.items}
        icons={[<OrderbookIcon key="a" />, <MarketsIcon key="b" />, <PnlIcon key="c" />, <ShieldIcon key="d" />]}
      />
    </PanelSection>
  );
}

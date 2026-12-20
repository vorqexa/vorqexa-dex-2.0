import { steps } from "@/content/home";
import { PanelSection } from "@/components/ui/PanelSection";
import { SectionHead } from "@/components/ui/SectionHead";
import { ApproachCards } from "@/components/ui/ApproachCards";
import {
  WalletIcon,
  UserPlusIcon,
  BoltIcon,
  DepositIcon,
} from "@/components/ui/Icons";

export function Steps() {
  return (
    <PanelSection id="how-it-works">
      <SectionHead title={steps.heading} intro={steps.intro} />
      <ApproachCards
        items={steps.items}
        icons={[<WalletIcon key="a" />, <UserPlusIcon key="b" />, <BoltIcon key="c" />, <DepositIcon key="d" />]}
      />
    </PanelSection>
  );
}

import { Container } from "@/components/ui/Container";
import { Hero } from "@/components/marketing/Hero";
import { Features } from "@/components/marketing/Features";
import { Steps } from "@/components/marketing/Steps";
import { Fees } from "@/components/marketing/Fees";
import { Chains } from "@/components/marketing/Chains";
import { CtaBand } from "@/components/marketing/CtaBand";

export default function Home() {
  return (
    <>
      <Hero />
      <Container>
        <div className="border-t border-line" />
      </Container>
      <Features />
      <Steps />
      <Fees />
      <Chains />
      <CtaBand />
    </>
  );
}

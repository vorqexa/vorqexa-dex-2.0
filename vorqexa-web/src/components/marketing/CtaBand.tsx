import { siteConfig } from "@/config/site";
import { cta } from "@/content/home";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { ChevronRight } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";
import { SectionDivider } from "@/components/ui/Divider";

export function CtaBand() {
  return (
    <section className="relative z-[1]">
      <SectionDivider />
      <div className="py-section">
      <Container>
        <Reveal className="text-center">
          <h2 className="mx-auto max-w-[16ch] font-display text-h2 font-bold">{cta.heading}</h2>
          <p className="text-body-light mx-auto mt-5 max-w-[36ch] text-sub text-prose phone:max-w-[46ch]">
            {cta.text}
          </p>
          <div className="mt-9 flex justify-center">
            <ButtonLink href={siteConfig.dexUrl} variant="glow" size="lg" aria-label="Launch app">
              Launch app <ChevronRight />
            </ButtonLink>
          </div>
        </Reveal>
      </Container>
      </div>
    </section>
  );
}

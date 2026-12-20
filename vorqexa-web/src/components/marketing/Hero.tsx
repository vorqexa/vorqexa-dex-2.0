import { siteConfig } from "@/config/site";
import { hero } from "@/content/home";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { ChevronRight } from "@/components/ui/Icons";
import { OrderBookPreview } from "./OrderBookPreview";

const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

export function Hero() {
  return (
    <section className="hero-glow relative overflow-x-clip">
      <Container className="flex flex-col items-center pb-section pt-[clamp(2rem,1.2rem+4vw,4.5rem)] text-center">
        <h1
          style={d(80)}
          className="anim-fade-up max-w-[16ch] font-display text-hero font-bold tablet:max-w-[18ch]"
        >
          {hero.title}
        </h1>

        <p
          style={d(160)}
          className="anim-fade-up text-body-light mt-5 max-w-[34ch] text-sub text-prose phone:max-w-[48ch]"
        >
          {hero.lead}
        </p>

        <div
          style={d(240)}
          className="anim-fade-up mt-9 flex w-full flex-col items-stretch gap-3.5 justify-center phone:flex-row phone:gap-4"
        >
          <ButtonLink
            href={siteConfig.dexUrl}
            variant="primary"
            size="lg"
            aria-label="Launch app"
          >
            Launch app <ChevronRight />
          </ButtonLink>
          <ButtonLink
            href="/#how-it-works"
            variant="outline"
            size="lg"
          >
            How it works
          </ButtonLink>
        </div>

        <div style={{ ...d(320), width: "100%", maxWidth: 540 }} className="anim-fade-up mt-14 text-left tablet:mt-16">
          <OrderBookPreview />
        </div>

        <div
          style={{ ...d(400), width: "100%", maxWidth: 640 }}
          className="anim-fade-up mt-6 rounded-card border border-line bg-panel/90 text-left"
        >
          <ul className="grid grid-cols-1 divide-y divide-line phone:grid-cols-3 phone:divide-x phone:divide-y-0">
            {hero.stats.map((s) => (
              <li key={s.title} className="px-5 py-5 phone:px-6">
                <p className="text-[1rem] font-semibold leading-snug text-fg">{s.title}</p>
                <span className="mt-1 block text-xs leading-[1.5] text-muted">{s.caption}</span>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}

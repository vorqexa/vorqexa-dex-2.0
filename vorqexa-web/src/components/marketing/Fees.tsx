import { siteConfig } from "@/config/site";
import { fees } from "@/content/home";
import { Section } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Reveal } from "@/components/ui/Reveal";

const MINT = "#a5f6cd";
const MONO = "var(--font-jetbrains-mono), ui-monospace, monospace";

const BASE = 200;
const BAR_W = 40;
const GAP = 28;
const HEIGHTS = [56, 84, 70, 112, 98, 142];

export function Fees() {
  return (
    <Section id="fees">
      <div
        className="grid grid-cols-1 items-center tablet:grid-cols-2"
        style={{ columnGap: 80, rowGap: 48 }}
      >
        <Reveal>
          <div>
            <div className="font-mono text-[11px] text-mint">{fees.eyebrow}</div>
            <h2
              className="font-display text-display font-semibold"
              style={{ marginTop: 16 }}
            >
              {fees.heading}
            </h2>
            <p
              className="max-w-[480px] text-lead text-muted"
              style={{ marginTop: 20 }}
            >
              {fees.text}
            </p>
            <div style={{ marginTop: 48 }}>
              <ButtonLink href={siteConfig.dexUrl} aria-label="Launch app">
                Launch app
              </ButtonLink>
            </div>
          </div>
        </Reveal>

        <Reveal>
          <div
            className="rounded-panel border border-line bg-panel"
            style={{ padding: 36 }}
          >
            <div
              className="flex items-center justify-between border-b border-line"
              style={{ paddingBottom: 24 }}
            >
              <div className="flex items-center" style={{ gap: 12 }}>
                <span
                  style={{
                    display: "inline-block",
                    width: 8,
                    height: 8,
                    borderRadius: 9999,
                    background: MINT,
                  }}
                />
                <span className="font-display text-card font-semibold">{fees.card.title}</span>
              </div>
              <span className="font-mono text-[10px] uppercase tracking-wider text-muted">
                {fees.card.tag}
              </span>
            </div>

            <div style={{ marginTop: 28 }}>
              <svg
                viewBox="0 0 420 236"
                role="img"
                aria-label="Illustration: each trade is mostly profit you keep, with only a thin slice going to fees."
                style={{ width: "100%", height: "auto", display: "block" }}
              >
                {[60, 110, 160].map((y) => (
                  <line key={y} x1="0" x2="420" y1={y} y2={y} stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
                ))}
                <line x1="0" x2="420" y1={BASE} y2={BASE} stroke="rgba(255,255,255,0.18)" strokeWidth="1" />

                {HEIGHTS.map((h, i) => {
                  const x = 20 + i * (BAR_W + GAP);
                  const y = BASE - h;
                  return (
                    <g key={i}>
                      <rect x={x} y={y} width={BAR_W} height={3.5} rx={1.75} fill="#ffffff" />
                      <rect x={x} y={y + 6} width={BAR_W} height={h - 6} rx={4} fill={MINT} />
                    </g>
                  );
                })}

                <text x="0" y="226" fill="#ffffff" fillOpacity="0.7" fontSize="10" style={{ fontFamily: MONO }}>
                  {fees.card.xLabel}
                </text>
              </svg>
            </div>

            <div style={{ marginTop: 24, display: "flex", flexWrap: "wrap", alignItems: "center", gap: 28 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span style={{ width: 14, height: 14, borderRadius: 4, background: MINT, flex: "none" }} />
                <span className="text-copy text-muted">{fees.card.legendKeep}</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span style={{ width: 14, height: 4, borderRadius: 2, background: "#ffffff", flex: "none" }} />
                <span className="text-copy text-muted">{fees.card.legendFee}</span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

import { Reveal } from "./Reveal";

export function SectionHead({
  title,
  intro,
}: {
  title: string;
  intro: string;
}) {
  return (
    <Reveal className="mx-auto mb-head max-w-[640px] text-center">
      <h2 className="font-display text-h2 font-bold">{title}</h2>
      <p className="text-body-light mx-auto mt-5 max-w-[36ch] text-sub text-prose phone:max-w-[46ch]">
        {intro}
      </p>
    </Reveal>
  );
}

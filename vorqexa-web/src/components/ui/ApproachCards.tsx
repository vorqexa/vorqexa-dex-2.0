import type { ReactNode } from "react";
import { Reveal } from "./Reveal";
import { IconTile } from "./IconTile";

export type CardItem = { title: string; text: string };

/**
 * One idea per screen on phones (icon, title, copy, divider), 2 columns on
 * tablets and 4 on desktop. Same pattern for Features and Steps.
 */
export function ApproachCards({
  items,
  icons,
}: {
  items: CardItem[];
  icons: ReactNode[];
}) {
  return (
    <Reveal group>
      <ul className="mx-auto grid max-w-[1100px] grid-cols-1 gap-0 tablet:grid-cols-2 tablet:gap-5 desktop:grid-cols-4">
        {items.map((item, i) => (
          <li
            key={item.title}
            style={{ "--i": i } as React.CSSProperties}
            className="reveal-item text-center tablet:rounded-card tablet:border tablet:border-line tablet:bg-panel tablet:px-7 tablet:py-10"
          >
            <IconTile>{icons[i]}</IconTile>
            <h3 className="font-display text-tile-title font-semibold">{item.title}</h3>
            <p className="text-body-light mx-auto mt-3 max-w-[30ch] text-small text-prose">
              {item.text}
            </p>
            {i < items.length - 1 && (
              <span
                aria-hidden="true"
                className="divider my-10 block max-w-[250px] tablet:hidden"
              />
            )}
          </li>
        ))}
      </ul>
    </Reveal>
  );
}

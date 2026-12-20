import Link from "next/link";
import type { ReactNode } from "react";

type Props = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "ghost" | "glow" | "outline" | "outlineDark";
  size?: "md" | "nav" | "block" | "lg";
  className?: string;
  "aria-label"?: string;
};

// Pill-shaped ends, like the rounded corners of an iPhone. In Chrome and Edge
// the global squircle rule smooths them into Apple's continuous curve.
const base =
  "inline-flex items-center justify-center whitespace-nowrap rounded-[22px] border border-transparent font-semibold " +
  "transition duration-200 ease-out cursor-pointer active:translate-y-px";

// The inset highlight on top and soft shade on the bottom make the button
// read as a rounded cylinder instead of a flat slab.
const variants = {
  primary:
    "bg-mint text-on-mint shadow-[inset_0_1px_0_rgba(255,255,255,0.45),inset_0_-4px_8px_rgba(0,0,0,0.16)] " +
    "hover:-translate-y-px hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.45),inset_0_-4px_8px_rgba(0,0,0,0.16),0_0_0_4px_rgba(165,246,205,0.28)]",
  glow:
    "!rounded-full gap-2 bg-mint text-on-mint shadow-[0_0_30px_rgba(165,246,205,0.45)] " +
    "hover:-translate-y-0.5 hover:shadow-[0_0_46px_rgba(165,246,205,0.7)]",
  outline:
    "!rounded-full gap-2 !border-2 !border-fg bg-transparent text-fg hover:bg-fg hover:text-base",
  outlineDark:
    "!rounded-full gap-2 !border-2 !border-on-mint bg-transparent text-on-mint hover:bg-on-mint hover:text-mint",
  ghost: "border-line bg-transparent text-fg hover:border-mint hover:text-mint",
};

const sizes = {
  lg: "min-h-[3.25rem] px-8 text-[0.875rem]",
  md: "min-h-11 px-[26px] text-[12.5px]",
  nav: "min-h-10 px-[18px] text-[11.5px] tablet:min-h-11 tablet:px-[26px] tablet:text-[12.5px]",
  block: "min-h-11 flex-1 px-2.5 text-[11px] phone:text-[11.5px]",
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "md",
  className = "",
  ...rest
}: Props) {
  const classes = `${base} ${variants[variant]} ${sizes[size]} ${className}`;
  if (/^https?:\/\//.test(href)) {
    return (
      <a href={href} rel="noopener noreferrer" className={classes} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={classes} {...rest}>
      {children}
    </Link>
  );
}
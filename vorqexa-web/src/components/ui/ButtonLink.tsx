import Link from "next/link";
import type { ReactNode } from "react";

type Props = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "ghost";
  size?: "md" | "nav" | "block";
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
  ghost: "border-line bg-transparent text-fg hover:border-mint hover:text-mint",
};

const sizes = {
  md: "min-h-11 px-[26px] text-[14.5px]",
  nav: "min-h-10 px-[18px] text-[13.5px] tablet:min-h-11 tablet:px-[26px] tablet:text-[14.5px]",
  block: "min-h-11 flex-1 px-2.5 text-[12.5px] phone:text-[13.5px]",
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
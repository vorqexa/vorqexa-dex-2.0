import Link from "next/link";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { SectionDivider } from "@/components/ui/Divider";
import { Logo } from "./Logo";
import {
  XIcon,
  TelegramIcon,
  GithubIcon,
  YoutubeIcon,
  DocIcon,
} from "./SocialIcons";

const iconLink =
  "group grid h-11 w-11 place-items-center text-fg transition-colors duration-150 hover:text-mint";
const icon = "h-7 w-7";

export function Footer() {
  const { socials } = siteConfig;

  return (
    <footer className="relative z-[1] text-center">
      <SectionDivider />
      <div className="py-section">
      <Container>
        <Link href="/" aria-label="Vorqexa home" className="inline-flex min-h-11 items-center">
          <Logo compact />
        </Link>

        <div className="mx-auto mt-9 flex max-w-[420px] items-center justify-between">
          {socials.x ? (
            <a href={socials.x} target="_blank" rel="noopener noreferrer" aria-label="X / Twitter" className={iconLink}>
              <XIcon className={icon} />
            </a>
          ) : null}
          <a href={socials.telegram} target="_blank" rel="noopener noreferrer" aria-label="Telegram" className={iconLink}>
            <TelegramIcon className={icon} />
          </a>
          <a href={socials.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className={iconLink}>
            <GithubIcon className={icon} />
          </a>
          <a href={socials.youtube} target="_blank" rel="noopener noreferrer" aria-label="YouTube" className={iconLink}>
            <YoutubeIcon className={icon} />
          </a>
          <Link href="/docs" aria-label="Documentation" className={iconLink}>
            <DocIcon className={icon} />
          </Link>
        </div>

        <p className="mt-9 text-[0.8125rem] font-medium text-prose">
          © 2026 Vorqexa. All rights reserved.
        </p>
        <p className="mt-1.5 text-xs text-muted">{siteConfig.tagline}</p>
      </Container>
      </div>
    </footer>
  );
}

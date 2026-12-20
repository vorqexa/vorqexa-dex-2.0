import Link from "next/link";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";

export function Header() {
  return (
    <header className="relative z-50">
      <Container>
        <nav
          aria-label="Main"
          className="flex items-center justify-between py-5 tablet:py-6"
        >
          <Link href="/" aria-label="Vorqexa home" className="inline-flex min-h-11 items-center">
            <Logo />
          </Link>

          <div className="hidden items-center gap-[22px] tablet:flex desktop:gap-[38px]">
            {siteConfig.nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-[13px] text-muted transition-colors duration-150 hover:text-fg"
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-2.5">
            <ButtonLink href={siteConfig.dexUrl} variant="primary" size="nav" aria-label="Launch app">
              Launch app
            </ButtonLink>
            <MobileMenu />
          </div>
        </nav>
      </Container>
    </header>
  );
}

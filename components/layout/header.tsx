import Link from "next/link";

import { Container } from "@/components/common/container";
import { MainNav } from "@/components/layout/main-nav";
import { MobileNav } from "@/components/layout/mobile-nav";
import { ModeToggle } from "@/components/layout/mode-toggle";
import { siteConfig } from "@/lib/site";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur">
      <Container className="flex h-14 items-center gap-4">
        <MobileNav />
        <Link href="/" className="font-heading text-base font-semibold">
          {siteConfig.name}
        </Link>
        <MainNav />
        <div className="ml-auto">
          <ModeToggle />
        </div>
      </Container>
    </header>
  );
}

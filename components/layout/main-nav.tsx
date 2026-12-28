"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense } from "react";

import { isActivePath, siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

function NavLinks({ pathname }: { pathname: string | null }) {
  return (
    <nav aria-label="주요 메뉴" className="hidden items-center gap-1 md:flex">
      {siteConfig.nav.map((item) => {
        const active = pathname !== null && isActivePath(pathname, item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "rounded-lg px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground",
              active && "bg-muted font-medium text-foreground",
            )}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}

function ActiveNavLinks() {
  return <NavLinks pathname={usePathname()} />;
}

/**
 * 헤더의 데스크톱 메뉴. 현재 페이지를 강조합니다.
 * 미리 만들어 두지 않은 동적 주소에서는 usePathname이 대기 상태가 되므로
 * Suspense로 감싸고, 그동안은 강조 없는 메뉴를 보여 줍니다.
 */
export function MainNav() {
  return (
    <Suspense fallback={<NavLinks pathname={null} />}>
      <ActiveNavLinks />
    </Suspense>
  );
}

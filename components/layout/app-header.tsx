"use client";

import { usePathname } from "next/navigation";
import { Suspense } from "react";

import { ModeToggle } from "@/components/layout/mode-toggle";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Separator } from "@/components/ui/separator";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { isActivePath, siteConfig } from "@/lib/site";

function CurrentPage() {
  const pathname = usePathname();
  const current = siteConfig.appNav.find((item) =>
    isActivePath(pathname, item.href),
  );
  if (!current) return null;

  return (
    <>
      <BreadcrumbSeparator />
      <BreadcrumbItem>
        <BreadcrumbPage>{current.label}</BreadcrumbPage>
      </BreadcrumbItem>
    </>
  );
}

/** 앱 화면의 상단 바: 사이드바 여닫기, 현재 위치, 테마 전환. */
export function AppHeader() {
  return (
    <header className="sticky top-0 z-30 flex h-14 shrink-0 items-center gap-2 border-b bg-background/80 px-4 backdrop-blur">
      <SidebarTrigger className="-ml-1" />
      <Separator
        orientation="vertical"
        className="mr-2 data-vertical:h-4 data-vertical:self-center"
      />
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>{siteConfig.name}</BreadcrumbItem>
          <Suspense fallback={null}>
            <CurrentPage />
          </Suspense>
        </BreadcrumbList>
      </Breadcrumb>
      <div className="ml-auto">
        <ModeToggle />
      </div>
    </header>
  );
}

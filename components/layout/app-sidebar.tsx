"use client";

import {
  ArrowLeftIcon,
  LayoutDashboardIcon,
  type LucideIcon,
  SettingsIcon,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense } from "react";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  useSidebar,
} from "@/components/ui/sidebar";
import { isActivePath, siteConfig } from "@/lib/site";

type AppNavIcon = (typeof siteConfig.appNav)[number]["icon"];

/** lib/site.ts의 appNav 아이콘 이름을 실제 아이콘으로 연결합니다. */
const icons: Record<AppNavIcon, LucideIcon> = {
  dashboard: LayoutDashboardIcon,
  settings: SettingsIcon,
};

/** 모바일에서는 사이드바가 화면을 덮는 서랍이므로, 메뉴를 누르면 닫습니다. */
function useCloseOnNavigate() {
  const { setOpenMobile } = useSidebar();
  return () => setOpenMobile(false);
}

function NavItems({ pathname }: { pathname: string | null }) {
  const closeMobile = useCloseOnNavigate();

  return (
    <SidebarMenu>
      {siteConfig.appNav.map((item) => {
        const Icon = icons[item.icon];
        return (
          <SidebarMenuItem key={item.href}>
            <SidebarMenuButton
              render={<Link href={item.href} onClick={closeMobile} />}
              isActive={pathname !== null && isActivePath(pathname, item.href)}
              tooltip={item.label}
            >
              <Icon />
              <span>{item.label}</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        );
      })}
    </SidebarMenu>
  );
}

function ActiveNavItems() {
  return <NavItems pathname={usePathname()} />;
}

/** 앱 화면의 왼쪽 메뉴. Ctrl/⌘ + B로 접고 펼 수 있습니다. */
export function AppSidebar() {
  const closeMobile = useCloseOnNavigate();

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              size="lg"
              render={<Link href="/dashboard" onClick={closeMobile} />}
            >
              <span className="flex aspect-square size-8 items-center justify-center rounded-lg bg-primary font-heading text-sm font-semibold text-primary-foreground">
                {siteConfig.name.slice(0, 1)}
              </span>
              <span className="font-heading font-semibold">
                {siteConfig.name}
              </span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>메뉴</SidebarGroupLabel>
          <SidebarGroupContent>
            {/* 동적 주소에서는 usePathname이 대기 상태가 될 수 있어 Suspense로 감쌉니다. */}
            <Suspense fallback={<NavItems pathname={null} />}>
              <ActiveNavItems />
            </Suspense>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              render={<Link href="/" onClick={closeMobile} />}
              tooltip="사이트로 돌아가기"
            >
              <ArrowLeftIcon />
              <span>사이트로 돌아가기</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}

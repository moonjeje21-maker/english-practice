import type { Metadata } from "next";

import { AppHeader } from "@/components/layout/app-header";
import { AppSidebar } from "@/components/layout/app-sidebar";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";

export const metadata: Metadata = {
  robots: { index: false },
};

/**
 * 로그인 후 쓰는 앱 화면의 틀: 왼쪽 사이드바 + 상단 바 + 본문.
 * 인증은 아직 연결되어 있지 않습니다. 연결할 때 이 레이아웃에서 접근을 확인하세요.
 */
export default function AppLayout({ children }: LayoutProps<"/">) {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <AppHeader />
        <div className="flex-1 py-8">{children}</div>
      </SidebarInset>
    </SidebarProvider>
  );
}

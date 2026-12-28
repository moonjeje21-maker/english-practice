/**
 * 사이트 전역 설정. 새 프로젝트를 시작할 때 이 파일부터 수정하세요.
 */
export const siteConfig = {
  name: "Starter Kit",
  description:
    "Next.js 16, Tailwind CSS v4, shadcn/ui로 만든 웹 개발 스타터 킷입니다.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  /** 소개용 화면(헤더, 모바일 메뉴)의 메뉴 */
  nav: [
    { href: "/", label: "홈" },
    { href: "/blog", label: "블로그" },
  ],
  /** 앱 화면(사이드바)의 메뉴. 아이콘은 components/layout/app-sidebar.tsx에서 연결합니다. */
  appNav: [
    { href: "/dashboard", label: "대시보드", icon: "dashboard" },
    { href: "/settings", label: "설정", icon: "settings" },
  ],
  /** 푸터 링크 묶음 */
  footer: [
    {
      title: "둘러보기",
      links: [
        { href: "/", label: "홈" },
        { href: "/blog", label: "블로그" },
      ],
    },
    {
      title: "예제 화면",
      links: [
        { href: "/login", label: "로그인" },
        { href: "/dashboard", label: "대시보드" },
      ],
    },
  ],
} as const;

/** 현재 주소가 메뉴 항목에 해당하는지 판단합니다. 하위 주소도 포함합니다. */
export function isActivePath(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

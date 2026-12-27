/**
 * 사이트 전역 설정. 새 프로젝트를 시작할 때 이 파일부터 수정하세요.
 */
export const siteConfig = {
  name: "Starter Kit",
  description:
    "Next.js 16, Tailwind CSS v4, shadcn/ui로 만든 웹 개발 스타터 킷입니다.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  nav: [
    { href: "/", label: "홈" },
    { href: "/blog", label: "블로그" },
  ],
} as const;

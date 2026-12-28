import type { Metadata } from "next";

import { AuthShell } from "@/components/layout/auth-shell";

export const metadata: Metadata = {
  robots: { index: false },
};

/** 로그인·회원가입 화면의 틀: 내용을 화면 가운데에 둡니다. */
export default function AuthLayout({ children }: LayoutProps<"/">) {
  return <AuthShell>{children}</AuthShell>;
}

import type { Metadata } from "next";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { LoginForm } from "./login-form";

export const metadata: Metadata = {
  title: "로그인",
};

export default function LoginPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>
          <h1>로그인</h1>
        </CardTitle>
        <CardDescription>
          폼 검증 예제입니다. 실제 인증은 연결되어 있지 않습니다.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <LoginForm />
      </CardContent>
    </Card>
  );
}

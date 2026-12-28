"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { toast } from "@/components/ui/toast";
import { type LoginValues, loginSchema } from "@/lib/validations/auth";

import { login } from "./actions";

export function LoginForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  async function onSubmit(values: LoginValues) {
    try {
      const result = await login(values);
      toast.add({
        type: result.ok ? "success" : "error",
        title: result.ok ? "로그인했습니다" : "로그인하지 못했습니다",
        description: result.message,
      });
    } catch (error) {
      // 네트워크가 끊겼거나 서버가 응답하지 못한 경우입니다.
      console.error(error);
      toast.add({
        type: "error",
        title: "요청을 보내지 못했습니다",
        description: "네트워크 상태를 확인하고 다시 시도해 주세요.",
      });
    }
  }

  // method="post": 화면이 준비되기 전에 제출돼도 입력값이 주소창에 남지 않게 합니다.
  return (
    <form method="post" onSubmit={handleSubmit(onSubmit)} noValidate>
      <FieldGroup>
        <Field data-invalid={!!errors.email}>
          <FieldLabel htmlFor="email">이메일</FieldLabel>
          <Input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="name@example.com"
            aria-invalid={!!errors.email}
            {...register("email")}
          />
          <FieldError errors={[errors.email]} />
        </Field>
        <Field data-invalid={!!errors.password}>
          <FieldLabel htmlFor="password">비밀번호</FieldLabel>
          <Input
            id="password"
            type="password"
            autoComplete="current-password"
            aria-invalid={!!errors.password}
            {...register("password")}
          />
          <FieldError errors={[errors.password]} />
        </Field>
        <Button type="submit" size="lg" disabled={isSubmitting}>
          {isSubmitting ? <Spinner data-icon="inline-start" /> : null}
          로그인
        </Button>
      </FieldGroup>
    </form>
  );
}

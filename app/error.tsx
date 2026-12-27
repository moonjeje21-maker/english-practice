"use client"; // 에러 경계는 클라이언트 컴포넌트여야 합니다.

import { useEffect } from "react";

import { Button } from "@/components/ui/button";

export default function ErrorPage({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    // 필요하면 여기서 에러 수집 서비스로 보냅니다.
    console.error(error);
  }, [error]);

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col items-start gap-4 px-4 py-24">
      <h1 className="font-heading text-3xl font-semibold tracking-tight">
        문제가 발생했습니다
      </h1>
      <p className="text-muted-foreground">
        페이지를 불러오지 못했습니다. 다시 시도해 주세요.
      </p>
      <Button onClick={() => retry()}>다시 시도</Button>
    </div>
  );
}

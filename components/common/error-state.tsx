"use client";

import { useEffect } from "react";

import { Container } from "@/components/common/container";
import { Button } from "@/components/ui/button";

/** error.tsx 파일들이 함께 쓰는 오류 화면. */
export function ErrorState({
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
    <Container className="flex flex-col items-start gap-4 py-24">
      <h1 className="font-heading text-3xl font-semibold tracking-tight">
        문제가 발생했습니다
      </h1>
      <p className="text-muted-foreground">
        페이지를 불러오지 못했습니다. 다시 시도해 주세요.
      </p>
      <Button onClick={() => retry()}>다시 시도</Button>
    </Container>
  );
}

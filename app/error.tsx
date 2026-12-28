"use client"; // 에러 경계는 클라이언트 컴포넌트여야 합니다.

import { ErrorState } from "@/components/common/error-state";

/** 그룹 레이아웃 자체에서 난 오류를 받는 마지막 안전망. */
export default function ErrorPage(props: {
  error: unknown;
  retry: () => void;
}) {
  return <ErrorState {...props} />;
}

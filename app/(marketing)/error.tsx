"use client"; // 에러 경계는 클라이언트 컴포넌트여야 합니다.

import { ErrorState } from "@/components/common/error-state";

/** 소개용 화면의 오류. 헤더와 푸터는 그대로 남습니다. */
export default function ErrorPage(props: {
  error: unknown;
  retry: () => void;
}) {
  return <ErrorState {...props} />;
}

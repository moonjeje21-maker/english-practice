import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col items-start gap-4 px-4 py-24">
      <p className="text-sm text-muted-foreground">404</p>
      <h1 className="font-heading text-3xl font-semibold tracking-tight">
        페이지를 찾을 수 없습니다
      </h1>
      <p className="text-muted-foreground">
        주소가 바뀌었거나 삭제된 페이지입니다.
      </p>
      <Link href="/" className={buttonVariants()}>
        홈으로 이동
      </Link>
    </div>
  );
}

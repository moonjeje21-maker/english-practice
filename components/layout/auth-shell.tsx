import { ArrowLeftIcon } from "lucide-react";
import Link from "next/link";

import { ModeToggle } from "@/components/layout/mode-toggle";
import { buttonVariants } from "@/components/ui/button";
import { siteConfig } from "@/lib/site";

/** 로그인, 회원가입처럼 한 가지 일에 집중하는 화면의 틀. 내용을 화면 가운데에 둡니다. */
export function AuthShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-1 flex-col">
      <header className="flex h-14 items-center justify-between px-4">
        <Link
          href="/"
          className={buttonVariants({ variant: "ghost", size: "sm" })}
        >
          <ArrowLeftIcon data-icon="inline-start" />
          {siteConfig.name}
        </Link>
        <ModeToggle />
      </header>
      <main className="flex flex-1 items-center justify-center px-4 py-12">
        <div className="w-full max-w-sm">{children}</div>
      </main>
    </div>
  );
}

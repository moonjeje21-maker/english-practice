import {
  ArrowRightIcon,
  DatabaseIcon,
  MoonIcon,
  PaletteIcon,
  ZapIcon,
} from "lucide-react";
import Link from "next/link";

import { PostGrid } from "@/components/post-card";
import { ToastDemo } from "@/components/toast-demo";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getPosts } from "@/lib/content";
import { siteConfig } from "@/lib/site";

const features = [
  {
    icon: ZapIcon,
    title: "Next.js 16 App Router",
    description: "Cache Components와 Turbopack이 기본으로 켜져 있습니다.",
  },
  {
    icon: PaletteIcon,
    title: "Tailwind CSS v4 + shadcn/ui",
    description: "CSS 변수 기반 테마와 바로 쓸 수 있는 UI 컴포넌트.",
  },
  {
    icon: MoonIcon,
    title: "다크 모드",
    description: "라이트, 다크, 시스템 설정을 헤더에서 전환합니다.",
  },
  {
    icon: DatabaseIcon,
    title: "교체 가능한 데이터 계층",
    description: "JSON으로 시작하고, 어댑터를 추가해 CMS로 바꿉니다.",
  },
];

export default async function HomePage() {
  const posts = await getPosts();

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-16 px-4 py-16">
      <section className="flex flex-col items-start gap-6">
        <h1 className="font-heading text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
          웹 개발을 바로 시작하는 {siteConfig.name}
        </h1>
        <p className="max-w-2xl text-lg text-muted-foreground text-pretty">
          {siteConfig.description} 설정에 시간을 쓰지 않고 첫 화면부터 만들 수
          있습니다.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link href="/blog" className={buttonVariants({ size: "lg" })}>
            예제 블로그 보기
            <ArrowRightIcon data-icon="inline-end" />
          </Link>
          <ToastDemo />
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2">
        {features.map((feature) => (
          <Card key={feature.title}>
            <CardHeader>
              <feature.icon className="mb-2 size-5 text-muted-foreground" />
              <CardTitle>{feature.title}</CardTitle>
              <CardDescription>{feature.description}</CardDescription>
            </CardHeader>
          </Card>
        ))}
      </section>

      <section className="flex flex-col gap-6">
        <div className="flex items-end justify-between gap-4">
          <h2 className="font-heading text-2xl font-semibold tracking-tight">
            최근 글
          </h2>
          <Link
            href="/blog"
            className="text-sm text-muted-foreground hover:text-foreground"
          >
            전체 보기
          </Link>
        </div>
        <PostGrid posts={posts.slice(0, 3)} />
      </section>
    </div>
  );
}

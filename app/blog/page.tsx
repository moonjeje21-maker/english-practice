import type { Metadata } from "next";

import { PostGrid } from "@/components/post-card";
import { getPosts } from "@/lib/content";

export const metadata: Metadata = {
  title: "블로그",
  description: "스타터 킷 사용법을 설명하는 예제 글 목록입니다.",
};

export default async function BlogPage() {
  const posts = await getPosts();

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-8 px-4 py-12">
      <header className="flex flex-col gap-2">
        <h1 className="font-heading text-3xl font-semibold tracking-tight">
          블로그
        </h1>
        <p className="text-muted-foreground">
          데이터 계층에서 가져온 글 {posts.length}개를 보여 줍니다.
        </p>
      </header>
      {posts.length > 0 ? (
        <PostGrid posts={posts} />
      ) : (
        <p className="rounded-xl border border-dashed p-8 text-center text-muted-foreground">
          아직 글이 없습니다. content/posts.json에 글을 추가하세요.
        </p>
      )}
    </div>
  );
}

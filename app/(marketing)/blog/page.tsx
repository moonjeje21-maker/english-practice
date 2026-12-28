import type { Metadata } from "next";

import { PostGrid } from "@/components/blog/post-card";
import { Container } from "@/components/common/container";
import { EmptyState } from "@/components/common/empty-state";
import { PageHeader } from "@/components/common/page-header";
import { getPosts } from "@/lib/content";

export const metadata: Metadata = {
  title: "블로그",
  description: "스타터 킷 사용법을 설명하는 예제 글 목록입니다.",
};

export default async function BlogPage() {
  const posts = await getPosts();

  return (
    <Container className="flex flex-col gap-8 py-12">
      <PageHeader
        title="블로그"
        description={`데이터 계층에서 가져온 글 ${posts.length}개를 보여 줍니다.`}
      />
      {posts.length > 0 ? (
        <PostGrid posts={posts} />
      ) : (
        <EmptyState
          title="아직 글이 없습니다"
          description="content/posts.json에 글을 추가하세요."
        />
      )}
    </Container>
  );
}

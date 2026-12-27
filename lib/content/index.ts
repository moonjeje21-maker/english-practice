import { cacheLife, cacheTag } from "next/cache";

import { jsonAdapter } from "./adapters/json";
import type { ContentAdapter, Post } from "./types";

export type { ContentAdapter, Post } from "./types";

/** 재검증에 쓰는 캐시 태그. /api/revalidate에서 이 값을 무효화합니다. */
export const POSTS_TAG = "posts";

/**
 * 사용할 수 있는 데이터 소스 목록.
 * 새 어댑터를 만들면 여기에 등록하고 CONTENT_SOURCE 환경 변수로 선택합니다.
 */
const adapters: Record<string, ContentAdapter> = {
  json: jsonAdapter,
};

function getAdapter(): ContentAdapter {
  const source = process.env.CONTENT_SOURCE ?? "json";
  const adapter = adapters[source];
  if (!adapter) {
    throw new Error(
      `알 수 없는 CONTENT_SOURCE "${source}". 사용 가능: ${Object.keys(adapters).join(", ")}`,
    );
  }
  return adapter;
}

/** 모든 글을 최신순으로 가져옵니다. */
export async function getPosts(): Promise<Post[]> {
  "use cache";
  cacheLife("hours");
  cacheTag(POSTS_TAG);

  const posts = await getAdapter().getPosts();
  return [...posts].sort((a, b) => b.date.localeCompare(a.date));
}

/** slug로 글 하나를 가져옵니다. 없으면 null을 반환합니다. */
export async function getPostBySlug(slug: string): Promise<Post | null> {
  "use cache";
  cacheLife("hours");
  cacheTag(POSTS_TAG);

  return getAdapter().getPostBySlug(slug);
}

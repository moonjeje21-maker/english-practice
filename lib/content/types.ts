export interface Post {
  slug: string;
  title: string;
  description: string;
  /** ISO 날짜 (YYYY-MM-DD) */
  date: string;
  tags: string[];
  /** 본문. 문단은 빈 줄(\n\n)로 구분합니다. */
  body: string;
}

/**
 * 모든 데이터 소스가 구현해야 하는 인터페이스.
 * 새 소스(Contentful, Sanity, Notion, Airtable 등)는 이 모양만 맞추면 됩니다.
 */
export interface ContentAdapter {
  getPosts(): Promise<Post[]>;
  getPostBySlug(slug: string): Promise<Post | null>;
}

import posts from "@/content/posts.json";

import type { ContentAdapter, Post } from "../types";

const allPosts: Post[] = posts;

export const jsonAdapter: ContentAdapter = {
  async getPosts() {
    return allPosts;
  },
  async getPostBySlug(slug) {
    return allPosts.find((post) => post.slug === slug) ?? null;
  },
};

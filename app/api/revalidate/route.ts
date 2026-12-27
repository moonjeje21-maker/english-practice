import { timingSafeEqual } from "node:crypto";
import { revalidateTag } from "next/cache";

import { POSTS_TAG } from "@/lib/content";

function isAuthorized(request: Request): boolean {
  const secret = process.env.REVALIDATE_SECRET;
  const provided = request.headers.get("x-revalidate-secret");
  if (!secret || !provided) return false;

  const expected = Buffer.from(secret);
  const actual = Buffer.from(provided);
  return expected.length === actual.length && timingSafeEqual(expected, actual);
}

/**
 * 콘텐츠 캐시를 무효화합니다. CMS 웹훅이나 배포 스크립트에서 호출하세요.
 *
 *   curl -X POST http://localhost:3000/api/revalidate \
 *     -H "x-revalidate-secret: $REVALIDATE_SECRET"
 */
export async function POST(request: Request) {
  if (!process.env.REVALIDATE_SECRET) {
    return Response.json(
      {
        revalidated: false,
        message: "REVALIDATE_SECRET이 설정되지 않았습니다.",
      },
      { status: 503 },
    );
  }

  if (!isAuthorized(request)) {
    return Response.json(
      { revalidated: false, message: "인증에 실패했습니다." },
      { status: 401 },
    );
  }

  // "max": 새 데이터를 만드는 동안 기존 콘텐츠를 계속 보여 줍니다.
  revalidateTag(POSTS_TAG, "max");

  return Response.json({ revalidated: true, tag: POSTS_TAG });
}

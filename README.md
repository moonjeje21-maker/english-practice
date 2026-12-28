# Starter Kit

웹 개발을 바로 시작할 수 있는 Next.js 스타터 킷입니다.

## 기술 스택

| 기술                                                      | 버전                                         | 용도        |
| --------------------------------------------------------- | -------------------------------------------- | ----------- |
| [Next.js](https://nextjs.org/docs)                        | 16 (App Router, Turbopack, Cache Components) | 프레임워크  |
| [TypeScript](https://www.typescriptlang.org/docs/)        | 7                                            | 언어        |
| [Tailwind CSS](https://tailwindcss.com/docs)              | 4                                            | 스타일링    |
| [shadcn/ui](https://ui.shadcn.com/docs)                   | Base UI 기반                                 | UI 컴포넌트 |
| [Lucide React](https://lucide.dev)                        | 1                                            | 아이콘      |
| [Biome](https://biomejs.dev)                              | 2                                            | 린트, 포맷  |
| [next-themes](https://github.com/pacocoursey/next-themes) | 0.4                                          | 다크 모드   |
| [React Hook Form](https://react-hook-form.com)            | 7                                            | 폼 상태     |
| [Zod](https://zod.dev)                                    | 4                                            | 입력 검증   |
| [Playwright](https://playwright.dev)                      | 1                                            | 화면 테스트 |

## 시작하기

Node.js 20.18.1 이상이 필요합니다.

```bash
npm install
cp .env.example .env.local
npm run dev
```

브라우저에서 http://localhost:3000 을 엽니다.

## 명령어

| 명령어                | 설명                                                           |
| --------------------- | -------------------------------------------------------------- |
| `npm run dev`         | 개발 서버 실행                                                 |
| `npm run build`       | 프로덕션 빌드                                                  |
| `npm start`           | 빌드 결과 실행                                                 |
| `npm run lint`        | Biome 린트·포맷 검사 (`next build`는 린트를 실행하지 않습니다) |
| `npm run format`      | Biome으로 코드 포맷 정리                                       |
| `npm run typecheck`   | 라우트 타입 생성 후 타입 검사                                  |
| `npm run test:e2e`    | Playwright 화면 테스트 (앱을 빌드해 3100번 포트에서 실행)      |
| `npm run test:e2e:ui` | 테스트를 화면으로 보면서 실행                                  |

## 폴더 구조

```
app/
  layout.tsx            # 최상위 틀 (글꼴, 테마, 알림). 헤더·푸터는 여기 두지 않습니다
  (marketing)/          # 소개용 화면: 헤더 + 본문 + 푸터
    page.tsx            #   랜딩 페이지 (/)
    blog/               #   목록, 상세([slug]), 로딩 화면
  (auth)/               # 로그인용 화면: 가운데 정렬
    login/              #   폼 검증 예제 (/login)
  (app)/                # 앱 화면: 사이드바 + 상단 바
    dashboard/          #   대시보드 예제 (/dashboard)
    settings/           #   설정 예제 (/settings)
  api/revalidate/       # 캐시 재검증 API
  error.tsx, not-found.tsx
  sitemap.ts, robots.ts
components/
  ui/                   # 1층: shadcn/ui 기본 요소
  common/               # 2층: 기본 요소를 묶은 공통 블록
  layout/               # 3층: 헤더, 푸터, 사이드바 등 화면 틀
  blog/, demo/          # 특정 기능 전용 컴포넌트
hooks/                  # 공용 훅
lib/
  site.ts               # 사이트 이름, 설명, 메뉴
  validations/          # 입력 검증 규칙 (zod)
  content/              # 데이터 계층
content/
  posts.json            # 샘플 데이터
```

괄호가 붙은 폴더(`(marketing)` 등)는 주소에 나타나지 않습니다. 화면 틀을 나누는 용도입니다.

## 컴포넌트 계층

아래층만 가져다 쓰는 것이 규칙입니다. 예를 들어 `ui/`는 `common/`을 가져오지 않습니다.

| 층  | 위치                 | 역할                                     | 예                                                                  |
| --- | -------------------- | ---------------------------------------- | ------------------------------------------------------------------- |
| 1   | `components/ui/`     | shadcn/ui 원본. 가급적 수정하지 않습니다 | `Button`, `Field`, `Table`                                          |
| 2   | `components/common/` | 여러 화면에서 쓰는 조합                  | `Container`, `PageHeader`, `Section`, `EmptyState`, `ConfirmDialog` |
| 3   | `components/layout/` | 화면의 틀                                | `Header`, `Footer`, `AppSidebar`, `AuthShell`                       |
| 4   | `app/`               | 실제 페이지와 데이터                     | 홈, 블로그, 대시보드                                                |

- 가로 폭과 좌우 여백은 `Container`로 맞춥니다. 페이지에서 `max-w-*`를 직접 쓰지 않습니다.
- 새 페이지는 화면 종류에 맞는 그룹 폴더 안에 만들면 틀이 자동으로 적용됩니다.

## 폼과 입력 검증

폼은 [React Hook Form](https://react-hook-form.com), 검증은 [Zod](https://zod.dev)를 씁니다. 예제는 `app/(auth)/login/`에 있습니다.

1. `lib/validations/`에 zod 규칙을 만듭니다.
2. 폼에서 `zodResolver(규칙)`으로 연결하고, 오류는 `<FieldError errors={[errors.필드]} />`로 보여 줍니다.
3. 서버 액션에서 같은 규칙으로 한 번 더 검증합니다. 서버 액션은 화면을 거치지 않고도 호출할 수 있기 때문입니다.

로그인 예제는 검증까지만 동작합니다. 실제 인증은 연결되어 있지 않고, `/dashboard`와 `/settings`도 누구나 열 수 있습니다.

## 새 프로젝트로 바꾸는 순서

1. `lib/site.ts`에서 사이트 이름, 설명, 메뉴를 수정합니다.
2. `content/posts.json`의 샘플 글을 실제 콘텐츠로 바꿉니다.
3. `.env.local`의 `NEXT_PUBLIC_SITE_URL`을 실제 주소로 바꿉니다.
4. `app/(marketing)/page.tsx`의 랜딩 화면을 수정합니다.

## 화면 테스트

[Playwright](https://playwright.dev)로 실제 브라우저에서 주요 흐름을 검사합니다. 테스트는 `tests/`에 있습니다.

```bash
npm run test:e2e
```

- 데스크톱(Chromium, WebKit)과 모바일(Pixel 5, iPhone 12) 화면 크기로 돌립니다. Firefox는 GitHub Actions에서만 돌립니다.
- 실패하면 `npx playwright show-report`로 보고서를 엽니다.
- GitHub에 올리면 `.github/workflows/playwright.yml`이 같은 테스트를 자동으로 돌립니다.

## UI 컴포넌트 추가

```bash
npx shadcn@latest add tabs
```

이 프로젝트의 shadcn/ui는 Base UI 기반입니다. Radix 기반 예제와 다른 점이 하나 있습니다. 다른 요소로 렌더링할 때 `asChild` 대신 `render`를 씁니다.

```tsx
<DropdownMenuTrigger render={<Button variant="outline" />}>
  열기
</DropdownMenuTrigger>;
```

링크를 버튼 모양으로 만들 때는 `buttonVariants`를 씁니다.

```tsx
<Link href="/blog" className={buttonVariants({ size: "lg" })}>
  블로그
</Link>;
```

알림은 어디서든 `toast.add()`로 띄웁니다.

```tsx
import { toast } from "@/components/ui/toast";

toast.add({ type: "success", title: "저장했습니다" });
```

## 데이터 계층

페이지는 `lib/content`의 두 함수만 호출합니다.

```ts
import { getPosts, getPostBySlug } from "@/lib/content";
```

두 함수는 `'use cache'`로 캐시되며(유지 시간 `hours`), `posts` 태그가 붙어 있습니다.

### 새 데이터 소스 추가 (Contentful, Sanity, Notion, Airtable 등)

1. `lib/content/adapters/`에 `ContentAdapter`를 구현한 파일을 만듭니다.

   ```ts
   // lib/content/adapters/my-cms.ts
   import type { ContentAdapter } from "../types"

   export const myCmsAdapter: ContentAdapter = {
     async getPosts() {
       // CMS에서 가져와 Post[] 모양으로 변환
     },
     async getPostBySlug(slug) {
       // 없으면 null 반환
     },
   }
   ```

2. `lib/content/index.ts`의 `adapters`에 등록합니다.

   ```ts
   const adapters = { json: jsonAdapter, "my-cms": myCmsAdapter }
   ```

3. `.env.local`에서 `CONTENT_SOURCE=my-cms`로 바꿉니다.

### 캐시 재검증

콘텐츠가 바뀌면 재검증 API를 호출합니다. `.env.local`에 `REVALIDATE_SECRET`을 설정해야 동작합니다.

```bash
curl -X POST http://localhost:3000/api/revalidate \
  -H "x-revalidate-secret: <REVALIDATE_SECRET 값>"
```

## 알아 둘 점

- **`params`는 Promise입니다.** `const { slug } = await params`로 받습니다.
- **존재하지 않는 글 주소는 HTTP 200으로 응답합니다.** 404 화면과 `noindex` 메타 태그는 정상적으로 나갑니다. Cache Components에서 화면 전송이 시작된 뒤에는 상태 코드를 바꿀 수 없기 때문이며, Next.js 공식 동작입니다. 상태 코드 404가 꼭 필요하면 `proxy.ts`에서 처리하세요.
- **에디터는 TypeScript 6 서버를 씁니다.** 명령줄의 `tsc`와 빌드는 TypeScript 7을 쓰지만, Next.js 에디터 플러그인(서버 컴포넌트에서 `useState` 사용 경고 등)은 TypeScript 7 네이티브 서버에서 동작하지 않습니다. 그래서 `.vscode/settings.json`에서 네이티브 서버를 꺼 두었고, VS Code는 내장된 TypeScript 6 서버로 플러그인을 실행합니다.
- **Next.js 16은 이전 버전과 다른 점이 많습니다.** 코드를 쓰기 전에 `node_modules/next/dist/docs/`의 문서를 확인하세요(`AGENTS.md` 참고).

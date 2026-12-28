import { expect, test } from "@playwright/test";

test.describe("소개용 화면", () => {
  test("홈이 열리고 최근 글이 보인다", async ({ page }) => {
    await page.goto("/");

    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      "웹 개발을 바로 시작하는",
    );
    await expect(page.getByRole("heading", { name: "최근 글" })).toBeVisible();
    await expect(page.getByRole("contentinfo")).toBeVisible();
  });

  test("메뉴로 블로그에 가서 글을 연다", async ({ page, isMobile }) => {
    await page.goto("/");

    if (isMobile) {
      // 모바일에서는 메뉴가 서랍 안에 있습니다. 화면이 준비될 때까지 다시 시도합니다.
      await expect(async () => {
        await page.getByRole("button", { name: "메뉴 열기" }).click();
        await expect(page.getByRole("dialog")).toBeVisible({ timeout: 1000 });
      }).toPass();
      await page
        .getByRole("dialog")
        .getByRole("link", { name: "블로그" })
        .click();
    } else {
      await page
        .getByRole("navigation", { name: "주요 메뉴" })
        .getByRole("link", { name: "블로그" })
        .click();
    }

    await expect(page).toHaveURL("/blog");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("블로그");
    if (isMobile) {
      await expect(page.getByRole("dialog")).toBeHidden();
    }

    await page.getByRole("link", { name: /스타터 킷 시작하기/ }).click();
    await expect(page).toHaveURL("/blog/getting-started");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      "스타터 킷 시작하기",
    );
  });

  test("데스크톱 메뉴가 현재 페이지를 강조한다", async ({ page, isMobile }) => {
    test.skip(isMobile, "모바일에서는 데스크톱 메뉴가 숨겨집니다.");
    await page.goto("/blog");

    const nav = page.getByRole("navigation", { name: "주요 메뉴" });
    await expect(nav.getByRole("link", { name: "블로그" })).toHaveAttribute(
      "aria-current",
      "page",
    );
    await expect(nav.getByRole("link", { name: "홈" })).not.toHaveAttribute(
      "aria-current",
    );
  });
});

test.describe("404", () => {
  test("없는 주소는 404 상태와 안내 화면을 돌려준다", async ({ page }) => {
    const response = await page.goto("/no-such-page");

    expect(response?.status()).toBe(404);
    await expect(
      page.getByRole("heading", { name: "페이지를 찾을 수 없습니다" }),
    ).toBeVisible();
    await expect(page.getByRole("link", { name: "홈으로 이동" })).toBeVisible();
  });

  test("없는 블로그 글은 헤더를 유지한 채 안내 화면을 보여 준다", async ({
    page,
  }) => {
    // 스트리밍이 시작된 뒤라 상태 코드는 200입니다(CLAUDE.md 참고). 화면만 확인합니다.
    await page.goto("/blog/no-such-post");

    await expect(
      page.getByRole("heading", { name: "페이지를 찾을 수 없습니다" }),
    ).toBeVisible();
    await expect(page.getByRole("banner")).toBeVisible();
  });
});

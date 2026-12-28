import { expect, test } from "@playwright/test";

test.describe("앱 화면", () => {
  test("대시보드가 열린다", async ({ page }) => {
    await page.goto("/dashboard");

    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      "대시보드",
    );
    await expect(page.getByRole("table")).toBeVisible();
    await expect(page.getByText("새 알림이 없습니다")).toBeVisible();
  });

  test("사이드바 메뉴로 설정에 간다", async ({ page, isMobile }) => {
    await page.goto("/dashboard");

    if (isMobile) {
      // 모바일에서는 사이드바가 서랍으로 열립니다.
      await expect(async () => {
        await page.locator('[data-sidebar="trigger"]').click();
        await expect(page.getByRole("dialog")).toBeVisible({ timeout: 1000 });
      }).toPass();
      await page
        .getByRole("dialog")
        .getByRole("link", { name: "설정" })
        .click();
    } else {
      await page.getByRole("link", { name: "설정" }).click();
    }

    await expect(page).toHaveURL("/settings");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("설정");
    if (isMobile) {
      // 메뉴를 누른 뒤 서랍이 화면을 가리고 남아 있으면 안 됩니다.
      await expect(page.getByRole("dialog")).toBeHidden();
    }
  });

  test("데스크톱에서 사이드바를 접고 편다", async ({ page, isMobile }) => {
    test.skip(isMobile, "모바일에서는 접기 대신 서랍으로 동작합니다.");
    await page.goto("/dashboard");

    const sidebar = page.locator('[data-slot="sidebar"]');
    await expect(sidebar).toHaveAttribute("data-state", "expanded");

    await expect(async () => {
      await page.locator('[data-sidebar="trigger"]').click();
      await expect(sidebar).toHaveAttribute("data-state", "collapsed", {
        timeout: 1000,
      });
    }).toPass();

    await page.locator('[data-sidebar="trigger"]').click();
    await expect(sidebar).toHaveAttribute("data-state", "expanded");
  });

  test("확인 팝업에서 확인을 누르면 닫히고 알림이 뜬다", async ({ page }) => {
    await page.goto("/dashboard");

    await expect(async () => {
      await page.getByRole("button", { name: "확인 팝업 열어 보기" }).click();
      await expect(page.getByRole("alertdialog")).toBeVisible({
        timeout: 1000,
      });
    }).toPass();

    await page
      .getByRole("alertdialog")
      .getByRole("button", { name: "삭제" })
      .click();

    await expect(page.getByRole("alertdialog")).toBeHidden();
    await expect(page.getByText("삭제했습니다 (예제)")).toBeVisible();
  });
});

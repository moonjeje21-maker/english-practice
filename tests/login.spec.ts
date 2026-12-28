import { expect, test } from "@playwright/test";

test.describe("로그인 폼", () => {
  test("빈 값으로 제출하면 입력 오류를 보여 준다", async ({ page }) => {
    await page.goto("/login");

    // 화면이 준비되기 전에 누르면 검증이 동작하지 않으므로, 될 때까지 다시 시도합니다.
    await expect(async () => {
      await page.getByRole("button", { name: "로그인" }).click();
      await expect(
        page.getByText("이메일 형식이 올바르지 않습니다."),
      ).toBeVisible({ timeout: 1000 });
    }).toPass();

    await expect(
      page.getByText("비밀번호는 8자 이상이어야 합니다."),
    ).toBeVisible();
    await expect(page.getByLabel("이메일")).toHaveAttribute(
      "aria-invalid",
      "true",
    );
  });

  test("올바른 값은 서버까지 다녀와 결과를 알린다", async ({ page }) => {
    await page.goto("/login");

    await expect(async () => {
      await page.getByLabel("이메일").fill("test@example.com");
      await page.getByLabel("비밀번호").fill("example-test-value");
      await page.getByRole("button", { name: "로그인" }).click();
      // 인증이 연결되기 전까지는 서버가 이 문구를 돌려줍니다.
      await expect(
        page.getByText("인증 서비스가 아직 연결되지 않았습니다"),
      ).toBeVisible({ timeout: 3000 });
    }).toPass();

    await expect(page).toHaveURL("/login");
    await expect(
      page.getByText("이메일 형식이 올바르지 않습니다."),
    ).toBeHidden();
  });
});

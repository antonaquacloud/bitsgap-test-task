import { test as base } from "@playwright/test";

export const test = base.extend<{ adminAuth: void }>({
  adminAuth: [
    async ({ page }, use) => {
      const baseUrl = process.env.APP_URL as string;
      const email = process.env.USER_EMAIL as string;
      const password = process.env.USER_PASSWORD as string;

      await page.goto(baseUrl + "/sign-in");
      await page.waitForLoadState("networkidle");

      await page.locator("#email").fill(email);
      await page.locator("#password").fill(password);

      const signInButton = page.getByRole("button", { name: "Log in" });
      await signInButton.click();
      
      await page.waitForLoadState("networkidle");

      await use();
    },
    { scope: "test", auto: true },
  ],
});

import { Page, expect, Locator } from "@playwright/test";
import { BasePage } from "../pages/BasePage";

export class BotStartModal extends BasePage {
  readonly modalContainer: Locator;
  readonly closeButton: Locator;

  constructor(page: Page) {
    super(page);
    this.modalContainer = page.getByRole("dialog", { name: "Start new bot" });
    this.closeButton = this.modalContainer.locator(
      "[data-test-id='start-new-bot-modal-close']"
    );
  }

  async botStartModalIsVisible(): Promise<boolean> {
    return this.modalContainer.isVisible({ timeout: 5000 });
  }

  async closeBotStartModal(): Promise<void> {
    const TIMEOUT_WAIT = 10000;

    try {
      await this.modalContainer.waitFor({
        state: "visible",
        timeout: TIMEOUT_WAIT,
      });

      await this.closeButton.click({ force: true });

      await expect(this.modalContainer).toBeHidden({ timeout: 5000 });
    } catch {
      // Modal may not appear, ignore errors
    }
  }
}

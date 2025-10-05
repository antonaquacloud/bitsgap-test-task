import { Page, Locator } from "@playwright/test";
import { BasePage } from "../pages/BasePage";

export class HeaderComponent extends BasePage {
  readonly userIconButton: Locator;
  readonly demoModeIcon: Locator;
  readonly tradingTab: Locator;

  constructor(page: Page) {
    super(page);
    this.userIconButton = page.locator("[data-test-id='header-settings']");
    this.demoModeIcon = page.getByText("Demo mode");
    this.tradingTab = page.locator("[data-test-id='header-trading']");
  }

  async goToTradingPage(): Promise<void> {
    await this.tradingTab.click();
    await this.waitForPageLoad();
  }
}

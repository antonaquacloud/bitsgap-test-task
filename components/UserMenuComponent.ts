import { Page, Locator } from "@playwright/test";
import { HeaderComponent } from "./HeaderComponent";
import { BotStartModal } from "./BotStartModal";

export class UserMenuComponent {
  readonly page: Page;
  readonly toggleDemoModeButton: Locator;
  readonly stayOnDemoModeButton: Locator;

  readonly botStartModal: BotStartModal;
  readonly headerComponent: HeaderComponent;

  constructor(
    page: Page,
    headerComponent: HeaderComponent,
    botStartModal: BotStartModal
  ) {
    this.page = page;
    this.toggleDemoModeButton = page.locator(
      "//*[contains(text(), 'Demo')]/../label"
    );
    this.stayOnDemoModeButton = page.getByRole("button", {
      name: "Stay on Demo",
    });

    this.headerComponent = headerComponent;
    this.botStartModal = botStartModal;
  }

  async enableDemoMode(): Promise<void> {
    await this.botStartModal.closeBotStartModal();
    await this.headerComponent.userIconButton.click();
    await this.toggleDemoModeButton.click();
    await this.stayOnDemoModeButton.click();
    await this.botStartModal.closeBotStartModal();
    await this.headerComponent.demoModeIcon.waitFor({ state: "visible" });
  }
}

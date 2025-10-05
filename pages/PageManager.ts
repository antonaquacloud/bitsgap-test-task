import { Page } from "@playwright/test";
import { TradingPage } from "./TradingPage";
import { HeaderComponent } from "../components/HeaderComponent";
import { UserMenuComponent } from "../components/UserMenuComponent";
import { BotStartModal } from "../components/BotStartModal";
import { WebSocketHelper } from "../helpers/websocket-helper";

export class PageManager {
  readonly page: Page;

  readonly tradingPage: TradingPage;
  readonly botStartModal: BotStartModal;
  readonly headerComponent: HeaderComponent;
  readonly userMenuComponent: UserMenuComponent;
  readonly wsHelper: WebSocketHelper;

  constructor(page: Page) {
    this.page = page;

    this.headerComponent = new HeaderComponent(page);
    this.wsHelper = new WebSocketHelper(page);
    this.tradingPage = new TradingPage(page, this.wsHelper);
    this.botStartModal = new BotStartModal(page);
    this.userMenuComponent = new UserMenuComponent(
      page,
      this.headerComponent,
      this.botStartModal
    );
  }
}

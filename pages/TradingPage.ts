import { Page, expect, Locator } from "@playwright/test";
import { BasePage } from "./BasePage";
import {
  generateRandomPrice,
  PRICE_MIN,
  PRICE_MAX,
  getRandomInt,
} from "../helpers/trading-helpers";
import { WebSocketHelper } from "../helpers/websocket-helper";

export class TradingPage extends BasePage {
  readonly limitOrderButton: Locator;
  readonly sliderContainer: Locator;
  readonly priceInput: Locator;
  readonly amountField: Locator;
  readonly byBTCButton: Locator;

  readonly ordersTableRow: Locator;
  readonly ordersTablePrice: Locator;
  readonly ordersTableType: Locator;

  private readonly wsHelper: WebSocketHelper;
  private price: string | undefined;
  private formattedPrice: string | undefined;
  private amount: string | undefined;

  constructor(page: Page, wsHelper: WebSocketHelper) {
    super(page);
    this.wsHelper = wsHelper;

    this.limitOrderButton = page.getByRole("tab", { name: "Limit", exact: true });
    this.sliderContainer = page.locator("//*[contains(@style, 'left: 25')]/parent::*");
    this.priceInput = page.getByRole("textbox", { name: "Price" });
    this.amountField = page.getByRole("textbox", { name: "Amount" });
    this.byBTCButton = page.getByRole("button", { name: "Buy BTC" });

    this.ordersTableRow = page.locator("[data-test-id*='orders_table-row']");
    this.ordersTablePrice = page.locator("[data-test-id*='order_price']");
    this.ordersTableType = page.locator("[data-test-id*='order-type']");
  }

  async openLimitOrderTab(): Promise<void> {
    await this.limitOrderButton.click();
    await expect(this.limitOrderButton).toHaveAttribute("aria-selected", "true");
  }

  async setRandomLimitPrice(): Promise<void> {
    const randomPrice = generateRandomPrice(PRICE_MIN, PRICE_MAX);

    await this.priceInput.fill(randomPrice.price);
    await expect(this.priceInput).toHaveValue(randomPrice.price);

    this.price = randomPrice.price;
    this.formattedPrice = randomPrice.formattedPrice;
  }

  async setRandomVolumeAndGetAmount(
    minPercent: number = 10,
    maxPercent: number = 60
  ): Promise<void> {
    const randomPercent = getRandomInt(minPercent, maxPercent);

    await this.sliderContainer.waitFor({ state: "visible" });

    const box = await this.sliderContainer.boundingBox();

    if (!box) {
      throw new Error("Slider container is not visible or has no bounding box");
    }
    const targetX = box.x + (box.width * randomPercent) / 100;
    const centerY = box.y + box.height / 2;

    await this.page.mouse.move(box.x, centerY);
    await this.page.mouse.down();
    await this.page.mouse.move(targetX, centerY, { steps: 10 });
    await this.page.mouse.up();

    await this.page.waitForTimeout(500);

    const amountValue = await this.amountField.inputValue();

    this.amount = amountValue.trim();
  }

  async clickBuy(): Promise<void> {
    await this.byBTCButton.click();
  }

  async verifyWebSocketOrder(type: string = "limit"): Promise<void> {
    if (!this.amount || !this.price) {
      throw new Error("Order data not set");
    }
    await this.wsHelper.verifyOrderPlacePrice(this.amount, this.price, type);
  }

  async verifyOrderInOrdersTable(type: string = "Limit"): Promise<void> {
    const priceString = this.formattedPrice;
    const targetRowLocator = this.ordersTableRow
      .first()
      .filter({ hasText: priceString });

    await targetRowLocator.waitFor({ state: "visible", timeout: 15000 });

    const typeLocator = targetRowLocator.locator(this.ordersTableType);

    await expect(typeLocator).toHaveText(type);
  }
}

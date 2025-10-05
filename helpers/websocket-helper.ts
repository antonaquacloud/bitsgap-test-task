import { Page, WebSocketRoute } from "@playwright/test";

export interface WebSocketMessage {
  type?: string;
  value?: {
    key?: string;
    params?: {
      amount?: string;
      price?: string;
      type?: string;
      [key: string]: any;
    };
  };
  [key: string]: any;
}

export class WebSocketHelper {
  private readonly page: Page;
  private messages: WebSocketMessage[] = [];
  private serverRoute: WebSocketRoute | null = null;

  constructor(page: Page) {
    this.page = page;
  }

  async startWebSocketCapture(): Promise<void> {
    await this.page.routeWebSocket(
      /wss:\/\/dws.bitsgap.com\/\?./,
      (ws: WebSocketRoute) => {
        this.serverRoute = ws.connectToServer();

        const processAndSaveMessage = (message: string | Buffer) => {
          try {
            const messageStr =
              typeof message === "string" ? message : message.toString("utf-8");
            let parsedMessage: WebSocketMessage | null = null;
            try {
              parsedMessage = JSON.parse(messageStr);
            } catch {
              return;
            }
            if (parsedMessage?.value?.key === "demo@order_place") {
              this.messages.push(parsedMessage);
            }
          } catch (error) {
            console.log(error);
          }
        };

        ws.onMessage((message: string | Buffer) => {
          processAndSaveMessage(message);
          if (this.serverRoute) {
            this.serverRoute.send(message);
          }
        });

        this.serverRoute.onMessage((message: string | Buffer) => {
          ws.send(message);
        });

        ws.onClose((code?: number, reason?: string) => {
          if (this.serverRoute) {
            this.serverRoute.close({ code, reason });
          }
        });

        this.serverRoute.onClose((code?: number, reason?: string) => {
          ws.close({ code, reason });
        });
      }
    );
  }

  async waitForOrderPlaceMessage(
    expectedAmount: string,
    expectedPrice: string,
    expectedType: string,
    timeout: number = 10000
  ): Promise<WebSocketMessage> {
    const startTime = Date.now();
    while (Date.now() - startTime < timeout) {
      const orderPlaceMessage = this.messages.find((msg) => {
        if (
          msg.value?.key === "demo@order_place" &&
          msg.value?.params?.price &&
          msg.value?.params?.amount &&
          msg.value?.params?.type
        ) {
          const actualPrice = msg.value.params.price;
          const actualAmount = msg.value.params.amount;
          const actualType = msg.value.params.type;

          const priceMatches = actualPrice === expectedPrice;
          const amountMatches = actualAmount === expectedAmount;
          const typeMatches = actualType === expectedType;

          return priceMatches && amountMatches && typeMatches;
        }
        return false;
      });

      if (orderPlaceMessage) {
        return orderPlaceMessage;
      }

      await this.page.waitForTimeout(100);
    }

    throw new Error(
      `Order Place message with price ${expectedPrice}, amount ${expectedAmount}, type ${expectedType} not found within ${timeout}ms`
    );
  }

  clearMessages(): void {
    this.messages = [];
  }

  async stopWebSocketCapture(): Promise<void> {
    this.serverRoute = null;

    await this.page.unrouteAll({ behavior: "ignoreErrors" });
  }

  async verifyOrderPlacePrice(
    expectedAmount: string,
    expectedPrice: string,
    expectedType: string
  ): Promise<boolean> {
    await this.waitForOrderPlaceMessage(
      expectedAmount,
      expectedPrice,
      expectedType,
      10000
    );

    return true;
  }
}

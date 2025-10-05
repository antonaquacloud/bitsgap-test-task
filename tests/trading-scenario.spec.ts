import { test } from '../fixtures/auth';
import { PageManager } from '../pages/PageManager';

  test('Checking order creation and verification using WebSocket', async ({ page }) => {
    const pageManager = new PageManager(page);
    
    await pageManager.wsHelper.startWebSocketCapture();
    await pageManager.userMenuComponent.enableDemoMode();
    await pageManager.headerComponent.goToTradingPage();
    await pageManager.tradingPage.limitOrderButton.click();
    await pageManager.tradingPage.setRandomLimitPrice();
    await pageManager.tradingPage.setRandomVolumeAndGetAmount();
    await pageManager.tradingPage.clickBuy();
    await pageManager.tradingPage.verifyWebSocketOrder();
    await pageManager.tradingPage.verifyOrderInOrdersTable();
    await pageManager.wsHelper.stopWebSocketCapture();
  });
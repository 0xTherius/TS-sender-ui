import basicSetup from "../wallet-setup/basic.setup"
import { testWithSynpress } from "@synthetixio/synpress"
import { MetaMask, metaMaskFixtures } from "@synthetixio/synpress/playwright"

const test = testWithSynpress(metaMaskFixtures(basicSetup));

const { expect } = test;

test("has title", async ({ page }) => {
    await page.goto('/')
    await expect(page).toHaveTitle("TSender");
});

test("should show the airdopform when connected, otherwise, not", async ({ context, metamask }) => {
    // работаем в новой вкладке dapp, а не во вкладке MetaMask
    const dapp = await context.newPage();
    await dapp.goto('/');
    await expect(dapp.getByText('Please connect')).toBeVisible();

    await dapp.getByTestId('rk-connect-button').click();
    await expect(dapp.getByTestId('rk-wallet-option-io.metamask')).toBeVisible({ timeout: 30000 });
    await dapp.getByTestId('rk-wallet-option-io.metamask').click();

    await metamask.connectToDapp();
})
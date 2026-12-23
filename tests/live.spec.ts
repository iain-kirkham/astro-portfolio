import { expect, test } from "@playwright/test";

// Checks the deployed site after a deploy (see also visitorcount.spec.ts).
// Keep the @live set small: Cloudflare challenged the CI runner as a bot when
// the whole suite ran against production.
test("the deployed home page loads", { tag: "@live" }, async ({ page }) => {
	const response = await page.goto("https://iainkirkham.dev/");

	expect(response?.status()).toBe(200);
	await expect(page.locator("h1")).toContainText("Iain Kirkham");
});

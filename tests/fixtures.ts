import { test as base } from "@playwright/test";

/** Blocks the visitor counter API, so these tests never inflate the count. */
export const test = base.extend({
	page: async ({ page }, use) => {
		await page.route("**/*.execute-api.eu-west-2.amazonaws.com/**", (route) =>
			route.fulfill({ json: { visitors: "42" } }),
		);
		await use(page);
	},
});

export { expect } from "@playwright/test";

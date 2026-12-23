import { expect, test } from "@playwright/test";

// Deliberately not using ./fixtures: this one calls the real API, and adds two
// to the visitor count per run. The @live tag keeps it out of pull request CI.
const API_URL = "https://nfx6fa3mni.execute-api.eu-west-2.amazonaws.com/";

test("shows a visitor count that goes up", { tag: "@live" }, async ({
	page,
	request,
}) => {
	const earlier = await request.post(API_URL);
	expect(earlier.ok()).toBeTruthy();
	const before = Number((await earlier.json()).visitors);

	const apiResponse = page.waitForResponse(
		(r) => r.url() === API_URL && r.request().method() === "POST",
	);
	await page.goto("https://iainkirkham.dev/blog/");

	const response = await apiResponse;
	expect(response.ok()).toBeTruthy();
	const visitors = Number((await response.json()).visitors);

	// "Higher", not "one higher": real visitors can arrive in between.
	expect(visitors).toBeGreaterThan(before);
	await expect(page.locator("span[aria-live='polite']")).toHaveText(
		String(visitors),
	);
});

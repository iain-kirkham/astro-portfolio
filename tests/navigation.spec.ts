import { expect, test } from "./fixtures";

test("the header marks the current section", async ({ page }) => {
	await page.goto("/");
	const nav = page.getByRole("navigation", { name: "Main" });

	await nav.getByRole("link", { name: "Projects" }).click();

	await expect(page).toHaveURL(/\/projects\/?$/);
	await expect(nav.getByRole("link", { name: "Projects" })).toHaveAttribute(
		"aria-current",
		"page",
	);
});

test("a blog tag leads to its listing", async ({ page }) => {
	await page.goto("/tags/");
	const tag = page.getByRole("main").getByRole("link").first();
	const name = await tag.innerText();

	await tag.click();

	await expect(page.locator("h1")).toHaveText(name);
	await expect(page.getByRole("main").getByRole("listitem")).not.toHaveCount(0);
});

test.describe("mobile menu", () => {
	test.use({ viewport: { width: 390, height: 844 } });

	test("opens, closes with Escape and navigates", async ({ page }) => {
		await page.goto("/");
		const menu = page.getByRole("dialog", { name: "Site menu" });
		const open = page.getByRole("button", { name: "Open menu" });
		await expect(menu).toBeHidden();

		await open.click();
		await expect(menu).toBeVisible();

		await page.keyboard.press("Escape");
		await expect(menu).toBeHidden();
		await expect(open).toBeFocused();

		await open.click();
		await menu.getByRole("link", { name: "About" }).click();
		await expect(page).toHaveURL(/\/about\/?$/);
	});
});

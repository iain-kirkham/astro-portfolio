import { expect, test } from "./fixtures";

test.use({ colorScheme: "light" });

test("follows the system colour scheme, including live changes", async ({
	page,
}) => {
	await page.goto("/");
	const html = page.locator("html");
	await expect(html).not.toHaveClass(/dark/);

	await page.emulateMedia({ colorScheme: "dark" });
	await expect(html).toHaveClass(/dark/);
});

test("a manual choice persists and overrides the system", async ({ page }) => {
	await page.goto("/");
	const html = page.locator("html");

	await page.getByRole("button", { name: "Toggle colour theme" }).click();
	await expect(html).toHaveClass(/dark/);

	await page.reload();
	await expect(html).toHaveClass(/dark/);

	await page.emulateMedia({ colorScheme: "dark" });
	await page.emulateMedia({ colorScheme: "light" });
	await expect(html).toHaveClass(/dark/);
});

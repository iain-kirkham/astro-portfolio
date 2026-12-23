import { expect, test } from "./fixtures";

// Checks what each main page shows, without pinning it to particular posts or
// projects, so publishing new content doesn't break the tests.

test("home introduces me and lists projects and posts", async ({ page }) => {
	await page.goto("/");
	const main = page.getByRole("main");

	await expect(main.locator("h1")).toContainText("Iain Kirkham");
	await expect(
		main.getByRole("link", { name: "Get in touch" }),
	).toHaveAttribute("href", /^mailto:/);
	await expect(
		main.locator('a[href^="/projects/"][aria-label]'),
	).not.toHaveCount(0);
	await expect(main.locator('a[href^="/blog/"][aria-label]')).not.toHaveCount(
		0,
	);
});

test("about shows its sections", async ({ page }) => {
	await page.goto("/about/");
	const main = page.getByRole("main");

	for (const name of ["Technical journey", "Current focus"]) {
		await expect(main.getByRole("heading", { name })).toBeVisible();
	}
});

test("blog lists posts and shows the visitor count", async ({ page }) => {
	await page.goto("/blog/");
	const main = page.getByRole("main");

	// 42 is the stubbed API response from the fixtures.
	await expect(main.locator("[aria-live='polite']")).toHaveText("42");

	const post = main.locator('a[href^="/blog/"][aria-label]').first();
	const title = (await post.getAttribute("aria-label")) ?? "";
	await post.click();

	await expect(page.locator("h1")).toHaveText(title);
	await expect(page.locator("article .prose")).not.toBeEmpty();
});

test("projects lists projects that open", async ({ page }) => {
	await page.goto("/projects/");

	const project = page
		.getByRole("main")
		.locator('a[href^="/projects/"][aria-label]')
		.first();
	const title = (await project.getAttribute("aria-label")) ?? "";
	await project.click();

	await expect(page.locator("h1")).toHaveText(title);
	await expect(page.locator("article .prose")).not.toBeEmpty();
});

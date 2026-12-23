import { expect, test } from "./fixtures";

const PAGES = ["/", "/about/", "/blog/", "/projects/", "/tags/"];

for (const path of PAGES) {
	test(`${path} renders with its metadata`, async ({ page }) => {
		const response = await page.goto(path);

		expect(response?.status()).toBe(200);
		await expect(page.locator("h1")).toHaveCount(1);
		await expect(page).toHaveTitle(/ \| iainkirkham\.dev$/);
		await expect(page.locator('meta[name="description"]')).toHaveAttribute(
			"content",
			/\S/,
		);
		await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
			"href",
			`https://iainkirkham.dev${path}`,
		);
	});
}

test("unknown URLs return the 404 page", async ({ page }) => {
	const response = await page.goto("/no-such-page/");

	expect(response?.status()).toBe(404);
	await expect(page.locator("h1")).toHaveText("Page not found");
});

test("internal links and images all resolve", async ({
	page,
	request,
	baseURL,
}) => {
	// A burst of requests like this gets rate limited (429) by the live site.
	test.skip(!baseURL?.includes("127.0.0.1"), "crawls local builds only");
	test.setTimeout(120_000);
	const queue = [...PAGES];
	const seen = new Set(queue);
	const images = new Set<string>();
	const broken: string[] = [];

	// Crawl every page reachable from the main ones.
	for (const path of queue) {
		const response = await page.goto(path);
		if (!response?.ok()) {
			broken.push(path);
			continue;
		}

		for (const src of await page
			.locator("img")
			.evaluateAll((els) => els.map((el) => el.getAttribute("src")))) {
			if (src?.startsWith("/")) images.add(src);
		}

		for (const href of await page
			.locator('a[href^="/"]')
			.evaluateAll((els) => els.map((el) => el.getAttribute("href") ?? ""))) {
			const target = href.split("#")[0];
			if (!seen.has(target)) {
				seen.add(target);
				queue.push(target);
			}
		}
	}

	for (const src of images) {
		const response = await request.get(src);
		if (!response.headers()["content-type"]?.startsWith("image/")) {
			broken.push(src);
		}
	}

	expect(images.size).toBeGreaterThan(0);
	expect(broken).toEqual([]);
});

test("the RSS feed and sitemap are served", async ({ request }) => {
	const rss = await request.get("/rss.xml");
	expect(rss.status()).toBe(200);
	expect(await rss.text()).toContain("<item>");

	const sitemap = await request.get("/sitemap.xml");
	expect(sitemap.status()).toBe(200);
	expect(await sitemap.text()).toContain("<sitemapindex");
});

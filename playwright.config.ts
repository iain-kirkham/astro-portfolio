import { defineConfig, devices } from "@playwright/test";

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });

// Tests run against the live site unless BASE_URL says otherwise, e.g.
// BASE_URL=http://127.0.0.1:4321 (a local build is then previewed for you).
const baseURL = process.env.BASE_URL ?? "https://iainkirkham.dev";
const isLocal = new URL(baseURL).hostname === "127.0.0.1";

/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({
	testDir: "./tests",
	// The first page loads from a freshly built local preview can stall for
	// around 20s (seen on Windows), so local runs get longer to respond.
	timeout: isLocal ? 60_000 : 30_000,
	expect: { timeout: isLocal ? 30_000 : 5_000 },
	/* Run tests in files in parallel */
	fullyParallel: false,
	workers: 1,
	/* Fail the build on CI if you accidentally left test.only in the source code. */
	forbidOnly: !!process.env.CI,
	/* Retry on CI only */
	retries: process.env.CI ? 2 : 0,
	/* Opt out of parallel tests on CI. */
	/* workers: process.env.CI ? 1 : undefined, */
	/* Reporter to use. See https://playwright.dev/docs/test-reporters */
	reporter: "html",
	/* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
	use: {
		/* Base URL to use in actions like `await page.goto('/')`. */
		baseURL,

		/* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
		trace: "on-first-retry",
	},

	/* Smoke tests against the live site: one browser is enough. */
	projects: [
		{
			name: "chromium",
			use: { ...devices["Desktop Chrome"] },
		},
	],

	webServer: isLocal
		? {
				// CI has already built by the time the tests run.
				command: `${process.env.CI ? "" : "pnpm build && "}pnpm preview --host 127.0.0.1`,
				url: baseURL,
				reuseExistingServer: !process.env.CI,
				timeout: 180_000,
			}
		: undefined,
});

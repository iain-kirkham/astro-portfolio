import cloudflare from "@astrojs/cloudflare";
import { satteri } from "@astrojs/markdown-satteri";
import mdx from "@astrojs/mdx";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";
import expressiveCode from "astro-expressive-code";
import mermaid from "astro-mermaid";
import { FontaineTransform } from "fontaine";
import { externalLinksPlugin } from "./src/plugins/satteri-external-links.mjs";
import { headingIdsPlugin } from "./src/plugins/satteri-heading-ids.mjs";
import { satteriReadingTime } from "./src/plugins/satteri-reading-time.mjs";

const SITE = "https://iainkirkham.dev";

const satteriConfig = satteri({
	hastPlugins: [
		headingIdsPlugin,
		externalLinksPlugin({ siteHostname: new URL(SITE).hostname }),
	],
	mdastPlugins: [satteriReadingTime],
});

export default defineConfig({
	vite: {
		plugins: [
			tailwindcss(),
			FontaineTransform.vite({
				fallbacks: ["Arial"],
				resolvePath: (id) => new URL(`./public${id}`, import.meta.url),
			}),
		],
		resolve: {
			alias: {
				"@components/*": "src/components/*",
				"@layouts/*": "src/layouts/*",
				"@styles/*": "src/styles/*",
			},
		},
	},

	site: SITE,
	base: "/",

	redirects: {
		// Old Next.js route; contact links now live in the header and footer.
		"/contact": "/about",
		// @astrojs/sitemap writes sitemap-index.xml; crawlers still try sitemap.xml.
		"/sitemap.xml": "/sitemap-index.xml",
	},

	integrations: [
		// Renders ```mermaid fences client-side. autoTheme follows the
		// data-theme attribute that the theme scripts mirror onto <html>.
		mermaid({
			enableLog: false,
			mermaidConfig: {
				// Mermaid 12 changed the default layout and look; keep the previous ones.
				layout: "dagre",
				look: "classic",
			},
		}),
		// Options live in ec.config.mjs; passing them here would override it.
		expressiveCode(),

		mdx(),
		react(),
		sitemap(),
	],

	markdown: {
		processor: satteriConfig,
	},
	adapter: cloudflare(),
	output: "server",
});

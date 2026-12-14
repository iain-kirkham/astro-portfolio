import { bindings, defineConfig } from "cf/config";

export default defineConfig({
	worker: {
		name: "iain-kirkham-astro",
		compatibilityDate: "2026-07-19",
		compatibilityFlags: ["global_fetch_strictly_public"],
		entrypoint: "@astrojs/cloudflare/entrypoints/server",
		observability: {
			enabled: true,
		},
		env: {
			ASSETS: bindings.assets(),
		},
	},
});

/* ------------------------------------------------------------------
   Chips

   Each tag gets a hue that evokes it (Rust's orange, Java's red,
   TypeScript's blue, Astro's sunset), drawn from Catppuccin's accent
   set so the whole row still reads as one palette. The tint, border and
   label are derived from the hue by `.chip` in global.css; this module
   only decides which hue.
   ------------------------------------------------------------------ */

const CHIP_BASE =
	"chip inline-block font-mono text-xs px-2 py-0.5 rounded-sm border transition-colors";

type Hue =
	| "rosewater"
	| "flamingo"
	| "pink"
	| "mauve"
	| "red"
	| "maroon"
	| "peach"
	| "yellow"
	| "green"
	| "teal"
	| "sky"
	| "sapphire"
	| "blue"
	| "lavender"
	| "neutral";

/* Spelled out in full so Tailwind's scanner sees each arbitrary property. */
const HUE_CLASS: Record<Hue, string> = {
	rosewater: "[--chip:var(--c-rosewater)]",
	flamingo: "[--chip:var(--c-flamingo)]",
	pink: "[--chip:var(--c-pink)]",
	mauve: "[--chip:var(--c-mauve)]",
	red: "[--chip:var(--c-red)]",
	maroon: "[--chip:var(--c-maroon)]",
	peach: "[--chip:var(--c-peach)]",
	yellow: "[--chip:var(--c-yellow)]",
	green: "[--chip:var(--c-green)]",
	teal: "[--chip:var(--c-teal)]",
	sky: "[--chip:var(--c-sky)]",
	sapphire: "[--chip:var(--c-sapphire)]",
	blue: "[--chip:var(--c-blue)]",
	lavender: "[--chip:var(--c-lavender)]",
	neutral: "[--chip:var(--c-muted)]",
};

/* Second stop for two-tone chips, fading left to right. */
const SECOND_HUE_CLASS: Record<Hue, string> = {
	rosewater: "[--chip-2:var(--c-rosewater)]",
	flamingo: "[--chip-2:var(--c-flamingo)]",
	pink: "[--chip-2:var(--c-pink)]",
	mauve: "[--chip-2:var(--c-mauve)]",
	red: "[--chip-2:var(--c-red)]",
	maroon: "[--chip-2:var(--c-maroon)]",
	peach: "[--chip-2:var(--c-peach)]",
	yellow: "[--chip-2:var(--c-yellow)]",
	green: "[--chip-2:var(--c-green)]",
	teal: "[--chip-2:var(--c-teal)]",
	sky: "[--chip-2:var(--c-sky)]",
	sapphire: "[--chip-2:var(--c-sapphire)]",
	blue: "[--chip-2:var(--c-blue)]",
	lavender: "[--chip-2:var(--c-lavender)]",
	neutral: "[--chip-2:var(--c-muted)]",
};

/** A hue, or a [from, to] pair for a two-tone chip. */
type Swatch = Hue | readonly [Hue, Hue];

const TAG_SWATCHES: Record<string, Swatch> = {
	// Languages: the colour people already associate with them.
	rust: "peach",
	java: "red",
	javascript: "yellow",
	typescript: "blue",
	python: ["blue", "yellow"],
	go: "sky",
	c: "lavender",
	"c++": "sapphire",
	assembly: "rosewater",

	// Frameworks, libraries and platforms.
	// Pink-led so it never reads as Rust; fades into Astro's orange.
	astro: ["pink", "peach"],
	react: "sky",
	nextjs: "neutral",
	"next.js": "neutral",
	spring: "green",
	"spring boot": "green",
	tailwind: "teal",
	docker: "blue",
	aws: "yellow",
	cloud: "sky",
	terraform: "mauve",
	postgresql: "sapphire",

	// Process and practice.
	tutorial: "green",
	guide: "green",
	testing: "teal",
	security: "yellow",
	performance: "maroon",
	optimization: "maroon",
	improvement: "lavender",
	deployment: "mauve",
	devops: "mauve",
	"learning in public": "mauve",
	"systems programming": "maroon",
	// Game Boy Color purple.
	emulation: "lavender",
};

/** Tags without an entry above. */
const DEFAULT_SWATCH: Swatch = "sapphire";

const chip = (swatch: Swatch): string => {
	if (typeof swatch === "string") return `${CHIP_BASE} ${HUE_CLASS[swatch]}`;
	const [from, to] = swatch;
	return `${CHIP_BASE} ${HUE_CLASS[from]} ${SECOND_HUE_CLASS[to]}`;
};

export const getTagStyles = (tag: string): string =>
	chip(TAG_SWATCHES[tag.toLowerCase().trim()] ?? DEFAULT_SWATCH);

export const getStatusStyles = (status: string): string => {
	switch (status?.toLowerCase()) {
		case "completed":
			return chip("green");
		case "in progress":
			return chip("blue");
		case "on hold":
			return chip("yellow");
		default:
			return chip("neutral");
	}
};

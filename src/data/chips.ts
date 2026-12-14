/* ------------------------------------------------------------------
   Chips

   One base style, a handful of hue variants. Tags are grouped by what
   they are (language / framework / topic) rather than each getting a
   bespoke colour, which is what let the old palette drift.
   ------------------------------------------------------------------ */

/* Background and border stay neutral for every variant — only the label
   colour carries the hue — so a row of tags reads as quiet metadata, not a
   strip of coloured pills. */
const CHIP_BASE =
	"inline-block font-mono text-xs px-2 py-0.5 rounded-sm border border-border bg-surface-2 transition-colors";

/* Hues are Catppuccin's own (Latte/Mocha), sourced from the --c-* vars in
   global.css, so a chip is always drawn from the same palette as the rest
   of the theme rather than a separate Tailwind color scale. */
const CHIP_VARIANTS = {
	sapphire: "text-[var(--c-sapphire)]",
	mauve: "text-[var(--c-mauve)]",
	green: "text-[var(--c-green)]",
	peach: "text-[var(--c-peach)]",
	neutral: "text-muted",
} as const;

type ChipVariant = keyof typeof CHIP_VARIANTS;

/** Languages and runtimes. */
const LANGUAGE_TAGS = new Set([
	"rust",
	"java",
	"javascript",
	"typescript",
	"python",
	"go",
	"c",
	"c++",
]);

/** Frameworks, libraries and platforms. */
const FRAMEWORK_TAGS = new Set([
	"react",
	"astro",
	"nextjs",
	"next.js",
	"spring",
	"spring boot",
	"tailwind",
	"docker",
	"aws",
	"cloud",
	"terraform",
	"postgresql",
]);

/** Process and practice. */
const TOPIC_TAGS = new Set([
	"tutorial",
	"guide",
	"testing",
	"security",
	"performance",
	"optimization",
	"improvement",
	"deployment",
	"devops",
	"learning in public",
]);

const chip = (variant: ChipVariant): string =>
	`${CHIP_BASE} ${CHIP_VARIANTS[variant]}`;

export const getTagStyles = (tag: string): string => {
	const normalized = tag.toLowerCase().trim();

	if (LANGUAGE_TAGS.has(normalized)) return chip("peach");
	if (FRAMEWORK_TAGS.has(normalized)) return chip("sapphire");
	if (TOPIC_TAGS.has(normalized)) return chip("mauve");

	return chip("neutral");
};

export const getStatusStyles = (status: string): string => {
	switch (status?.toLowerCase()) {
		case "completed":
			return chip("green");
		case "in progress":
			return chip("sapphire");
		case "on hold":
			return chip("peach");
		default:
			return chip("neutral");
	}
};

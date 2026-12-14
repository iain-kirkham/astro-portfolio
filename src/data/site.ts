export const socials = {
	GitHub: "https://github.com/iain-kirkham",
	Bluesky: "https://bsky.app/profile/iainkirkham.dev",
	LinkedIn: "https://www.linkedin.com/in/iain-kirkham/",
	Email: "mailto:iain.kirkham@outlook.com",
};

/** Appended to every page's <title>, and the default meta description. */
export const SITE = {
	title: " | iainkirkham.dev",
	description:
		"Software engineer writing about AWS, Spring Boot, Rust, and cloud adventures.",
};

/** Primary navigation, in display order. */
export const navLinks: { href: string; text: string }[] = [
	{ href: "/", text: "Home" },
	{ href: "/about/", text: "About" },
	{ href: "/blog/", text: "Blog" },
	{ href: "/projects/", text: "Projects" },
];

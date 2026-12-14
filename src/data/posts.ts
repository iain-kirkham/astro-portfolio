import { type CollectionEntry, getCollection } from "astro:content";

/**
 * The one place that knows how blog posts are ordered, addressed, and grouped
 * by tag. Pages, the RSS feed and post navigation all read through here, so a
 * change to the URL scheme or sort order is made once.
 */

export type Post = CollectionEntry<"blog"> & {
	/** Canonical path, with trailing slash. */
	url: string;
};

export interface Tag {
	name: string;
	url: string;
	/** Newest first. */
	posts: Post[];
}

const postUrl = (id: string) => `/blog/${id}/`;

/** Canonical path for a tag's listing page. Tag names may contain spaces. */
export const tagUrl = (name: string) => `/tags/${encodeURIComponent(name)}/`;

/** All posts, newest first. */
export async function getPosts(): Promise<Post[]> {
	const entries = await getCollection("blog");
	return entries
		.toSorted((a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime())
		.map((entry) => ({ ...entry, url: postUrl(entry.id) }));
}

/** Every tag in use, alphabetical, each with its posts newest first. */
export async function getTags(): Promise<Tag[]> {
	const posts = await getPosts();
	const byName = new Map<string, Post[]>();

	for (const post of posts) {
		for (const name of post.data.tags) {
			const tagged = byName.get(name);
			if (tagged) tagged.push(post);
			else byName.set(name, [post]);
		}
	}

	return [...byName.keys()].sort().map((name) => ({
		name,
		url: tagUrl(name),
		posts: byName.get(name) ?? [],
	}));
}

/**
 * The older (`prev`) and newer (`next`) neighbours of a post in the
 * newest-first ordering. Either is undefined at the ends of the list, both are
 * undefined for an unknown id.
 */
export async function getAdjacentPosts(
	id: string,
): Promise<{ prev?: Post; next?: Post }> {
	const posts = await getPosts();
	const index = posts.findIndex((post) => post.id === id);
	if (index === -1) return {};

	return { prev: posts[index + 1], next: posts[index - 1] };
}

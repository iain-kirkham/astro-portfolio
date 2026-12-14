import { type CollectionEntry, getCollection } from "astro:content";

export type Project = CollectionEntry<"projects"> & {
	/** Canonical path, with trailing slash. */
	url: string;
};

export type ProjectStatus = NonNullable<Project["data"]["status"]>;

/**
 * All projects for listing: dated projects newest first, then undated ones
 * alphabetically by title.
 */
export async function getProjects(): Promise<Project[]> {
	const projects = await getCollection("projects");
	return projects
		.toSorted((a, b) => {
			const aDate = a.data.publishDate;
			const bDate = b.data.publishDate;
			if (aDate && bDate) return bDate.getTime() - aDate.getTime();
			if (aDate) return -1;
			if (bDate) return 1;
			return a.data.title.localeCompare(b.data.title);
		})
		.map((entry) => ({ ...entry, url: `/projects/${entry.id}/` }));
}

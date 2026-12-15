import rss from "@astrojs/rss";
import { getPosts } from "src/data/posts";

export async function GET(context) {
	const posts = await getPosts();
	return rss({
		title: "Iain Kirkham | Blog",
		description: "My developer journey",
		site: context.site,
		items: posts.map((post) => ({
			title: post.data.title,
			pubDate: post.data.pubDate,
			description: post.data.description,
			link: post.url,
		})),
		customData: "<language>en-gb</language>",
	});
}

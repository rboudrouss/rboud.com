import type { APIRoute, GetStaticPaths } from "astro";
import {
	FEED_TAGS,
	SITE_TITLE,
	buildFeed,
	getPublishedPosts,
	tagSlug,
} from "../../../../lib/feed";

export const getStaticPaths = (async () => {
	const posts = await getPublishedPosts();
	const names = new Map<string, string>(Object.entries(FEED_TAGS));
	for (const post of posts) {
		for (const tag of post.data.tags) {
			if (!names.has(tagSlug(tag))) names.set(tagSlug(tag), tag);
		}
	}
	return [...names].map(([tag, name]) => ({
		params: { tag },
		props: {
			name,
			posts: posts.filter((post) => post.data.tags.some((t) => tagSlug(t) === tag)),
		},
	}));
}) satisfies GetStaticPaths;

export const GET: APIRoute = ({ site, params, props }) =>
	buildFeed(site!, props.posts, {
		title: `${SITE_TITLE} · ${props.name}`,
		description: `Posts tagged “${props.name}” on ${SITE_TITLE}'s blog.`,
		self: `blog/tags/${params.tag}/rss.xml`,
	});

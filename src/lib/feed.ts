import rss from "@astrojs/rss";
import { getCollection, type CollectionEntry } from "astro:content";

export const SITE_TITLE = "Réda Boudrouss";
export const SITE_DESCRIPTION =
	"Notes on static analysis, WebAssembly, and whatever else I'm tinkering with.";

/**
 * Tags that always get a feed, even before any post carries them, so the
 * URLs registered with the OCaml and Rocq planets never 404.
 */
export const FEED_TAGS: Record<string, string> = { ocaml: "OCaml", rocq: "Rocq" };

/** "OCaml" -> "ocaml", "Static analysis" -> "static-analysis". */
export function tagSlug(tag: string): string {
	return tag
		.toLowerCase()
		.normalize("NFKD")
		.replace(/[̀-ͯ]/g, "")
		.replace(/[^a-z0-9]+/g, "-")
		.replace(/^-+|-+$/g, "");
}

export async function getPublishedPosts(): Promise<CollectionEntry<"blog">[]> {
	const posts = await getCollection("blog", ({ data }) => !data.draft);
	return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export function buildFeed(
	site: URL,
	posts: CollectionEntry<"blog">[],
	{ title = SITE_TITLE, description = SITE_DESCRIPTION, self = "rss.xml" } = {},
) {
	return rss({
		title,
		description,
		site,
		xmlns: { atom: "http://www.w3.org/2005/Atom" },
		customData: [
			"<language>en</language>",
			`<atom:link href="${new URL(self, site)}" rel="self" type="application/rss+xml"/>`,
		].join(""),
		items: posts.map((post) => ({
			title: post.data.title,
			description: post.data.description,
			pubDate: post.data.pubDate,
			link: `/blog/${post.id}/`,
			categories: post.data.tags,
		})),
	});
}

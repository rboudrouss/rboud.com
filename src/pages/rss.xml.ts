import type { APIRoute } from "astro";
import { buildFeed, getPublishedPosts } from "../lib/feed";

export const GET: APIRoute = async ({ site }) =>
	buildFeed(site!, await getPublishedPosts());

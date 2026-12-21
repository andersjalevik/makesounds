import { getCollection } from 'astro:content';

/** All posts, including drafts. Use only where drafts should still be reachable (e.g. building post pages). */
export const getAllPosts = () => getCollection('posts');

/** Posts that are not drafts — use for every list, tag count, etc. */
export const getPublishedPosts = () => getCollection('posts', ({ data }) => !data.draft);

/* Local photos, found by file name. Where they come from: CREDITS.md. */

const byName = (files: Record<string, string>) =>
  Object.fromEntries(Object.entries(files).map(([path, url]) => [path.slice(path.lastIndexOf('/') + 1, -'.webp'.length), url]));

const people = byName(import.meta.glob<string>('@/assets/people/*.webp', { eager: true, query: '?url', import: 'default' }));
const clans = byName(import.meta.glob<string>('@/assets/clans/*.webp', { eager: true, query: '?url', import: 'default' }));
const gallery = byName(import.meta.glob<string>('@/assets/gallery/*.webp', { eager: true, query: '?url', import: 'default' }));
const posts = byName(import.meta.glob<string>('@/assets/posts/*.webp', { eager: true, query: '?url', import: 'default' }));

function find(files: Record<string, string>, name: string): string {
  const url = files[name];
  if (!url) throw new Error(`No picture called ${name}`);
  return url;
}

export const personPicture = (handle: string) => find(people, handle);
export const clanPicture = (slug: string) => find(clans, slug);
export const galleryPicture = (name: string) => find(gallery, name);
export const postPicture = (handle: string) => find(posts, handle);

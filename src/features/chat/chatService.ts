import { samplePosts } from '@/demo';
import { demoState, wait } from '@/lib/simulate';
import { readStored, writeStored } from '@/lib/storage';
import type { Post, Reaction, Reactions } from './types';

/* The only module that knows where posts come from, as in tribeService. */

const postsKey = (tribeId: string) => `chat-posts:${tribeId}`;
const reactionsKey = (tribeId: string) => `chat-reactions:${tribeId}`;
const noReactions: Reactions = { liked: [], reposted: [], saved: [] };

const isPosts = (value: unknown): value is Post[] =>
  Array.isArray(value) && value.every((post) => typeof post?.id === 'string' && typeof post.text === 'string');
const isReactions = (value: unknown): value is Reactions =>
  typeof value === 'object' && value !== null && Object.keys(noReactions).every((key) => Array.isArray((value as Reactions)[key as Reaction]));

export async function fetchChat(tribeId: string): Promise<{ posts: Post[]; reactions: Reactions }> {
  const state = demoState();
  if (state === 'loading') return new Promise(() => {});
  await wait(350);
  if (state === 'error') throw new Error('Simulated failure');
  const own = readStored(postsKey(tribeId), [], isPosts);
  return {
    posts: state === 'empty' ? own : [...own, ...samplePosts(tribeId)],
    reactions: readStored(reactionsKey(tribeId), noReactions, isReactions),
  };
}

export async function publishPost(tribeId: string, text: string, image?: string): Promise<Post> {
  await wait(350);
  if (demoState() === 'save-error') throw new Error('Simulated failure');
  const post: Post = {
    id: crypto.randomUUID(),
    author: 'You',
    handle: '',
    text,
    image,
    postedAt: Date.now(),
    likes: 0,
    comments: 0,
    reposts: 0,
    views: 0,
  };
  writeStored(postsKey(tribeId), [post, ...readStored(postsKey(tribeId), [], isPosts)]);
  return post;
}

export const saveReactions = (tribeId: string, reactions: Reactions) => writeStored(reactionsKey(tribeId), reactions);

import a1 from '@/assets/chat/a1.webp';
import a2 from '@/assets/chat/a2.webp';
import a3 from '@/assets/chat/a3.webp';
import p1 from '@/assets/chat/p1.webp';
import p2 from '@/assets/chat/p2.webp';
import p3 from '@/assets/chat/p3.webp';
import { demoState, wait } from '@/lib/simulate';
import { readStored, writeStored } from '@/lib/storage';
import type { Post, Reaction, Reactions } from './types';

/* The only module that knows where posts come from, as in tribeService. */

const minutesAgo = (minutes: number) => Date.now() - minutes * 60_000;
const counts = { likes: 328, comments: 64, reposts: 28, views: 1800 };

/** The posts of Figma 22824:153043. */
const samplePosts = (): Post[] => [
  { id: '1', author: 'Tunde Adeyemi', handle: '@tunde_a', text: "Hot take: Afrobeats isn't the same without the influence of highlife. Agree or disagree?", postedAt: minutesAgo(4), ...counts },
  { id: '2', author: 'Olaniyi Akinsola', handle: '@ola_a', avatar: a1, image: p1, text: '🚨🚨 𝐎𝐅𝐅𝐈𝐂𝐈𝐀𝐋: Real Madrid release statement to confirm they will pay farewell to Carlo Ancelotti as club legend after Saturday’s game. 🥺👋🏻', postedAt: minutesAgo(9), ...counts },
  { id: '3', author: 'Martha Samuel', handle: '@tubosub22', avatar: a2, text: "What's something everyone seems to love that you just don't understand?", postedAt: minutesAgo(4), ...counts },
  { id: '4', author: 'Mariam Okalamaba', handle: '@mariam_o', avatar: a3, image: p2, text: 'Social media has made us more connected but somehow worse at having actual conversations.\nAm I wrong?', postedAt: minutesAgo(4), ...counts },
  { id: '5', author: 'Mariam Okalamaba', handle: '@mariam_o', image: p3, text: "We're halfway through the year. What do you think will be the biggest trend in Nigeria before December?", postedAt: minutesAgo(4), ...counts },
];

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
    posts: state === 'empty' ? own : [...own, ...samplePosts()],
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

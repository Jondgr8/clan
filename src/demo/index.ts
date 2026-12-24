import type { Post } from '@/features/chat/types';
import type { Clan, Memberships } from '@/features/clan/types';
import * as first from './clans-1';
import * as second from './clans-2';
import { clanContent } from './content';
import { clanPicture, personPicture, postPicture } from './pictures';
import type { DemoClan } from './types';

/* Everything the demo shows about Clans and the people in them, built from one list per Tribe:
   a Tribe's counts, its Clans, their members and what those members post always agree. */

const byTribe: Record<string, DemoClan[]> = {
  education: first.education,
  government: first.government,
  energy: first.energy,
  faith: first.faith,
  'real-estate': first.realEstate,
  healthcare: first.healthcare,
  arts: first.arts,
  banking: first.banking,
  sports: second.sports,
  agriculture: second.agriculture,
  tech: second.tech,
  fmcg: second.fmcg,
  hospitality: second.hospitality,
  food: second.food,
  professional: second.professional,
  domestic: second.domestic,
};

const houseRules = ['Be respectful to everyone.', 'No spam or unwanted promotion.', 'Respect different opinions.'];

/** A steady number from 0 to 1 for a name, so that counts look natural and never change. */
function steady(name: string): number {
  let hash = 2166136261;
  for (const letter of name) hash = Math.imul(hash ^ letter.charCodeAt(0), 16777619);
  hash = Math.imul(hash ^ (hash >>> 15), 2246822507);
  return ((hash ^ (hash >>> 13)) >>> 0) / 2 ** 32;
}

/** How many people saw and answered a post, in proportion to the Clan its author is in. */
function reach(handle: string, clanMembers: number) {
  const views = Math.round(clanMembers * (0.25 + steady(`${handle}:views`) * 0.6));
  const likes = Math.round(views * (0.05 + steady(`${handle}:likes`) * 0.09));
  return {
    views,
    likes,
    comments: Math.max(2, Math.round(likes * (0.1 + steady(`${handle}:comments`) * 0.25))),
    reposts: Math.max(1, Math.round(likes * (0.04 + steady(`${handle}:reposts`) * 0.12))),
  };
}

/** 1 for the highest. */
const ranks = (values: number[]) => values.map((value) => 1 + values.filter((other) => other > value).length);

const TODAY = Date.parse('2026-12-24');

function buildClans([tribeId, list]: [string, DemoClan[]]): Clan[] {
  const activity = list.map(({ members, people }) => people.map(([handle]) => reach(handle, members)));
  const total = (key: 'comments' | 'likes') => activity.map((posts) => posts.reduce((sum, post) => sum + post[key], 0));
  // Likes, without letting the biggest Clans always win
  const trending = ranks(total('likes').map((likes, index) => likes / Math.sqrt(list[index].members)));
  // New members for each day since it started
  const growth = ranks(list.map(({ members, createdOn }) => members / ((TODAY - Date.parse(createdOn)) / 86_400_000 + 7)));
  const active = ranks(total('comments').map((comments, index) => comments / list[index].members));

  return list.map((clan, index) => {
    const [topics, gallery, store, streams] = clanContent[clan.slug];
    return {
      id: `${tribeId}-${index + 1}`,
      tribeId,
      name: clan.name,
      description: clan.description,
      access: clan.access,
      isPrivate: clan.isPrivate ?? false,
      members: clan.members,
      createdOn: clan.createdOn,
      rank: { trending: trending[index], growth: growth[index], activity: active[index] },
      monthlyFee: clan.fee?.[0] ?? 0,
      feeName: clan.fee?.[1],
      ageRestriction: clan.adult ? '18+' : 'None',
      avatar: clanPicture(clan.slug),
      cover: clanPicture(`${clan.slug}-cover`),
      rules: [clan.rule, ...houseRules],
      strikes: clan.strikes ?? 3,
      holds: { topics, gallery, store, streams },
      people: [
        ...(clan.chief ? [{ handle: clan.chief[0], name: clan.chief[1], avatar: clanPicture(clan.slug), isChief: true }] : []),
        ...clan.people.map(([handle, name], position) => ({ handle, name, avatar: personPicture(handle), isChief: position === 0 })),
        ...(clan.others ?? []).map(([handle, name]) => ({ handle, name, isChief: false })),
      ],
      content: clan.content,
    };
  });
}

export const clans: Clan[] = Object.entries(byTribe).flatMap(buildClans);

/** How many Clans each Tribe has in all. The app holds the ones in `byTribe`. */
const CLAN_TOTALS: Record<string, number> = {
  education: 48,
  government: 1,
  energy: 14,
  faith: 39,
  'real-estate': 26,
  healthcare: 34,
  arts: 45,
  banking: 31,
  sports: 52,
  agriculture: 28,
  tech: 57,
  fmcg: 19,
  hospitality: 23,
  food: 36,
  professional: 21,
  domestic: 12,
};

/** A Tribe's size. People who are in several of its Clans count once. */
export function tribeCounts(tribeId: string) {
  const clans = CLAN_TOTALS[tribeId];
  const listed = byTribe[tribeId].length;
  const places = byTribe[tribeId].reduce((sum, { members }) => sum + members, 0);
  if (clans === listed) return { clans, members: places };
  // The Clans beyond the first six are smaller, so the total grows more slowly than their number
  return { clans, members: Math.round(places * Math.sqrt(clans / listed) * (0.78 + steady(tribeId) * 0.14)) };
}

/** Minutes ago, newest first. */
const POSTED = [4, 11, 26, 47, 78, 125, 190, 260, 365, 520, 720, 1000];

/** What the members of a Tribe's Clans have posted in its general chat, newest first. */
export function samplePosts(tribeId: string): Post[] {
  const posts = byTribe[tribeId].flatMap((clan) =>
    clan.people.map(([handle, author, text, photo]) => ({
      id: `${tribeId}-${handle}`,
      author,
      handle: `@${handle}`,
      avatar: personPicture(handle),
      text,
      image: photo && postPicture(handle),
      ...reach(handle, clan.members),
    })),
  );
  // Mixes the Clans, in the same order every time
  posts.sort((a, b) => steady(a.id) - steady(b.id));
  return posts.map((post, index) => ({
    ...post,
    postedAt: Date.now() - Math.round(POSTED[index] * (0.85 + steady(`${post.id}:time`) * 0.3)) * 60_000,
  }));
}

/** Clans joined at the start. Education shows every kind of request. */
export const initialMemberships: Memberships = {
  'education-2': { status: 'member', requestedOn: '2026-12-15', decidedOn: '2026-12-17' },
  'education-4': { status: 'pending', requestedOn: '2026-12-22' },
  'education-5': {
    status: 'rejected',
    requestedOn: '2026-12-19',
    decidedOn: '2026-12-21',
    reason: 'We’re keeping this Clan to serving headteachers and deputies for now.',
  },
  'faith-3': { status: 'member' },
  'faith-2': { status: 'member', requestedOn: '2026-12-02', decidedOn: '2026-12-03' },
  'real-estate-2': { status: 'member', requestedOn: '2026-11-28', decidedOn: '2026-11-30' },
  'real-estate-4': { status: 'pending', requestedOn: '2026-12-21' },
};

import type { Clan } from './types';

const sortBy = (value: (clan: Clan) => number) => (clans: Clan[]) => [...clans].sort((a, b) => value(a) - value(b));
const only = (test: (clan: Clan) => boolean) => (clans: Clan[]) => clans.filter(test);

/** The chips above the clan grid, in design order. */
export const filters = {
  newest: { label: 'Newly Added', apply: sortBy((clan) => -Date.parse(clan.createdOn)) },
  trending: { label: 'Trending Clans', apply: sortBy((clan) => clan.rank.trending) },
  popular: { label: 'Most Popular', apply: sortBy((clan) => -clan.members) },
  growing: { label: 'Growing Fast', apply: sortBy((clan) => clan.rank.growth) },
  active: { label: 'Most Active', apply: sortBy((clan) => clan.rank.activity) },
  premium: { label: 'Premium Clans', apply: only((clan) => clan.access === 'premium') },
  free: { label: 'Free to Join', apply: only((clan) => clan.access === 'free') },
  private: { label: 'Private Clans', apply: only((clan) => clan.isPrivate) },
};

export type FilterId = keyof typeof filters;

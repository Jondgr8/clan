import type { Clan } from '@/features/clan/types';

/** Handle, name and what they posted in their Tribe's general chat. Their photo is assets/people/<handle>.webp. */
export type DemoPerson = [handle: string, name: string, post: string, photo?: 'photo'];

export interface DemoClan extends Pick<Clan, 'name' | 'description' | 'access' | 'members' | 'createdOn'> {
  /** Also names its pictures: assets/clans/<slug>.webp and <slug>-cover.webp. */
  slug: string;
  isPrivate?: true;
  /** Naira each month, and what it is called. */
  fee?: [amount: number, name: string];
  adult?: true;
  strikes?: number;
  /** Added to the house rules. */
  rule: string;
  /** The Clan Chief first, then a member. Empty for a Clan of real people. */
  people: [chief: DemoPerson, ...members: DemoPerson[]] | [];
  /** A Clan Chief who goes by the Clan's own picture, when `people` is empty. */
  chief?: [handle: string, name: string];
  /** Members without a photo or a post in the general chat. */
  others?: [handle: string, name: string][];
  content?: Clan['content'];
}

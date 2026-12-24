export interface Clan {
  id: string;
  tribeId: string;
  name: string;
  description: string;
  /** Exclusive clans charge a fee and approve each member. */
  access: 'free' | 'premium' | 'exclusive';
  /** Members must be approved. */
  isPrivate: boolean;
  members: number;
  /** ISO date. */
  createdOn: string;
  /** 1 is the top clan. */
  rank: { trending: number; growth: number; activity: number };
  /** Naira. 0 when free. */
  monthlyFee: number;
  ageRestriction: string;
  cover: string;
  avatar: string;
}

export interface Membership {
  status: 'member' | 'pending' | 'rejected';
  /** Set when joining needed approval. ISO dates. */
  requestedOn?: string;
  decidedOn?: string;
  /** Why a request was rejected. */
  reason?: string;
}

export type Memberships = Record<string, Membership>;

export const needsApproval = (clan: Clan) => clan.isPrivate || clan.access === 'exclusive';

export const ACCESS_LABEL = { free: 'Free', premium: 'Premium', exclusive: 'Exclusive' } as const;

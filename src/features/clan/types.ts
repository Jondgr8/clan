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
  /** What the chief calls the fee, e.g. "Subscription". */
  feeName?: string;
  ageRestriction: string;
  cover: string;
  avatar: string;
  rules: string[];
  /** Strikes before a member is banished. */
  strikes: number;
  video?: { url: string; caption: string };
  /** What its topics, gallery, store and streams will hold, for as long as they are empty. */
  holds?: { topics: string; gallery: string; store: string; streams: string };
  /** The members the app knows by name, the Clan Chief first. */
  people?: { name: string; handle: string; avatar?: string; isChief: boolean }[];
  /** What its members have shared. Without it, every tab is empty. */
  content?: ClanContent;
  /** Timestamp. Set on clans this person created, which makes them the Clan Chief. */
  submittedAt?: number;
}

export interface Comment {
  id: string;
  author: string;
  /** Empty for you. */
  handle: string;
  text: string;
  /** Milliseconds since the epoch. */
  postedAt: number;
  up: number;
  down: number;
}

/** Posted by the Clan Chief. */
export interface Topic {
  id: string;
  title: string;
  text: string;
  image: string;
  postedAt: number;
  likes: number;
  /** Oldest first. */
  comments: Comment[];
}

export interface Album {
  id: string;
  /** Short, to fit on its folder. */
  label: string;
  name: string;
  photos: { src: string; alt: string }[];
}

export interface Stream {
  id: string;
  youtubeId: string;
  kind: 'Documentary' | 'Interview';
  title: string;
  text: string;
  /** Who published it. */
  by: string;
  year: number;
  length: string;
  cover: string;
}

export interface Doc {
  id: string;
  title: string;
  pages: number;
  size: string;
  /** The PDF. */
  url: string;
  sharedAt: number;
}

export interface SharedLink {
  title: string;
  url: string;
  image?: string;
}

export interface ClanContent {
  /** Its members and their words are made up, which the app then says. */
  isSample: boolean;
  topics: Topic[];
  albums: Album[];
  docs: Doc[];
  links: SharedLink[];
  streams: Stream[];
}

/** There is no Admin to approve new clans yet, so approval arrives by itself after this long. */
export const REVIEW_TIME = 60_000;

export const isUnderReview = ({ submittedAt }: Clan) => submittedAt !== undefined && Date.now() < submittedAt + REVIEW_TIME;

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

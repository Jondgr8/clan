export interface Post {
  id: string;
  author: string;
  handle: string;
  /** Falls back to the default silhouette. */
  avatar?: string;
  text: string;
  image?: string;
  /** Milliseconds since the epoch. */
  postedAt: number;
  likes: number;
  comments: number;
  reposts: number;
  views: number;
}

/** What you did with a post. */
export type Reaction = 'liked' | 'reposted' | 'saved';
export type Reactions = Record<Reaction, string[]>;

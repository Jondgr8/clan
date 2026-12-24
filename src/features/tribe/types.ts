export interface Tribe {
  id: string;
  /** A line break is honoured, as in the design. */
  name: string;
  clans: number;
  members: number;
  /** Card panel colour. */
  tint: string;
  illustration: string;
  /** Illustration size as a share of the panel height. Most are 90%. */
  illustrationScale?: number;
}

export const displayName = (tribe: Tribe) => tribe.name.replace('\n', ' ');

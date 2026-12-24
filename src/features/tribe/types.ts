export const TINTS = ['blue', 'yellow', 'orange', 'purple', 'clay'] as const;
export type Tint = (typeof TINTS)[number];

export interface Tribe {
  id: string;
  /** A line break is honoured, as in the design's two-line names. */
  name: string;
  clans: number;
  members: number;
  tint: Tint;
  /** Absent for tribes people add themselves. */
  illustration?: string;
}

import education from '@/assets/tribes/education.webp';
import faith from '@/assets/tribes/faith.webp';
import government from '@/assets/tribes/government.webp';
import realEstate from '@/assets/tribes/real-estate.webp';
import transportation from '@/assets/tribes/transportation.webp';
import type { Tribe } from './types';

const counts = { clans: 12, members: 24_800 };

export const seedTribes: Tribe[] = [
  { id: 'education', name: 'Education', tint: 'blue', illustration: education, ...counts },
  { id: 'government', name: 'Government', tint: 'yellow', illustration: government, ...counts },
  { id: 'transportation-logistics', name: 'Transportation\n& Logistics', tint: 'orange', illustration: transportation, ...counts },
  { id: 'faith-non-profit', name: 'Faith based\n& Non-profit', tint: 'purple', illustration: faith, ...counts },
  { id: 'real-estate', name: 'Real Estate', tint: 'clay', illustration: realEstate, ...counts },
];

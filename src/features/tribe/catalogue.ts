import agriculture from '@/assets/tribes/agriculture.webp';
import arts from '@/assets/tribes/arts.webp';
import banking from '@/assets/tribes/banking.webp';
import domestic from '@/assets/tribes/domestic.webp';
import education from '@/assets/tribes/education.webp';
import energy from '@/assets/tribes/energy.webp';
import faith from '@/assets/tribes/faith.webp';
import fmcg from '@/assets/tribes/fmcg.webp';
import food from '@/assets/tribes/food.webp';
import government from '@/assets/tribes/government.webp';
import healthcare from '@/assets/tribes/healthcare.webp';
import hospitality from '@/assets/tribes/hospitality.webp';
import professional from '@/assets/tribes/professional.webp';
import realEstate from '@/assets/tribes/real-estate-construction.webp';
import sports from '@/assets/tribes/sports.webp';
import tech from '@/assets/tribes/tech.webp';
import type { Tribe } from './types';

const counts = { clans: 12, members: 24_800 };

/** Every tribe, in the order and wording of the Figma "Join tribe" frame. */
export const catalogue: Tribe[] = [
  { id: 'education', name: 'Education', tint: '#d3ecff', illustration: education, ...counts },
  { id: 'government', name: 'Government', tint: '#fff0cc', illustration: government, ...counts },
  { id: 'energy', name: 'Electricity, Energy, Oil&Gas', tint: '#f0e4c3', illustration: energy, ...counts },
  { id: 'faith', name: 'Faith based\n& Non-profit', tint: '#ede4ff', illustration: faith, ...counts },
  { id: 'real-estate', name: 'Real Estate, Building & Construction', tint: '#cce3ff', illustration: realEstate, ...counts },
  { id: 'healthcare', name: 'Healthcare, Beauty and Cosmetology', tint: '#fff2e2', illustration: healthcare, ...counts },
  { id: 'arts', name: 'Arts & Entertainment', tint: '#ede4ff', illustration: arts, ...counts },
  { id: 'banking', name: 'Banking & Finance', tint: '#ffe6d5', illustration: banking, ...counts },
  { id: 'sports', name: 'Sports', tint: '#ffd8d6', illustration: sports, ...counts },
  { id: 'agriculture', name: 'Agriculture', tint: '#c0fdd1', illustration: agriculture, illustrationScale: 0.8, ...counts },
  { id: 'tech', name: 'Tech & Telecoms', tint: '#bef0dc', illustration: tech, ...counts },
  { id: 'fmcg', name: 'FMCG', tint: '#d4e2f4', illustration: fmcg, ...counts },
  { id: 'hospitality', name: 'Hospitality, Travel and Logistics', tint: '#edebef', illustration: hospitality, ...counts },
  { id: 'food', name: 'Food, Baking and Confectioneries', tint: '#fce4c9', illustration: food, ...counts },
  { id: 'professional', name: 'Professional Services.', tint: '#f9cdb5', illustration: professional, ...counts },
  { id: 'domestic', name: 'Domestic Services', tint: '#d1edfe', illustration: domestic, ...counts },
];

/** The tribes outlined as joined in that frame. */
export const initiallyJoined = ['education', 'faith', 'real-estate', 'healthcare', 'fmcg'];

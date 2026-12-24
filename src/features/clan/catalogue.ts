import avatar1 from '@/assets/clans/avatar-1.webp';
import avatar2 from '@/assets/clans/avatar-2.webp';
import avatar4 from '@/assets/clans/avatar-4.webp';
import avatar5 from '@/assets/clans/avatar-5.webp';
import avatar6 from '@/assets/clans/avatar-6.webp';
import cover1 from '@/assets/clans/cover-1.webp';
import cover2 from '@/assets/clans/cover-2.webp';
import cover3 from '@/assets/clans/cover-3.webp';
import cover4 from '@/assets/clans/cover-4.webp';
import cover5 from '@/assets/clans/cover-5.webp';
import cover6 from '@/assets/clans/cover-6.webp';
import type { Clan, Memberships } from './types';

type Template = Omit<Clan, 'id' | 'tribeId' | 'name' | 'description' | 'rules' | 'strikes'>;

/** The six cards of Figma 22491:154760, newest first. Every tribe reuses them with its own names. */
const templates: Template[] = [
  { access: 'premium', isPrivate: true, members: 2438, createdOn: '2026-08-12', rank: { trending: 1, growth: 3, activity: 2 }, monthlyFee: 778, ageRestriction: 'None', cover: cover1, avatar: avatar1 },
  { access: 'free', isPrivate: true, members: 1920, createdOn: '2026-08-09', rank: { trending: 4, growth: 1, activity: 5 }, monthlyFee: 0, ageRestriction: 'None', cover: cover2, avatar: avatar2 },
  { access: 'free', isPrivate: false, members: 3105, createdOn: '2026-08-02', rank: { trending: 2, growth: 5, activity: 3 }, monthlyFee: 0, ageRestriction: 'None', cover: cover3, avatar: avatar1 },
  { access: 'free', isPrivate: true, members: 860, createdOn: '2026-07-28', rank: { trending: 6, growth: 2, activity: 6 }, monthlyFee: 0, ageRestriction: 'None', cover: cover4, avatar: avatar4 },
  { access: 'exclusive', isPrivate: false, members: 5240, createdOn: '2026-07-15', rank: { trending: 3, growth: 6, activity: 1 }, monthlyFee: 778, ageRestriction: '18+', cover: cover5, avatar: avatar5 },
  { access: 'premium', isPrivate: false, members: 1476, createdOn: '2026-06-30', rank: { trending: 5, growth: 4, activity: 4 }, monthlyFee: 778, ageRestriction: 'None', cover: cover6, avatar: avatar6 },
];

/** Who each tribe's clans are for, then their names in template order. */
const tribes: Record<string, [audience: string, ...names: string[]]> = {
  education: ['students, educators, founders and enthusiasts exploring the future of education and technology across Africa', 'Edtech Africa', 'Future of Learning', 'Education Leaders', 'Campus Ambassadors', 'University Students', 'Teachers Hub'],
  government: ['public servants, policy makers and citizens working for better government', 'Civic Tech Africa', 'Policy Makers', 'Public Service Network', 'Youth in Governance', 'City Leaders', 'Open Budget Hub'],
  energy: ['engineers, operators and investors powering homes and industries', 'Solar Africa', 'Power Grid Engineers', 'Oil & Gas Careers', 'Clean Energy Youth', 'Energy Executives', 'Installers Hub'],
  faith: ['believers, volunteers and leaders serving their communities', 'Faith in Action', 'Prayer Circle', 'Volunteers Network', 'Youth Fellowship', 'Ministry Leaders', 'Charity Founders'],
  'real-estate': ['agents, builders, architects and buyers shaping where we live', 'PropTech Africa', 'First Home Buyers', 'Site Engineers', 'Young Architects', 'Property Investors', 'Realtors Hub'],
  healthcare: ['health workers, beauticians and anyone who cares about wellbeing', 'HealthTech Africa', 'Nurses Circle', 'Wellness Daily', 'Medical Students', 'Doctors Lounge', 'Beauty Pros'],
  arts: ['artists, performers and fans keeping culture alive', 'Afrobeats Makers', 'Indie Filmmakers', 'Gallery Walk', 'Student Creatives', 'Creative Directors', 'Dance Hub'],
  banking: ['bankers, founders and savers making money work better', 'Fintech Africa', 'Savings Circle', 'Banking Careers', 'Finance Students', 'Investment Club', 'Accountants Hub'],
  sports: ['players, coaches and supporters who live for match day', 'Football Africa', 'Weekend Runners', 'Match Day Fans', 'Campus Athletes', 'Pro Scouts', 'Coaches Hub'],
  agriculture: ['farmers, agronomists and founders growing the food we eat', 'AgriTech Africa', 'Poultry Farmers', 'Market Prices Daily', 'Young Farmers', 'Agro Exporters', 'Greenhouse Hub'],
  tech: ['developers, designers and founders building for Africa', 'Developers Africa', 'Women in Tech', 'Startup Stories', 'Campus Coders', 'CTO Circle', 'Product Designers'],
  fmcg: ['brands, distributors and retailers moving everyday goods', 'Retail Africa', 'Distributors Network', 'Brand Builders', 'Campus Reps', 'Category Managers', 'Shop Owners Hub'],
  hospitality: ['hosts, travellers and drivers keeping people on the move', 'Travel Africa', 'Hotel Managers', 'Weekend Getaways', 'Student Travellers', 'Tour Operators', 'Logistics Hub'],
  food: ['bakers, chefs and food lovers sharing what they make', 'Bakers Africa', 'Home Cooks', 'Street Food Finds', 'Culinary Students', 'Head Chefs', 'Cake Makers Hub'],
  professional: ['consultants, lawyers and specialists growing their practice', 'Consultants Africa', 'Legal Minds', 'Career Switchers', 'Graduate Network', 'Partners Circle', 'HR Hub'],
  domestic: ['cleaners, caregivers and technicians who keep homes running', 'Home Pros Africa', 'Caregivers Circle', 'Handy Tips', 'New Starters', 'Agency Owners', 'Cleaners Hub'],
};

const rules = [
  'Be respectful to everyone.',
  'Keep conversations relevant to the Clan.',
  'No spam or unwanted promotion.',
  'Respect different opinions.',
];

export const clans: Clan[] = Object.entries(tribes).flatMap(([tribeId, [audience, ...names]]) =>
  templates.map((template, index) => ({
    ...template,
    id: `${tribeId}-${index + 1}`,
    tribeId,
    name: names[index],
    description: `A community for ${audience}.`,
    rules,
    strikes: 3,
  })),
);

/** One example of each request status in Figma 23170:32537. */
export const initialMemberships: Memberships = {
  'education-2': { status: 'member', requestedOn: '2026-09-22', decidedOn: '2026-09-25' },
  'education-4': { status: 'pending', requestedOn: '2026-09-28' },
  'education-5': {
    status: 'rejected',
    requestedOn: '2026-09-28',
    decidedOn: '2026-09-29',
    reason: "We're currently keeping the Clan limited to active educators and education professionals.",
  },
};

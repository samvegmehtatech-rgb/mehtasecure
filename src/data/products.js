import { COMPANIES } from './companies';

const BADGES = {
  1: { label: "Editor's Choice 🏆", color: 'bg-gold text-navy' },
  2: { label: 'Best Claim Ratio ⭐', color: 'bg-teal text-white' },
  3: { label: 'Best for Families 👨‍👩‍👧', color: 'bg-navy text-gold' },
  4: { label: 'Lowest Premium 💎', color: 'bg-crimson text-white' },
  7: { label: 'Senior Friendly 🌿', color: 'bg-purple-600 text-white' },
  8: { label: 'Most Trusted 🔒', color: 'bg-navy-light text-gold' },
};

export const PRODUCTS = COMPANIES.map((c) => ({
  companyId: c.id,
  companyName: c.name,
  short: c.short,
  color: c.color,
  niche: c.type,
  name: `${c.short} Health Shield`,
  type: c.id <= 20 ? "Family Floater" : "Individual",
  minSI: 5,
  maxSI: 100,
  roomRent: [3,6,7,21,22,23,24].includes(c.id) ? "No Limit" : "Single Private AC",
  restore: c.id % 2 === 0,
  maternity: c.id % 3 === 0,
  opd: c.id % 4 === 0,
  ncb: `${c.id * 5}% up to 100%`,
  preExistingWait: c.id <= 5 ? 2 : (c.id <= 20 ? 3 : 4),
  isPopular: [1, 2, 4, 7, 8].includes(c.id),
  claimRatio: c.claimRatio,
  hospitals: c.hospitals,
  rating: c.rating,
  baseRate: c.baseRate,
  badge: BADGES[c.id] || null,
}));

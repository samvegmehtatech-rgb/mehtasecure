// Group / Corporate health insurance plans
export const GROUP_COMPANIES = [
  {
    id: 'g1',
    company: 'Star Health',
    name: 'Star Group Mediclaim',
    short: 'Star',
    color: '#C41230',
    cashlessHospitals: 14000,
    claimRatio: 96.5,
    rating: 4.4,
    features: { hospitalization: true, maternity: true, opd: false, dental: false, vision: true, mentalHealth: true, coPayment: 'Nil', roomRent: 'No Limit' },
    groupDiscount: { '10-50': 0.10, '51-100': 0.15, '101-500': 0.20, '500+': 0.28 },
    basePremiumPerEmp: { 3: 4200, 5: 5800, 10: 9500, 15: 13000, 25: 18500 },
    badge: { label: 'Most Trusted', color: 'bg-gold/20 text-gold' },
    addOns: ['Top-up Cover', 'Personal Accident', 'Term Life'],
  },
  {
    id: 'g2',
    company: 'HDFC ERGO',
    name: 'HDFC ERGO Group Health',
    short: 'HDFC',
    color: '#003366',
    cashlessHospitals: 14200,
    claimRatio: 97.1,
    rating: 4.6,
    features: { hospitalization: true, maternity: true, opd: true, dental: false, vision: true, mentalHealth: true, coPayment: 'Nil', roomRent: 'Single AC Room' },
    groupDiscount: { '10-50': 0.08, '51-100': 0.14, '101-500': 0.22, '500+': 0.30 },
    basePremiumPerEmp: { 3: 4500, 5: 6200, 10: 10200, 15: 14000, 25: 19800 },
    badge: { label: 'Highest Claim Ratio', color: 'bg-teal/20 text-teal' },
    addOns: ['Critical Illness Rider', 'OPD Wallet', 'Dental & Vision'],
  },
  {
    id: 'g3',
    company: 'Niva Bupa',
    name: 'Niva Bupa Corporate Edge',
    short: 'Niva',
    color: '#00B5E2',
    cashlessHospitals: 10000,
    claimRatio: 94.8,
    rating: 4.3,
    features: { hospitalization: true, maternity: false, opd: true, dental: true, vision: true, mentalHealth: false, coPayment: '10%', roomRent: 'Single AC Room' },
    groupDiscount: { '10-50': 0.07, '51-100': 0.12, '101-500': 0.18, '500+': 0.25 },
    basePremiumPerEmp: { 3: 3900, 5: 5400, 10: 8900, 15: 12500, 25: 17200 },
    badge: null,
    addOns: ['OPD Benefits', 'Dental Cover', 'Gym Reimbursement'],
  },
  {
    id: 'g4',
    company: 'New India Assurance',
    name: 'New India Group Mediclaim',
    short: 'NIA',
    color: '#1A3C6E',
    cashlessHospitals: 8000,
    claimRatio: 95.3,
    rating: 4.1,
    features: { hospitalization: true, maternity: true, opd: false, dental: false, vision: false, mentalHealth: false, coPayment: 'Nil', roomRent: 'Single AC Room' },
    groupDiscount: { '10-50': 0.12, '51-100': 0.18, '101-500': 0.25, '500+': 0.35 },
    basePremiumPerEmp: { 3: 3600, 5: 4900, 10: 8200, 15: 11200, 25: 15800 },
    badge: { label: 'Govt Backed', color: 'bg-navy/10 text-navy' },
    addOns: ['Personal Accident', 'Overseas Mediclaim'],
  },
  {
    id: 'g5',
    company: 'ICICI Lombard',
    name: 'ICICI Lombard Group Shield',
    short: 'ICICI',
    color: '#F98C1B',
    cashlessHospitals: 13000,
    claimRatio: 96.2,
    rating: 4.5,
    features: { hospitalization: true, maternity: true, opd: true, dental: false, vision: true, mentalHealth: true, coPayment: 'Nil', roomRent: 'No Limit' },
    groupDiscount: { '10-50': 0.09, '51-100': 0.16, '101-500': 0.23, '500+': 0.32 },
    basePremiumPerEmp: { 3: 4100, 5: 5600, 10: 9200, 15: 12800, 25: 18200 },
    badge: { label: 'Best Features', color: 'bg-crimson/10 text-crimson' },
    addOns: ['Wellness Program', 'Teleconsultation', 'Critical Illness'],
  },
  {
    id: 'g6',
    company: 'United India',
    name: 'United India Group Health',
    short: 'UI',
    color: '#006633',
    cashlessHospitals: 7500,
    claimRatio: 94.1,
    rating: 4.0,
    features: { hospitalization: true, maternity: false, opd: false, dental: false, vision: false, mentalHealth: false, coPayment: 'Nil', roomRent: 'Single AC Room' },
    groupDiscount: { '10-50': 0.15, '51-100': 0.20, '101-500': 0.28, '500+': 0.38 },
    basePremiumPerEmp: { 3: 3200, 5: 4400, 10: 7500, 15: 10200, 25: 14500 },
    badge: null,
    addOns: ['Personal Accident', 'Term Life'],
  },
];

export const calculateGroupPremium = (plan, empCount, coverPerEmp, inclSpouse, inclChildren, inclParents) => {
  const countKey = empCount; // e.g. '10-50'
  const discount  = plan.groupDiscount[countKey] || 0.10;
  const basePerEmp = plan.basePremiumPerEmp[coverPerEmp] || plan.basePremiumPerEmp[5];

  // Parse employee count for total calc
  const empNumbers = { '1-9': 5, '10-50': 30, '51-100': 75, '101-500': 250, '500+': 600 };
  const numEmployees = empNumbers[countKey] || 30;

  // Dependent loading
  let dependentMultiplier = 1;
  if (inclSpouse)   dependentMultiplier += 0.5;
  if (inclChildren) dependentMultiplier += 0.3;
  if (inclParents)  dependentMultiplier += 0.6;

  const premiumPerEmpAfterDiscount = Math.round(basePerEmp * (1 - discount) * dependentMultiplier);
  const gst = 0.18;
  const gstAmount = Math.round(premiumPerEmpAfterDiscount * gst);
  const totalPerEmp = premiumPerEmpAfterDiscount + gstAmount;
  const estimatedTotal = totalPerEmp * numEmployees;

  return {
    basePerEmp,
    discount: Math.round(discount * 100),
    premiumPerEmp: premiumPerEmpAfterDiscount,
    gstAmount,
    totalPerEmp,
    estimatedTotal,
    numEmployees,
  };
};

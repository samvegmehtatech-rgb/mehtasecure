// Travel insurance companies and their plan data
export const TRAVEL_COMPANIES = [
  {
    id: 't1',
    company: 'Bajaj Allianz',
    name: 'Travel Ace — Comprehensive',
    short: 'Bajaj',
    color: '#E8400C',
    medicalCoverUSD: 500000,
    medicalCoverINR: 500000,    // domestic in ₹
    tripCancellation: true,
    baggageLoss: 75000,
    flightDelay: 10000,
    personalAccident: 1500000,
    adventureSports: false,
    preExistingEmergency: true,
    passportLoss: true,
    homeBreakIn: true,
    cashlessHospitals: 10000,
    claimRatio: 95.2,
    rating: 4.5,
    baseRateIntl: 250,      // ₹ per person per day (international)
    baseRateDom: 55,        // ₹ per person per day (domestic)
    badge: { label: 'Most Popular', color: 'bg-gold/20 text-gold' },
  },
  {
    id: 't2',
    company: 'HDFC ERGO',
    name: 'Travel Secure — Premium',
    short: 'HDFC',
    color: '#003366',
    medicalCoverUSD: 250000,
    medicalCoverINR: 250000,
    tripCancellation: true,
    baggageLoss: 60000,
    flightDelay: 7500,
    personalAccident: 1000000,
    adventureSports: true,
    preExistingEmergency: false,
    passportLoss: true,
    homeBreakIn: false,
    cashlessHospitals: 14000,
    claimRatio: 97.1,
    rating: 4.6,
    baseRateIntl: 210,
    baseRateDom: 48,
    badge: { label: 'Best Claim Ratio', color: 'bg-teal/20 text-teal' },
  },
  {
    id: 't3',
    company: 'Tata AIG',
    name: 'Travel Guard — Elite',
    short: 'TATA',
    color: '#1B3A6B',
    medicalCoverUSD: 1000000,
    medicalCoverINR: 1000000,
    tripCancellation: true,
    baggageLoss: 100000,
    flightDelay: 15000,
    personalAccident: 2000000,
    adventureSports: true,
    preExistingEmergency: true,
    passportLoss: true,
    homeBreakIn: true,
    cashlessHospitals: 8000,
    claimRatio: 93.8,
    rating: 4.4,
    baseRateIntl: 310,
    baseRateDom: 65,
    badge: { label: 'Best Coverage', color: 'bg-navy/10 text-navy' },
  },
  {
    id: 't4',
    company: 'Care Health',
    name: 'Care Travel Shield',
    short: 'Care',
    color: '#0099CC',
    medicalCoverUSD: 100000,
    medicalCoverINR: 200000,
    tripCancellation: false,
    baggageLoss: 30000,
    flightDelay: 5000,
    personalAccident: 500000,
    adventureSports: false,
    preExistingEmergency: false,
    passportLoss: false,
    homeBreakIn: false,
    cashlessHospitals: 11000,
    claimRatio: 94.6,
    rating: 4.2,
    baseRateIntl: 145,
    baseRateDom: 38,
    badge: null,
  },
  {
    id: 't5',
    company: 'ICICI Lombard',
    name: 'iTravel — International',
    short: 'ICICI',
    color: '#F98C1B',
    medicalCoverUSD: 500000,
    medicalCoverINR: 300000,
    tripCancellation: true,
    baggageLoss: 50000,
    flightDelay: 8000,
    personalAccident: 1000000,
    adventureSports: false,
    preExistingEmergency: true,
    passportLoss: true,
    homeBreakIn: false,
    cashlessHospitals: 13000,
    claimRatio: 96.3,
    rating: 4.5,
    baseRateIntl: 230,
    baseRateDom: 52,
    badge: null,
  },
];

// Duration multipliers (base rate × days × this factor)
export const DURATION_MULTIPLIERS = {
  '1-7 days':      7,
  '8-15 days':     13,
  '16-30 days':    25,
  '31-60 days':    45,
  '61-90 days':    70,
  'Annual multi-trip': 120,
};

// Destination rate multipliers on top of base rate
export const DESTINATION_MULTIPLIERS = {
  'Domestic':         1.0,
  'International':    1.0,
  'South-East Asia':  0.9,
  'Schengen / Europe': 1.2,
  'USA / Canada':     1.8,
};

export const calculateTravelPremium = (plan, quoteData) => {
  const isDomestic = quoteData.destination === 'Domestic';
  const baseRate   = isDomestic ? plan.baseRateDom : plan.baseRateIntl;
  const days       = DURATION_MULTIPLIERS[quoteData.tripDuration] || 13;
  const destMult   = DESTINATION_MULTIPLIERS[quoteData.destination] || 1.0;
  const members    = quoteData.travelMembers || 1;
  const gst        = 0.18;

  const basePremium = Math.round(baseRate * days * destMult * members);
  const gstAmount   = Math.round(basePremium * gst);
  const total       = basePremium + gstAmount;

  return { basePremium, gstAmount, total };
};

import { PRODUCTS } from '../data/products';

export const calculatePremium = (inputs) => {
  const { age, members, sumInsuredLakhs, smoker, diabetic, hypertension, heartCondition, bmi, coverType } = inputs;

  const getAgeMultiplier = (age) => {
    if (age <= 25) return 0.85;
    if (age <= 30) return 1.0;
    if (age <= 35) return 1.2;
    if (age <= 40) return 1.4;
    if (age <= 45) return 1.65;
    if (age <= 50) return 1.95;
    if (age <= 55) return 2.3;
    if (age <= 60) return 2.75;
    if (age <= 65) return 3.2;
    if (age <= 70) return 3.8;
    return 4.5;
  };

  const getFamilyMultiplier = (count) => {
    if (count === 1) return 1.0;
    if (count === 2) return 1.55;
    if (count === 3) return 1.9;
    if (count === 4) return 2.2;
    return 2.45;
  };

  let healthLoading = 0;
  if (smoker) healthLoading += 0.20;
  if (diabetic) healthLoading += 0.25;
  if (hypertension) healthLoading += 0.20;
  if (heartCondition) healthLoading += 0.35;
  if (bmi >= 30 && bmi < 35) healthLoading += 0.10;
  else if (bmi >= 35) healthLoading += 0.20;
  
  if (healthLoading > 0.65) healthLoading = 0.65; // Max 65%

  const ageMult = getAgeMultiplier(age || 30);
  const famMult = coverType === 'Family Floater' ? getFamilyMultiplier(members || 2) : 1;
  const siMult = (sumInsuredLakhs || 10) / 5;

  const results = PRODUCTS.map(p => {
    const rawBase = p.baseRate * ageMult * famMult * siMult;
    const basePremium = Math.round(rawBase);
    const loadingAmount = Math.round(basePremium * healthLoading);
    const preGst = basePremium + loadingAmount;
    const gstAmount = preGst * 0.18;
    const totalAnnual = Math.round(preGst + gstAmount);
    const totalMonthly = Math.round(totalAnnual / 12);
    
    return {
      ...p,
      premium: {
        basePremium,
        loadingAmount,
        gstAmount,
        totalAnnual,
        totalMonthly
      }
    };
  });

  const sorted = results.sort((a, b) => a.premium.totalAnnual - b.premium.totalAnnual);
  const maxPremium = sorted[sorted.length - 1].premium.totalAnnual;

  return sorted.map((p, index) => ({
    ...p,
    premium: {
      ...p.premium,
      recommended: index === 0, // Cheapest is recommended
      savingsVsMax: maxPremium - p.premium.totalAnnual
    }
  }));
};

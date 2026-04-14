import { create } from 'zustand';

export const useQuoteStore = create((set) => ({
  quoteData: {
    name: '',
    phone: '',
    email: '',
    dob: '',
    gender: 'Male',
    occupation: '',
    annualIncome: '',
    city: '',
    state: '',
    pincode: '',

    // Step 0
    insuranceType: 'individual', // individual | family | group | travel

    // Step 2 – Family
    category: 'Health',
    coverType: 'Individual',
    members: 1,
    memberLabel: '',
    existingInsurance: false,

    // Step 3 – Per-member health (family floater)
    membersHealth: [], // Array of { relation, customName, age, conditions: { diabetic, hypertension, ... } }

    // Step 2 – Group / Corporate
    companyName: '',
    empCount: '10-50',
    coverPerEmp: '5',
    inclSpouse: false,
    inclChildren: false,
    inclParents: false,

    // Step 2 – Travel
    destination: 'International',
    tripPurpose: 'Leisure',
    tripDuration: '8-15 days',
    travelMembers: 1,

    // Step 3 – Health
    age: 30,
    smoker: false,
    alcohol: false,
    diabetic: false,
    hypertension: false,
    heartCondition: false,
    thyroid: false,
    cholesterol: false,
    asthma: false,
    obesity: false,
    cancer: false,
    kidneyIssue: false,
    liverIssue: false,
    neurological: false,
    mentalHealth: false,
    arthritis: false,
    bloodDisorder: false,
    recentSurgery: false,
    regularMedication: false,
    none: false,

    sumInsuredLakhs: 10
  },
  setQuoteData: (data) => set((state) => ({ quoteData: { ...state.quoteData, ...data } })),
  resetQuote: () => set({ quoteData: { insuranceType: 'individual', category: 'Health', members: 1, age: 30, sumInsuredLakhs: 10, coverType: 'Individual' } })
}));

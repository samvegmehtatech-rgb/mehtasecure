import { create } from 'zustand';
import toast from 'react-hot-toast';

export const useComparisonStore = create((set, get) => ({
  compareList: [],
  toggleCompare: (plan) => {
    const { compareList } = get();
    const exists = compareList.some(p => p.companyId === plan.companyId);
    
    if (exists) {
      set({ compareList: compareList.filter(p => p.companyId !== plan.companyId) });
      toast.success('Removed from compare');
    } else if (compareList.length < 4) {
      set({ compareList: [...compareList, plan] });
      toast.success('Added to compare');
    } else {
      toast.error('You can compare up to 4 plans maximum.');
    }
  },
  removeFromCompare: (companyId) => {
    set({ compareList: get().compareList.filter(p => p.companyId !== companyId) });
  },
  clearCompare: () => set({ compareList: [] })
}));

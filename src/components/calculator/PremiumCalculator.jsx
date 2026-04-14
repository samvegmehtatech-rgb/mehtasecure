import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useQuoteStore } from '../../store/quoteStore';

const PremiumCalculator = () => {
  const navigate = useNavigate();
  const { quoteData, setQuoteData } = useQuoteStore();
  const [localAge, setLocalAge] = useState(quoteData.age || 30);
  const [localMembers, setLocalMembers] = useState(quoteData.members || 1);
  const [localSI, setLocalSI] = useState(quoteData.sumInsuredLakhs || 10);
  const [localSmoker, setLocalSmoker] = useState(quoteData.smoker || false);

  const estimatedPremium = Math.round((localMembers === 1 ? 500 : 800) * (localAge / 30) * (localSI / 10) * (localSmoker ? 1.2 : 1) * 1.18 * 12);

  const handleSeePlans = () => {
    setQuoteData({
      age: localAge,
      members: localMembers,
      sumInsuredLakhs: localSI,
      smoker: localSmoker,
      coverType: localMembers > 1 ? 'Family Floater' : 'Individual',
    });
    navigate('/plans');
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8 flex flex-col justify-between h-full">
      <div>
        <h3 className="text-2xl font-serif text-navy mb-6">Calculate Premium</h3>
        <div className="space-y-4">
          <div className="flex justify-between items-center border border-gray-200 rounded p-3">
             <label className="text-sm font-bold text-navy">Age of Eldest</label>
             <input type="number" value={localAge} onChange={(e) => setLocalAge(Number(e.target.value))} className="w-16 text-center font-bold outline-none border-b border-gray-300 focus:border-gold"/>
          </div>
          
          <div className="flex justify-between items-center border border-gray-200 rounded p-3">
             <label className="text-sm font-bold text-navy">Members</label>
             <div className="flex bg-off-white rounded-full p-1">
                {[1,2,3,4].map(m => (
                  <button key={m} onClick={() => setLocalMembers(m)} className={`w-8 h-8 rounded-full text-sm font-bold transition ${localMembers === m ? 'bg-gold text-navy shadow-sm' : 'text-gray-500 hover:text-navy'}`}>
                    {m}{m===4 && '+'}
                  </button>
                ))}
             </div>
          </div>
          
          <div className="flex justify-between items-center border border-gray-200 rounded p-3">
             <label className="text-sm font-bold text-navy">Sum Insured</label>
             <select value={localSI} onChange={(e) => setLocalSI(Number(e.target.value))} className="font-bold outline-none bg-transparent">
               <option value="5">₹5 Lakhs</option>
               <option value="10">₹10 Lakhs</option>
               <option value="25">₹25 Lakhs</option>
               <option value="50">₹50 Lakhs</option>
               <option value="100">₹1 Crore</option>
             </select>
          </div>
          
          <label className="flex items-center space-x-2 text-sm cursor-pointer p-2">
            <input type="checkbox" checked={localSmoker} onChange={(e)=>setLocalSmoker(e.target.checked)} className="form-checkbox text-gold" />
            <span className="text-gray-600">I smoke tobacco</span>
          </label>
        </div>
      </div>
      
      <div className="mt-8 pt-6 border-t border-gray-100 text-center">
        <p className="text-xs tracking-wider uppercase text-mid-gray mb-2">Estimated Starting Premium</p>
        <div className="text-4xl font-mono font-bold text-navy mb-4">₹{String(Math.round(estimatedPremium/12))} <span className="text-sm text-mid-gray font-sans font-normal">/mo</span></div>
        <button onClick={handleSeePlans} className="w-full bg-navy text-white font-bold py-4 rounded-full btn-hover shadow-lg shadow-navy/20">
          See All Plans
        </button>
      </div>
    </div>
  );
};
export default PremiumCalculator;

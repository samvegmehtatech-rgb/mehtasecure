import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const AccordionFAQ = ({ faqs }) => {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="space-y-4">
      {faqs.map((faq, index) => (
        <div key={index} className="border border-gray-200 dark:border-[#30363d] rounded-xl bg-white dark:bg-[#1C2333] overflow-hidden shadow-sm transition hover:shadow-md dark:hover:shadow-black/30">
          <button
            onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
            className="w-full text-left p-6 flex justify-between items-center focus:outline-none"
          >
            <h4 className="font-bold text-navy dark:text-[#E6EDF3] pr-4">{faq.q}</h4>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${openIndex === index ? 'bg-gold rotate-45' : 'bg-gray-100 dark:bg-[#30363d]'}`}>
              <Plus className={`w-5 h-5 ${openIndex === index ? 'text-navy' : 'text-gray-500 dark:text-gray-300'}`} />
            </div>
          </button>

          <AnimatePresence>
            {openIndex === index && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3, ease: 'easeInOut' }}
              >
                <div className="p-6 pt-0 border-t border-gray-50 dark:border-[#30363d] text-mid-gray dark:text-gray-400 leading-relaxed text-sm">
                  {faq.a}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
};
export default AccordionFAQ;

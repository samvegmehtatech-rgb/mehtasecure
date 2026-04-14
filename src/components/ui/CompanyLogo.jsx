import React from 'react';

const CompanyLogo = ({ company, size = "md" }) => {
  const dimensions = {
    sm: "w-8 h-8 text-xs",
    md: "w-12 h-12 text-sm",
    lg: "w-16 h-16 text-xl"
  };

  return (
    <div 
      className={`${dimensions[size]} rounded-full flex items-center justify-center text-white font-bold shadow-md`}
      style={{ backgroundColor: company?.color || '#0B1F3A' }}
    >
      {company?.short || 'M'}
    </div>
  );
};
export default CompanyLogo;

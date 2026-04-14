import React from 'react';

const PlanSkeleton = () => (
  <div className="bg-white rounded-2xl border border-gray-200/80 p-6 flex flex-col sm:flex-row gap-6 animate-pulse">
    {/* Logo + Name */}
    <div className="flex-shrink-0 flex flex-col items-center sm:w-1/4 sm:border-r border-gray-100 pb-4 sm:pb-0">
      <div className="w-16 h-16 rounded-full bg-gray-200 mb-3"></div>
      <div className="h-4 w-28 bg-gray-200 rounded mb-2"></div>
      <div className="h-3 w-20 bg-gray-100 rounded"></div>
    </div>
    {/* Details */}
    <div className="flex-grow space-y-4">
      <div className="h-5 w-48 bg-gray-200 rounded"></div>
      <div className="flex gap-2">
        <div className="h-6 w-24 bg-gray-100 rounded-full"></div>
        <div className="h-6 w-32 bg-gray-100 rounded-full"></div>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div className="h-4 bg-gray-100 rounded"></div>
        <div className="h-4 bg-gray-100 rounded"></div>
        <div className="h-4 bg-gray-100 rounded"></div>
      </div>
    </div>
    {/* Price + Buttons */}
    <div className="flex flex-col sm:w-1/4 gap-4 justify-between">
      <div>
        <div className="h-8 w-32 bg-gray-200 rounded mb-2 ml-auto"></div>
        <div className="h-3 w-24 bg-gray-100 rounded ml-auto"></div>
      </div>
      <div className="space-y-3">
        <div className="h-12 w-full bg-gray-200 rounded-xl"></div>
        <div className="h-12 w-full bg-gray-100 rounded-xl border border-gray-200"></div>
      </div>
    </div>
  </div>
);

export default PlanSkeleton;

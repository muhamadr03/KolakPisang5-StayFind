import React from 'react';

const Skeleton = ({ className = '' }) => {
  return (
    <div className={`animate-pulse bg-gray-200 rounded ${className}`}></div>
  );
};

export const PropertyCardSkeleton = () => (
  <div className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm">
    <Skeleton className="w-full h-48" />
    <div className="p-4 space-y-3">
      <Skeleton className="w-16 h-5 rounded-full" />
      <Skeleton className="w-3/4 h-6" />
      <Skeleton className="w-full h-4" />
      <div className="pt-2">
        <Skeleton className="w-1/2 h-6" />
      </div>
    </div>
  </div>
);

export default Skeleton;

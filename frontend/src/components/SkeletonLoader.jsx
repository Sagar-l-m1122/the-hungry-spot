import React from 'react';

export const SkeletonCard = () => {
  return (
    <div className="glass-card rounded-2xl p-4 animate-pulse border border-white/5 bg-white/5">
      <div className="w-full h-48 bg-white/10 rounded-xl mb-4"></div>
      <div className="h-6 bg-white/10 rounded w-3/4 mb-3"></div>
      <div className="h-4 bg-white/10 rounded w-full mb-2"></div>
      <div className="h-4 bg-white/10 rounded w-5/6 mb-4"></div>
      <div className="flex justify-between items-center">
        <div className="h-6 bg-white/10 rounded w-1/4"></div>
        <div className="h-10 bg-white/10 rounded w-1/3"></div>
      </div>
    </div>
  );
};

export const SkeletonGrid = ({ count = 6 }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  );
};

export default SkeletonGrid;

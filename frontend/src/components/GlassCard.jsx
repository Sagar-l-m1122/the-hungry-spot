import React from 'react';

const GlassCard = ({ children, className = '', hover = true, onClick }) => {
  return (
    <div
      onClick={onClick}
      className={`glass-card rounded-2xl p-6 ${className} ${
        hover ? 'cursor-pointer' : 'transform-none hover:transform-none hover:shadow-none'
      }`}
    >
      {children}
    </div>
  );
};

export default GlassCard;

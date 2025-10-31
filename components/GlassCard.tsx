import React from 'react';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
}

const GlassCard: React.FC<GlassCardProps> = ({ children, className = '' }) => {
  return (
    <div
      className={`bg-slate-800/40 backdrop-blur-xl border border-slate-700/50 rounded-2xl shadow-lg p-6 md:p-8 ${className}`}
    >
      {children}
    </div>
  );
};

export default GlassCard;

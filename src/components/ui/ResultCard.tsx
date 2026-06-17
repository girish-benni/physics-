
import React from 'react';

interface ResultCardProps {
  label: string;
  value: string;
  isPrimary?: boolean;
  className?: string;
}

export const ResultCard: React.FC<ResultCardProps> = ({ label, value, isPrimary, className }) => {
  return (
    <div className={`p-4 rounded-lg transition-all duration-300 ${
      isPrimary
        ? 'bg-brand-accent/20 border border-brand-accent/50'
        : 'bg-slate-800/50 border border-brand-glass'
    } ${className}`}>
      <p className="text-sm text-brand-muted">{label}</p>
      <p className={`text-xl font-semibold mt-1 truncate ${isPrimary ? 'text-brand-accent' : 'text-slate-100'}`}>
        {value}
      </p>
    </div>
  );
};


import React from 'react';

interface StatBadgeProps {
  label: string;
  value: number;
}

const StatBadge: React.FC<StatBadgeProps> = ({ label, value }) => {
  const getAbbreviation = (l: string) => l.substring(0, 3).toUpperCase();
  
  return (
    <div className="flex flex-col items-center p-2 bg-slate-800/50 rounded-lg border border-slate-700">
      <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">{getAbbreviation(label)}</span>
      <span className="text-xl font-bold text-amber-400">{value}</span>
    </div>
  );
};

export default StatBadge;

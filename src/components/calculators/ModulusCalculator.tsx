import React, { useState } from 'react';
import { ModulusType } from '../../types';
import { MODULUS_TABS } from '../../constants';
import { YoungsModulusCalculator } from './YoungsModulusCalculator';
import { BulkModulusCalculator } from './BulkModulusCalculator';
import { ShearModulusCalculator } from './ShearModulusCalculator';

export const ModulusCalculator: React.FC = () => {
  const [activeModulus, setActiveModulus] = useState<ModulusType>(ModulusType.Youngs);

  const renderActiveCalculator = () => {
    switch (activeModulus) {
      case ModulusType.Youngs:
        return <YoungsModulusCalculator />;
      case ModulusType.Bulk:
        return <BulkModulusCalculator />;
      case ModulusType.Shear:
        return <ShearModulusCalculator />;
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-center p-1 bg-slate-700/50 rounded-lg space-x-1">
        {MODULUS_TABS.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveModulus(tab.id)}
            className={`w-full py-2 px-3 text-sm font-medium rounded-md transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent focus-visible:ring-offset-2 focus-visible:ring-offset-slate-800 ${
              activeModulus === tab.id
                ? 'bg-brand-accent/20 text-brand-accent shadow'
                : 'text-brand-muted hover:bg-brand-glass hover:text-slate-100'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div>
        {renderActiveCalculator()}
      </div>
    </div>
  );
};

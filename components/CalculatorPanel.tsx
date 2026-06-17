
import React, { useState } from 'react';
import { CalculatorTab } from '../types';
import { TABS } from '../constants';
import { ModulusCalculator } from './calculators/ModulusCalculator';
import { SurfaceTensionCalculator } from './calculators/SurfaceTensionCalculator';
import { ViscosityCalculator } from './calculators/ViscosityCalculator';

export const CalculatorPanel: React.FC = () => {
  const [activeTab, setActiveTab] = useState<CalculatorTab>(CalculatorTab.Modulus);

  const renderActiveCalculator = () => {
    switch (activeTab) {
      case CalculatorTab.Modulus:
        return <ModulusCalculator />;
      case CalculatorTab.SurfaceTension:
        return <SurfaceTensionCalculator />;
      case CalculatorTab.Viscosity:
        return <ViscosityCalculator />;
      default:
        return null;
    }
  };

  return (
    <div className="bg-brand-card/70 backdrop-blur-xl border border-brand-glass rounded-2xl shadow-2xl shadow-slate-900/50 overflow-hidden">
      <div className="p-2 bg-slate-900/30">
        <div className="flex space-x-2">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-full py-2.5 px-4 text-sm font-semibold rounded-lg transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent focus-visible:ring-offset-2 focus-visible:ring-offset-slate-800 ${
                activeTab === tab.id
                  ? 'bg-brand-accent/90 text-slate-900 shadow-md'
                  : 'bg-transparent text-brand-muted hover:bg-brand-glass hover:text-slate-100'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>
      <div className="p-6 sm:p-8">
        {renderActiveCalculator()}
      </div>
    </div>
  );
};
import React, { useState } from 'react';
import { CalculatorTab } from '../types';
import { TABS } from '../constants';
import { TabSwitcher } from './ui/TabSwitcher';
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
        <TabSwitcher
          tabs={TABS}
          activeTab={activeTab}
          onTabChange={setActiveTab}
          variant="primary"
        />
      </div>
      <div className="p-6 sm:p-8">
        {renderActiveCalculator()}
      </div>
    </div>
  );
};

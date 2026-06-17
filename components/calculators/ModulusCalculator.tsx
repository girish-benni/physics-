import React, { useState } from 'react';
import { ModulusType } from '../../types';
import { MODULUS_TABS } from '../../constants';
import { TabSwitcher } from '../ui/TabSwitcher';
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
      <TabSwitcher
        tabs={MODULUS_TABS}
        activeTab={activeModulus}
        onTabChange={setActiveModulus}
        variant="secondary"
      />
      <div>
        {renderActiveCalculator()}
      </div>
    </div>
  );
};

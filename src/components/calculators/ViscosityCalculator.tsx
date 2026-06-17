
import React, { useState, useMemo } from 'react';
import { InputWithUnit } from '../ui/InputWithUnit';
import { ResultCard } from '../ui/ResultCard';
import { GeminiFeature } from '../ui/GeminiFeature';
import { formatResult } from '../../utils/formatters';

export const ViscosityCalculator: React.FC = () => {
  const [inputs, setInputs] = useState({
    shearStress: 0,
    shearRate: 0,
    density: 0,
  });

  const handleInputChange = (field: keyof typeof inputs, value: number) => {
    setInputs(prev => ({ ...prev, [field]: value }));
  };

  const { dynamicViscosity, kinematicViscosity } = useMemo(() => {
    const dynamic = inputs.shearRate > 0 ? inputs.shearStress / inputs.shearRate : null;
    const kinematic = (dynamic !== null && inputs.density > 0) ? dynamic / inputs.density : null;
    return { dynamicViscosity: dynamic, kinematicViscosity: kinematic };
  }, [inputs]);

  const conceptPrompt = `Explain Viscosity in simple terms. What is the difference between dynamic and kinematic viscosity? Provide real-world examples of high and low viscosity liquids (e.g., honey vs. water). Use markdown for formatting.`;
  const analysisPrompt = dynamicViscosity !== null && dynamicViscosity > 0 ? `The calculated dynamic viscosity is ${formatResult(dynamicViscosity, 'Pa·s')}. Compare this to water (~0.001 Pa·s) and honey (~10 Pa·s). What does this value suggest about the fluid's resistance to flow?` : '';

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <InputWithUnit label="Shear Stress (τ)" units={{ 'Pa': 1, 'kPa': 1000, 'psi': 6894.76 }} onChange={v => handleInputChange('shearStress', v)} />
        <InputWithUnit label="Shear Rate (du/dy)" units={{ '1/s': 1 }} onChange={v => handleInputChange('shearRate', v)} />
        <div className="md:col-span-2">
          <InputWithUnit label="Density (ρ) (Optional)" units={{ 'kg/m³': 1, 'g/cm³': 1000 }} onChange={v => handleInputChange('density', v)} />
          <p className="text-xs text-brand-muted mt-1">Required for Kinematic Viscosity calculation.</p>
        </div>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <ResultCard label="Dynamic Viscosity (μ)" value={formatResult(dynamicViscosity, 'Pa·s')} isPrimary={true} />
        <ResultCard label="Kinematic Viscosity (ν)" value={formatResult(kinematicViscosity, 'm²/s')} />
      </div>

      <div className="space-y-4">
        <GeminiFeature buttonText="Explain Viscosity" prompt={conceptPrompt} />
        {analysisPrompt && <GeminiFeature buttonText="Analyze My Result" prompt={analysisPrompt} />}
      </div>
    </div>
  );
};


import React, { useState, useMemo } from 'react';
import { InputWithUnit } from '../ui/InputWithUnit';
import { ResultCard } from '../ui/ResultCard';
import { GeminiFeature } from '../ui/GeminiFeature';
import { formatResult } from '../../utils/formatters';

export const SurfaceTensionCalculator: React.FC = () => {
  const [inputs, setInputs] = useState({ force: 0, length: 0 });

  const handleInputChange = (field: keyof typeof inputs, value: number) => {
    setInputs(prev => ({ ...prev, [field]: value }));
  };

  const surfaceTension = useMemo(() => {
    if (inputs.length === 0) return null;
    return inputs.force / inputs.length;
  }, [inputs]);

  const conceptPrompt = `Explain Surface Tension in simple terms. What causes it? Provide a few real-world examples, like water striders or why water forms droplets. Use markdown for formatting.`;
  const analysisPrompt = surfaceTension !== null && surfaceTension > 0 ? `The calculated surface tension is ${formatResult(surfaceTension, 'N/m')}. Compare this value to the surface tension of water (approx. 0.072 N/m at room temperature). Is it higher or lower? What could this imply about the liquid?` : '';

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <InputWithUnit label="Force (F)" units={{ 'N': 1, 'mN': 0.001, 'dyne': 0.00001 }} onChange={v => handleInputChange('force', v)} />
        <InputWithUnit label="Length (L)" units={{ 'm': 1, 'cm': 0.01, 'mm': 0.001 }} onChange={v => handleInputChange('length', v)} />
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <ResultCard label="Surface Tension (γ = F/L)" value={formatResult(surfaceTension, 'N/m')} isPrimary={true} className="sm:col-span-3" />
      </div>

       <div className="mt-4 p-4 bg-slate-800/50 rounded-lg border border-brand-glass">
            <p className="text-sm text-brand-muted">
                <strong className="text-slate-300">Note:</strong> For a film with two surfaces (like a soap bubble frame), the force acts on both surfaces. In such cases, the effective length (L) would be 2 times the physical length of the frame.
            </p>
        </div>

      <div className="space-y-4">
        <GeminiFeature buttonText="Explain Surface Tension" prompt={conceptPrompt} />
        {analysisPrompt && <GeminiFeature buttonText="Analyze My Result" prompt={analysisPrompt} />}
      </div>
    </div>
  );
};

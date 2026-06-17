
import React, { useState, useMemo } from 'react';
import { InputWithUnit } from '../ui/InputWithUnit';
import { ResultCard } from '../ui/ResultCard';
import { GeminiFeature } from '../ui/GeminiFeature';
import { formatResult } from '../../utils/formatters';

export const BulkModulusCalculator: React.FC = () => {
  const [inputs, setInputs] = useState({
    pressureChange: 0,
    initialVolume: 0,
    changeInVolume: 0,
    bulkModulus: 0,
  });

  const [target, setTarget] = useState('bulkModulus');

  const handleInputChange = (field: keyof typeof inputs, value: number) => {
    setInputs(prev => ({ ...prev, [field]: value }));
  };

  const { bulkModulus, pressureChange, initialVolume, changeInVolume, volumetricStrain } = useMemo(() => {
    const { pressureChange, initialVolume, changeInVolume, bulkModulus } = inputs;
    let newP = pressureChange;
    let newV0 = initialVolume;
    let newDV = changeInVolume;
    let newK = bulkModulus;
    let newVolumetricStrain: number | null = null;

    if (initialVolume > 0) newVolumetricStrain = changeInVolume / initialVolume;
    
    // We use absolute value for strain in calculation for simplicity, as pressure increase implies volume decrease.
    const absVolumetricStrain = newVolumetricStrain !== null ? Math.abs(newVolumetricStrain) : null;

    try {
        if (target === 'bulkModulus') {
            if (absVolumetricStrain !== null && absVolumetricStrain > 0) {
                newK = Math.abs(pressureChange) / absVolumetricStrain;
            } else newK = 0;
        } else if (target === 'pressureChange') {
            if (bulkModulus > 0 && absVolumetricStrain !== null) {
                newP = bulkModulus * absVolumetricStrain;
            } else newP = 0;
        } else if (target === 'changeInVolume') {
            if (bulkModulus > 0 && pressureChange !== 0 && initialVolume > 0) {
                newDV = (Math.abs(pressureChange) / bulkModulus) * initialVolume;
                // Reflect volume decrease for pressure increase and vice versa
                newDV = pressureChange > 0 ? -newDV : newDV;
                newVolumetricStrain = newDV / initialVolume;
            } else newDV = 0;
        }
    } catch (e) {
        console.error('Bulk Modulus calculation failed:', e);
        newK = 0;
        newP = 0;
        newDV = 0;
    }

    return {
      bulkModulus: newK,
      pressureChange: newP,
      initialVolume: newV0,
      changeInVolume: newDV,
      volumetricStrain: newVolumetricStrain,
    };
  }, [inputs, target]);

  const conceptPrompt = `Explain Bulk Modulus (K) in simple terms. What does it measure and how does it relate to a material's compressibility? Provide a real-world example, comparing a material with a high bulk modulus (like steel) to one with a low bulk modulus (like water or air). Use markdown for formatting.`;
  const analysisPrompt = bulkModulus > 0 ? `The calculated Bulk Modulus is ${formatResult(bulkModulus, 'Pa')}. What does this value indicate about the material's compressibility? Compare it to the bulk modulus of water (~2.2 GPa) and steel (~160 GPa). What state of matter (solid, liquid, gas) is this material likely to be in?` : '';

  const isCalculating = (field: string) => target === field;
  const isInput = (field: string) => target !== field;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <InputWithUnit label="Pressure Change (ΔP)" units={{ 'Pa': 1, 'kPa': 1e3, 'MPa': 1e6, 'GPa': 1e9, 'psi': 6894.76, 'atm': 101325 }} onChange={v => handleInputChange('pressureChange', v)} isCalculating={isCalculating('pressureChange')} onCalculateClick={() => setTarget('pressureChange')} isInput={isInput('pressureChange')} value={isInput('pressureChange') ? undefined : pressureChange}/>
        <InputWithUnit label="Initial Volume (V₀)" units={{ 'm³': 1, 'L': 0.001, 'cm³': 1e-6, 'ft³': 0.0283168 }} onChange={v => handleInputChange('initialVolume', v)} isCalculating={isCalculating('initialVolume')} onCalculateClick={() => setTarget('initialVolume')} isInput={isInput('initialVolume')} value={isInput('initialVolume') ? undefined : initialVolume}/>
        <InputWithUnit label="Change in Volume (ΔV)" units={{ 'm³': 1, 'L': 0.001, 'cm³': 1e-6, 'ft³': 0.0283168 }} onChange={v => handleInputChange('changeInVolume', v)} isCalculating={isCalculating('changeInVolume')} onCalculateClick={() => setTarget('changeInVolume')} isInput={isInput('changeInVolume')} value={isInput('changeInVolume') ? undefined : changeInVolume} />
        <InputWithUnit label="Bulk Modulus (K)" units={{ 'Pa': 1, 'kPa': 1e3, 'MPa': 1e6, 'GPa': 1e9, 'psi': 6894.76 }} onChange={v => handleInputChange('bulkModulus', v)} isCalculating={isCalculating('bulkModulus')} onCalculateClick={() => setTarget('bulkModulus')} isInput={isInput('bulkModulus')} value={isInput('bulkModulus') ? undefined : bulkModulus}/>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <ResultCard label="Volumetric Strain (ΔV/V₀)" value={formatResult(volumetricStrain, '(unitless)')} />
        <ResultCard label="Bulk Modulus (K)" value={formatResult(bulkModulus, 'Pa')} isPrimary={isCalculating('bulkModulus')} />
      </div>
       <div className="mt-2 p-4 bg-slate-800/50 rounded-lg border border-brand-glass">
            <p className="text-sm text-brand-muted">
                <strong className="text-slate-300">Note:</strong> Bulk modulus is a measure of a substance's resistance to uniform compression. A positive pressure change (compression) should result in a negative volume change.
            </p>
        </div>

      <div className="space-y-4">
        <GeminiFeature buttonText="Explain Bulk Modulus" prompt={conceptPrompt} />
        {analysisPrompt && <GeminiFeature buttonText="Analyze My Result" prompt={analysisPrompt} />}
      </div>
    </div>
  );
};

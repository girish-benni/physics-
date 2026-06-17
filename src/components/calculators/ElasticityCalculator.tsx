
import React, { useState, useMemo } from 'react';
import { InputWithUnit } from '../ui/InputWithUnit';
import { ResultCard } from '../ui/ResultCard';
import { GeminiFeature } from '../ui/GeminiFeature';
import { formatResult } from '../../utils/formatters';
// Fix: Renamed ELASTICITY_MATERIALS to YOUNGS_MODULUS_MATERIALS to match the export in constants.ts.
import { YOUNGS_MODULUS_MATERIALS } from '../../constants';
import type { MaterialPreset } from '../../types';

export const ElasticityCalculator: React.FC = () => {
  const [inputs, setInputs] = useState({
    force: 0,
    area: 0,
    initialLength: 0,
    deltaLength: 0,
    youngsModulus: 0,
  });

  const [target, setTarget] = useState('youngsModulus');

  const handleInputChange = (field: keyof typeof inputs, value: number) => {
    setInputs(prev => ({ ...prev, [field]: value }));
  };

  const handleMaterialChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedModulus = parseFloat(e.target.value);
    if(selectedModulus > 0) {
        handleInputChange('youngsModulus', selectedModulus * 1e9); // convert GPa to Pa
        setTarget('deltaLength'); // A common use case
    }
  }

  const { stress, strain, youngsModulus, force, area, initialLength, deltaLength } = useMemo(() => {
    const { force, area, initialLength, deltaLength, youngsModulus } = inputs;
    let newStress: number | null = null;
    let newStrain: number | null = null;
    let newE = youngsModulus;
    let newF = force;
    let newA = area;
    let newL0 = initialLength;
    let newDL = deltaLength;

    if (area > 0) newStress = force / area;
    if (initialLength > 0) newStrain = deltaLength / initialLength;

    try {
        if (target === 'youngsModulus') {
            if (newStress !== null && newStrain !== null && newStrain !== 0) {
                newE = newStress / newStrain;
            } else newE = 0;
        } else if (target === 'force') {
            if (youngsModulus > 0 && newStrain !== null && area > 0) {
                newF = youngsModulus * newStrain * area;
                newStress = newF / area;
            } else newF = 0;
        } else if (target === 'deltaLength') {
            if (youngsModulus > 0 && newStress !== null && initialLength > 0) {
                newDL = (newStress / youngsModulus) * initialLength;
                newStrain = newDL / initialLength;
            } else newDL = 0;
        }
    } catch (e) {
        console.error('Elasticity calculation failed:', e);
        newE = 0;
        newF = 0;
        newDL = 0;
    }


    return {
      stress: newStress,
      strain: newStrain,
      youngsModulus: newE,
      force: newF,
      area: newA,
      initialLength: newL0,
      deltaLength: newDL
    };
  }, [inputs, target]);

  const conceptPrompt = `Explain Young's Modulus (Elasticity) in simple terms. What does it measure? Provide a real-world example, like for steel vs. rubber. Use markdown for formatting.`;
  const analysisPrompt = youngsModulus > 0 ? `The calculated Young's Modulus is ${formatResult(youngsModulus, 'Pa')}. What kind of material might this be? What does this value imply about the material's stiffness and behavior under load?` : '';

  const isCalculating = (field: string) => target === field;
  const isInput = (field: string) => target !== field;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="col-span-1 md:col-span-2">
            <label htmlFor="material-select" className="block text-sm font-medium text-brand-muted mb-1">Material Preset</label>
            <select
                id="material-select"
                onChange={handleMaterialChange}
                className="w-full bg-slate-700/50 border border-brand-glass rounded-md shadow-sm py-2 px-3 text-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-accent"
            >
                {YOUNGS_MODULUS_MATERIALS.map(m => <option key={m.name} value={m.youngsModulus}>{m.name} ({m.youngsModulus > 0 ? `${m.youngsModulus} GPa` : '---'})</option>)}
            </select>
        </div>
        
        <InputWithUnit label="Force (F)" units={{ 'N': 1, 'kN': 1000, 'lbf': 4.44822 }} onChange={v => handleInputChange('force', v)} isCalculating={isCalculating('force')} onCalculateClick={() => setTarget('force')} isInput={isInput('force')} value={isInput('force') ? undefined : force}/>
        <InputWithUnit label="Cross-sectional Area (A)" units={{ 'm²': 1, 'cm²': 0.0001, 'mm²': 0.000001, 'in²': 0.00064516 }} onChange={v => handleInputChange('area', v)} isCalculating={isCalculating('area')} onCalculateClick={() => setTarget('area')} isInput={isInput('area')} value={isInput('area') ? undefined : area} />
        <InputWithUnit label="Original Length (L₀)" units={{ 'm': 1, 'cm': 0.01, 'mm': 0.001, 'ft': 0.3048, 'in': 0.0254 }} onChange={v => handleInputChange('initialLength', v)} isCalculating={isCalculating('initialLength')} onCalculateClick={() => setTarget('initialLength')} isInput={isInput('initialLength')} value={isInput('initialLength') ? undefined : initialLength}/>
        <InputWithUnit label="Change in Length (ΔL)" units={{ 'm': 1, 'cm': 0.01, 'mm': 0.001, 'in': 0.0254 }} onChange={v => handleInputChange('deltaLength', v)} isCalculating={isCalculating('deltaLength')} onCalculateClick={() => setTarget('deltaLength')} isInput={isInput('deltaLength')} value={isInput('deltaLength') ? undefined : deltaLength} />
        <InputWithUnit label="Young's Modulus (E)" units={{ 'Pa': 1, 'kPa': 1e3, 'MPa': 1e6, 'GPa': 1e9, 'psi': 6894.76 }} onChange={v => handleInputChange('youngsModulus', v)} isCalculating={isCalculating('youngsModulus')} onCalculateClick={() => setTarget('youngsModulus')} isInput={isInput('youngsModulus')} value={isInput('youngsModulus') ? undefined : youngsModulus}/>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <ResultCard label="Stress (σ = F/A)" value={formatResult(stress, 'Pa')} />
        <ResultCard label="Strain (ε = ΔL/L₀)" value={formatResult(strain, '(unitless)')} />
        <ResultCard label="Young's Modulus (E)" value={formatResult(youngsModulus, 'Pa')} isPrimary={isCalculating('youngsModulus')} />
      </div>

      <div className="space-y-4">
        <GeminiFeature buttonText="Explain Elasticity" prompt={conceptPrompt} />
        {analysisPrompt && <GeminiFeature buttonText="Analyze My Result" prompt={analysisPrompt} />}
      </div>
    </div>
  );
};

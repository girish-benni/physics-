import React, { useState, useMemo } from 'react';
import { InputWithUnit } from '../ui/InputWithUnit';
import { ResultCard } from '../ui/ResultCard';
import { GeminiFeature } from '../ui/GeminiFeature';
import { formatResult } from '../../utils/formatters';

export const ShearModulusCalculator: React.FC = () => {
  const [inputs, setInputs] = useState({
    shearForce: 0,
    area: 0,
    height: 0,
    deformation: 0,
    shearModulus: 0,
  });

  const [target, setTarget] = useState('shearModulus');

  const handleInputChange = (field: keyof typeof inputs, value: number) => {
    setInputs(prev => ({ ...prev, [field]: value }));
  };

  const { shearStress, shearStrain, shearModulus, shearForce, area, height, deformation } = useMemo(() => {
    const { shearForce, area, height, deformation, shearModulus } = inputs;
    let newStress: number | null = null;
    let newStrain: number | null = null;
    let newG = shearModulus;
    let newF = shearForce;
    let newA = area;
    let newH = height;
    let newDX = deformation;

    if (area > 0) newStress = shearForce / area;
    if (height > 0) newStrain = deformation / height;

    try {
        if (target === 'shearModulus') {
            if (newStress !== null && newStrain !== null && newStrain !== 0) {
                newG = newStress / newStrain;
            } else newG = 0;
        } else if (target === 'shearForce') {
            if (shearModulus > 0 && newStrain !== null && area > 0) {
                newF = shearModulus * newStrain * area;
                newStress = newF / area;
            } else newF = 0;
        } else if (target === 'deformation') {
            if (shearModulus > 0 && newStress !== null && height > 0) {
                newDX = (newStress / shearModulus) * height;
                newStrain = newDX / height;
            } else newDX = 0;
        }
    } catch (e) {
        console.error('Shear Modulus calculation failed:', e);
        newG = 0;
        newF = 0;
        newDX = 0;
    }


    return {
      shearStress: newStress,
      shearStrain: newStrain,
      shearModulus: newG,
      shearForce: newF,
      area: newA,
      height: newH,
      deformation: newDX
    };
  }, [inputs, target]);

  const conceptPrompt = `Explain Shear Modulus (Modulus of Rigidity, G) in simple terms. What does it measure and how does it differ from Young's Modulus? Provide a real-world example, like twisting a metal rod or pushing the top of a book sideways. Use markdown for formatting.`;
  const analysisPrompt = shearModulus > 0 ? `The calculated Shear Modulus is ${formatResult(shearModulus, 'Pa')}. Compare this to steel (~80 GPa) and rubber (~0.001 GPa). What does this value imply about the material's rigidity and its resistance to shape distortion?` : '';

  const isCalculating = (field: string) => target === field;
  const isInput = (field: string) => target !== field;

  return (
    <div className="space-y-6 pt-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <InputWithUnit label="Shear Force (F)" units={{ 'N': 1, 'kN': 1000, 'lbf': 4.44822 }} onChange={v => handleInputChange('shearForce', v)} isCalculating={isCalculating('shearForce')} onCalculateClick={() => setTarget('shearForce')} isInput={isInput('shearForce')} value={isInput('shearForce') ? undefined : shearForce}/>
        <InputWithUnit label="Area (A)" units={{ 'm²': 1, 'cm²': 0.0001, 'mm²': 0.000001, 'in²': 0.00064516 }} onChange={v => handleInputChange('area', v)} isCalculating={isCalculating('area')} onCalculateClick={() => setTarget('area')} isInput={isInput('area')} value={isInput('area') ? undefined : area} />
        <InputWithUnit label="Height (L)" units={{ 'm': 1, 'cm': 0.01, 'mm': 0.001, 'ft': 0.3048, 'in': 0.0254 }} onChange={v => handleInputChange('height', v)} isCalculating={isCalculating('height')} onCalculateClick={() => setTarget('height')} isInput={isInput('height')} value={isInput('height') ? undefined : height}/>
        <InputWithUnit label="Deformation (Δx)" units={{ 'm': 1, 'cm': 0.01, 'mm': 0.001, 'in': 0.0254 }} onChange={v => handleInputChange('deformation', v)} isCalculating={isCalculating('deformation')} onCalculateClick={() => setTarget('deformation')} isInput={isInput('deformation')} value={isInput('deformation') ? undefined : deformation} />
        <InputWithUnit label="Shear Modulus (G)" units={{ 'Pa': 1, 'kPa': 1e3, 'MPa': 1e6, 'GPa': 1e9, 'psi': 6894.76 }} onChange={v => handleInputChange('shearModulus', v)} isCalculating={isCalculating('shearModulus')} onCalculateClick={() => setTarget('shearModulus')} isInput={isInput('shearModulus')} value={isInput('shearModulus') ? undefined : shearModulus}/>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <ResultCard label="Shear Stress (τ = F/A)" value={formatResult(shearStress, 'Pa')} />
        <ResultCard label="Shear Strain (γ = Δx/L)" value={formatResult(shearStrain, '(unitless)')} />
        <ResultCard label="Shear Modulus (G)" value={formatResult(shearModulus, 'Pa')} isPrimary={isCalculating('shearModulus')} />
      </div>

      <div className="space-y-4">
        <GeminiFeature buttonText="Explain Shear Modulus" prompt={conceptPrompt} />
        {analysisPrompt && <GeminiFeature buttonText="Analyze My Result" prompt={analysisPrompt} />}
      </div>
    </div>
  );
};
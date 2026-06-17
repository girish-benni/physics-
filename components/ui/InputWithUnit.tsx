import React, { useState, useEffect } from 'react';
import type { UnitOption } from '../../types';
import { formatResult } from '../../utils/formatters';

interface InputWithUnitProps {
  label: string;
  units: Record<string, number | UnitOption>;
  onChange: (valueInBaseUnit: number) => void;
  isCalculating?: boolean;
  onCalculateClick?: () => void;
  isInput?: boolean;
  value?: number;
}

const CalculateIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M6 2a2 2 0 00-2 2v12a2 2 0 002 2h8a2 2 0 002-2V4a2 2 0 00-2-2H6zm1 2a1 1 0 000 2h6a1 1 0 100-2H7zM6 7a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z" clipRule="evenodd" />
    </svg>
);


export const InputWithUnit: React.FC<InputWithUnitProps> = ({ label, units, onChange, isCalculating, onCalculateClick, isInput, value }) => {
  const [inputValue, setInputValue] = useState('');
  const unitKeys = Object.keys(units);
  const [selectedUnit, setSelectedUnit] = useState(unitKeys[0]);

  useEffect(() => {
    if (!isInput && value !== undefined) {
      // Fix: Use a type-safe way to get the conversion factor.
      const unitDef = units[selectedUnit];
      const factor = typeof unitDef === 'number' ? unitDef : unitDef.factor;
      const displayValue = value / factor;
      setInputValue(displayValue.toPrecision(5));
    }
  }, [value, isInput, selectedUnit, units]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawValue = e.target.value;
    setInputValue(rawValue);
    const numValue = parseFloat(rawValue);
    if (!isNaN(numValue)) {
      // Fix: Use a type-safe way to get the conversion factor.
      const unitDef = units[selectedUnit];
      const factor = typeof unitDef === 'number' ? unitDef : unitDef.factor;
      onChange(numValue * factor);
    } else {
      onChange(0);
    }
  };

  const handleUnitChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newUnit = e.target.value;
    setSelectedUnit(newUnit);
    const numValue = parseFloat(inputValue);
    if (!isNaN(numValue)) {
      // Fix: Use a type-safe way to get the conversion factor.
      const unitDef = units[newUnit];
      const factor = typeof unitDef === 'number' ? unitDef : unitDef.factor;
      onChange(numValue * factor);
    } else {
        onChange(0);
    }
  };
  
  // Fix: The original `typeof val === 'object'` check was not specific enough for TypeScript to infer the type as UnitOption.
  // By checking for `typeof val === 'number'`, we ensure the else branch correctly infers `val` as `UnitOption`.
  const formattedUnits = Object.entries(units).map(([key, val]) => ({
      key,
      label: typeof val === 'number' ? key : (val as UnitOption).label,
  }));

  return (
    <div>
      <label className="block text-sm font-medium text-brand-muted mb-1">{label}</label>
      <div className="flex items-center group">
        <div className="relative flex-grow">
          <input
            type="number"
            value={inputValue}
            onChange={handleInputChange}
            disabled={isCalculating}
            className={`w-full bg-slate-700/50 border border-brand-glass rounded-l-md shadow-sm py-2 px-3 text-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-accent focus:z-10 disabled:bg-slate-800/60 disabled:text-brand-muted disabled:cursor-not-allowed transition-colors`}
            placeholder="0.0"
          />
        </div>
        {unitKeys.length > 1 ? (
          <select
            value={selectedUnit}
            onChange={handleUnitChange}
            className="bg-slate-800/70 border-y border-r border-brand-glass text-slate-300 py-2 pl-3 pr-8 rounded-r-md appearance-none focus:outline-none focus:ring-2 focus:ring-brand-accent focus:z-10 h-full"
          >
            {formattedUnits.map(u => (
                <option key={u.key} value={u.key}>{u.label}</option>
            ))}
          </select>
        ) : (
            <span className="bg-slate-800/70 border-y border-r border-brand-glass text-slate-300 py-2 px-4 rounded-r-md h-full flex items-center">{formattedUnits[0]?.label}</span>
        )}
        {onCalculateClick && (
            <button 
                onClick={onCalculateClick} 
                disabled={isCalculating}
                title={`Calculate ${label}`}
                className="ml-2 px-2.5 py-2.5 bg-slate-700/50 border border-brand-glass rounded-md text-brand-muted hover:bg-brand-accent/20 hover:text-brand-accent transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-brand-accent">
                <CalculateIcon />
            </button>
        )}
      </div>
    </div>
  );
};

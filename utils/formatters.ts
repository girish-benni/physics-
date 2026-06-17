import type { UnitOption } from '../types';

export const getUnitFactor = (unitDef: number | UnitOption): number =>
  typeof unitDef === 'number' ? unitDef : unitDef.factor;

export const formatResult = (value: number | null | undefined, unit: string): string => {
  if (value === null || value === undefined || isNaN(value) || !isFinite(value)) {
    return '---';
  }
  
  const absValue = Math.abs(value);
  
  if (absValue === 0) {
    return `0 ${unit}`;
  }
  
  if (absValue >= 1e6 || absValue < 1e-3) {
    return `${value.toExponential(4)} ${unit}`;
  }
  
  return `${value.toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 4,
  })} ${unit}`;
};

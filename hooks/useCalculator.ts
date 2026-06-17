import { useState, useCallback } from 'react';

interface UseCalculatorReturn<T extends Record<string, number>> {
  inputs: T;
  target: keyof T & string;
  setTarget: (target: keyof T & string) => void;
  handleInputChange: (field: keyof T, value: number) => void;
  isCalculating: (field: string) => boolean;
  isInput: (field: string) => boolean;
}

export function useCalculator<T extends Record<string, number>>(
  initialInputs: T,
  defaultTarget: keyof T & string,
): UseCalculatorReturn<T> {
  const [inputs, setInputs] = useState<T>(initialInputs);
  const [target, setTarget] = useState<keyof T & string>(defaultTarget);

  const handleInputChange = useCallback((field: keyof T, value: number) => {
    setInputs(prev => ({ ...prev, [field]: value }));
  }, []);

  const isCalculating = useCallback((field: string) => target === field, [target]);
  const isInput = useCallback((field: string) => target !== field, [target]);

  return { inputs, target, setTarget, handleInputChange, isCalculating, isInput };
}

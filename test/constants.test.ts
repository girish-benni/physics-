import { describe, it, expect } from 'vitest';
import { TABS, MODULUS_TABS, YOUNGS_MODULUS_MATERIALS } from '../constants';
import { CalculatorTab, ModulusType } from '../types';

describe('TABS', () => {
  it('contains exactly 3 calculator tabs', () => {
    expect(TABS).toHaveLength(3);
  });

  it('includes modulus, surface tension, and viscosity', () => {
    const ids = TABS.map((t) => t.id);
    expect(ids).toContain(CalculatorTab.Modulus);
    expect(ids).toContain(CalculatorTab.SurfaceTension);
    expect(ids).toContain(CalculatorTab.Viscosity);
  });

  it('each tab has a non-empty label', () => {
    TABS.forEach((tab) => {
      expect(tab.label.length).toBeGreaterThan(0);
    });
  });
});

describe('MODULUS_TABS', () => {
  it('contains exactly 3 modulus types', () => {
    expect(MODULUS_TABS).toHaveLength(3);
  });

  it('includes Youngs, Bulk, and Shear', () => {
    const ids = MODULUS_TABS.map((t) => t.id);
    expect(ids).toContain(ModulusType.Youngs);
    expect(ids).toContain(ModulusType.Bulk);
    expect(ids).toContain(ModulusType.Shear);
  });
});

describe('YOUNGS_MODULUS_MATERIALS', () => {
  it('has at least 2 entries (placeholder + at least one material)', () => {
    expect(YOUNGS_MODULUS_MATERIALS.length).toBeGreaterThanOrEqual(2);
  });

  it('first entry is a placeholder with youngsModulus=0', () => {
    expect(YOUNGS_MODULUS_MATERIALS[0].youngsModulus).toBe(0);
  });

  it('all real materials have positive youngsModulus', () => {
    YOUNGS_MODULUS_MATERIALS.slice(1).forEach((m) => {
      expect(m.youngsModulus).toBeGreaterThan(0);
    });
  });

  it('each material has a non-empty name', () => {
    YOUNGS_MODULUS_MATERIALS.forEach((m) => {
      expect(m.name.length).toBeGreaterThan(0);
    });
  });

  it('contains common materials: Steel, Aluminum, Copper', () => {
    const names = YOUNGS_MODULUS_MATERIALS.map((m) => m.name);
    expect(names).toContain('Steel');
    expect(names).toContain('Aluminum');
    expect(names).toContain('Copper');
  });

  it('Steel has youngsModulus of 200 GPa', () => {
    const steel = YOUNGS_MODULUS_MATERIALS.find((m) => m.name === 'Steel');
    expect(steel?.youngsModulus).toBe(200);
  });

  it('Diamond has the highest youngsModulus', () => {
    const max = Math.max(
      ...YOUNGS_MODULUS_MATERIALS.map((m) => m.youngsModulus)
    );
    const diamond = YOUNGS_MODULUS_MATERIALS.find(
      (m) => m.name === 'Diamond'
    );
    expect(diamond?.youngsModulus).toBe(max);
  });

  it('has no duplicate material names', () => {
    const names = YOUNGS_MODULUS_MATERIALS.map((m) => m.name);
    expect(new Set(names).size).toBe(names.length);
  });
});

import { describe, it, expect } from 'vitest';
import {
  calculateYoungsModulus,
  calculateBulkModulus,
  calculateShearModulus,
  calculateSurfaceTension,
  calculateViscosity,
} from '../utils/calculations';

describe('calculateSurfaceTension', () => {
  it('returns null when length is 0', () => {
    expect(calculateSurfaceTension(10, 0)).toBeNull();
  });

  it('calculates γ = F / L', () => {
    expect(calculateSurfaceTension(0.072, 1)).toBeCloseTo(0.072);
  });

  it('handles negative force', () => {
    expect(calculateSurfaceTension(-5, 2)).toBeCloseTo(-2.5);
  });

  it('calculates with small values (milliNewtons, millimeters)', () => {
    // 1 mN over 0.01 m → 0.1 N/m
    expect(calculateSurfaceTension(0.001, 0.01)).toBeCloseTo(0.1);
  });

  it('returns 0 when force is 0', () => {
    expect(calculateSurfaceTension(0, 5)).toBe(0);
  });
});

describe('calculateViscosity', () => {
  it('returns null for both when shearRate is 0', () => {
    const result = calculateViscosity(100, 0, 1000);
    expect(result.dynamicViscosity).toBeNull();
    expect(result.kinematicViscosity).toBeNull();
  });

  it('calculates dynamic viscosity μ = τ / (du/dy)', () => {
    const result = calculateViscosity(100, 50, 0);
    expect(result.dynamicViscosity).toBeCloseTo(2);
    expect(result.kinematicViscosity).toBeNull();
  });

  it('calculates kinematic viscosity ν = μ / ρ', () => {
    const result = calculateViscosity(100, 50, 500);
    expect(result.dynamicViscosity).toBeCloseTo(2);
    expect(result.kinematicViscosity).toBeCloseTo(0.004);
  });

  it('returns null kinematic when density is 0', () => {
    const result = calculateViscosity(10, 5, 0);
    expect(result.dynamicViscosity).toBeCloseTo(2);
    expect(result.kinematicViscosity).toBeNull();
  });

  it('handles water-like values (~0.001 Pa·s)', () => {
    // water: τ=0.01 Pa, du/dy=10 1/s → μ = 0.001 Pa·s
    const result = calculateViscosity(0.01, 10, 1000);
    expect(result.dynamicViscosity).toBeCloseTo(0.001);
    expect(result.kinematicViscosity).toBeCloseTo(1e-6);
  });
});

describe('calculateYoungsModulus', () => {
  const baseInputs = {
    force: 1000,
    area: 0.01,
    initialLength: 2,
    deltaLength: 0.001,
    youngsModulus: 0,
  };

  describe('target = youngsModulus', () => {
    it('calculates E = stress / strain', () => {
      const result = calculateYoungsModulus(baseInputs, 'youngsModulus');
      // stress = 1000/0.01 = 100000 Pa, strain = 0.001/2 = 0.0005
      // E = 100000 / 0.0005 = 200,000,000 Pa = 200 MPa
      expect(result.youngsModulus).toBeCloseTo(200000000);
      expect(result.stress).toBeCloseTo(100000);
      expect(result.strain).toBeCloseTo(0.0005);
    });

    it('returns E=0 when area is 0 (no stress)', () => {
      const result = calculateYoungsModulus(
        { ...baseInputs, area: 0 },
        'youngsModulus'
      );
      expect(result.youngsModulus).toBe(0);
      expect(result.stress).toBeNull();
    });

    it('returns E=0 when initialLength is 0 (no strain)', () => {
      const result = calculateYoungsModulus(
        { ...baseInputs, initialLength: 0 },
        'youngsModulus'
      );
      expect(result.youngsModulus).toBe(0);
      expect(result.strain).toBeNull();
    });

    it('returns E=0 when deltaLength is 0 (strain=0)', () => {
      const result = calculateYoungsModulus(
        { ...baseInputs, deltaLength: 0 },
        'youngsModulus'
      );
      expect(result.youngsModulus).toBe(0);
    });
  });

  describe('target = force', () => {
    it('calculates F = E * strain * A', () => {
      const inputs = {
        force: 0,
        area: 0.01,
        initialLength: 2,
        deltaLength: 0.001,
        youngsModulus: 200e9,
      };
      const result = calculateYoungsModulus(inputs, 'force');
      // strain = 0.001/2 = 0.0005
      // F = 200e9 * 0.0005 * 0.01 = 1,000,000 N
      expect(result.force).toBeCloseTo(1000000);
    });

    it('returns F=0 when youngsModulus is 0', () => {
      const result = calculateYoungsModulus(
        { ...baseInputs, youngsModulus: 0 },
        'force'
      );
      expect(result.force).toBe(0);
    });

    it('returns F=0 when area is 0', () => {
      const inputs = { ...baseInputs, area: 0, youngsModulus: 200e9 };
      const result = calculateYoungsModulus(inputs, 'force');
      expect(result.force).toBe(0);
    });
  });

  describe('target = deltaLength', () => {
    it('calculates ΔL = (stress / E) * L₀', () => {
      const inputs = {
        force: 1000,
        area: 0.01,
        initialLength: 2,
        deltaLength: 0,
        youngsModulus: 200e6,
      };
      const result = calculateYoungsModulus(inputs, 'deltaLength');
      // stress = 1000/0.01 = 100000 Pa
      // ΔL = (100000/200e6) * 2 = 0.001 m
      expect(result.deltaLength).toBeCloseTo(0.001);
    });

    it('returns ΔL=0 when youngsModulus is 0', () => {
      const result = calculateYoungsModulus(baseInputs, 'deltaLength');
      expect(result.deltaLength).toBe(0);
    });

    it('returns ΔL=0 when initialLength is 0', () => {
      const inputs = {
        ...baseInputs,
        initialLength: 0,
        youngsModulus: 200e9,
      };
      const result = calculateYoungsModulus(inputs, 'deltaLength');
      expect(result.deltaLength).toBe(0);
    });
  });

  describe('steel material preset', () => {
    it('matches expected steel Young\'s modulus (~200 GPa)', () => {
      // Steel rod: 10kN force, 1cm² area, 1m length
      const inputs = {
        force: 10000,
        area: 0.0001,
        initialLength: 1,
        deltaLength: 0.0005,
        youngsModulus: 0,
      };
      const result = calculateYoungsModulus(inputs, 'youngsModulus');
      // stress = 10000/0.0001 = 100 MPa
      // strain = 0.0005/1 = 0.0005
      // E = 100e6 / 0.0005 = 200 GPa
      expect(result.youngsModulus).toBeCloseTo(200e9);
    });
  });
});

describe('calculateBulkModulus', () => {
  const baseInputs = {
    pressureChange: 1e6,
    initialVolume: 1,
    changeInVolume: -0.001,
    bulkModulus: 0,
  };

  describe('target = bulkModulus', () => {
    it('calculates K = |ΔP| / |ΔV/V₀|', () => {
      const result = calculateBulkModulus(baseInputs, 'bulkModulus');
      // volumetric strain = -0.001/1 = -0.001, abs = 0.001
      // K = 1e6 / 0.001 = 1e9 Pa = 1 GPa
      expect(result.bulkModulus).toBeCloseTo(1e9);
    });

    it('returns K=0 when initialVolume is 0', () => {
      const result = calculateBulkModulus(
        { ...baseInputs, initialVolume: 0 },
        'bulkModulus'
      );
      expect(result.bulkModulus).toBe(0);
    });

    it('returns K=0 when changeInVolume is 0', () => {
      const result = calculateBulkModulus(
        { ...baseInputs, changeInVolume: 0 },
        'bulkModulus'
      );
      expect(result.bulkModulus).toBe(0);
    });

    it('handles negative pressure change', () => {
      const inputs = { ...baseInputs, pressureChange: -1e6 };
      const result = calculateBulkModulus(inputs, 'bulkModulus');
      expect(result.bulkModulus).toBeCloseTo(1e9);
    });
  });

  describe('target = pressureChange', () => {
    it('calculates ΔP = K * |ΔV/V₀|', () => {
      const inputs = {
        pressureChange: 0,
        initialVolume: 1,
        changeInVolume: -0.001,
        bulkModulus: 2.2e9,
      };
      const result = calculateBulkModulus(inputs, 'pressureChange');
      // |ΔV/V₀| = 0.001, ΔP = 2.2e9 * 0.001 = 2.2e6 Pa
      expect(result.pressureChange).toBeCloseTo(2.2e6);
    });

    it('returns ΔP=0 when bulkModulus is 0', () => {
      const inputs = { ...baseInputs, bulkModulus: 0 };
      const result = calculateBulkModulus(inputs, 'pressureChange');
      expect(result.pressureChange).toBe(0);
    });
  });

  describe('target = changeInVolume', () => {
    it('calculates ΔV with correct sign (positive pressure → negative ΔV)', () => {
      const inputs = {
        pressureChange: 1e6,
        initialVolume: 1,
        changeInVolume: 0,
        bulkModulus: 1e9,
      };
      const result = calculateBulkModulus(inputs, 'changeInVolume');
      // |ΔV| = (1e6/1e9)*1 = 0.001
      // positive pressure → negative ΔV
      expect(result.changeInVolume).toBeCloseTo(-0.001);
    });

    it('negative pressure → positive ΔV (expansion)', () => {
      const inputs = {
        pressureChange: -1e6,
        initialVolume: 1,
        changeInVolume: 0,
        bulkModulus: 1e9,
      };
      const result = calculateBulkModulus(inputs, 'changeInVolume');
      expect(result.changeInVolume).toBeCloseTo(0.001);
    });

    it('returns ΔV=0 when bulkModulus is 0', () => {
      const inputs = { ...baseInputs, bulkModulus: 0 };
      const result = calculateBulkModulus(inputs, 'changeInVolume');
      expect(result.changeInVolume).toBe(0);
    });

    it('returns ΔV=0 when pressureChange is 0', () => {
      const inputs = {
        pressureChange: 0,
        initialVolume: 1,
        changeInVolume: 0,
        bulkModulus: 1e9,
      };
      const result = calculateBulkModulus(inputs, 'changeInVolume');
      expect(result.changeInVolume).toBe(0);
    });
  });

  describe('water bulk modulus (~2.2 GPa)', () => {
    it('produces correct volumetric strain for water under 1 atm', () => {
      const inputs = {
        pressureChange: 101325,
        initialVolume: 1,
        changeInVolume: 0,
        bulkModulus: 2.2e9,
      };
      const result = calculateBulkModulus(inputs, 'changeInVolume');
      // ΔV = -(101325/2.2e9)*1 ≈ -4.6e-5 m³
      expect(result.changeInVolume).toBeCloseTo(-4.605e-5, 7);
    });
  });
});

describe('calculateShearModulus', () => {
  const baseInputs = {
    shearForce: 500,
    area: 0.01,
    height: 0.1,
    deformation: 0.00001,
    shearModulus: 0,
  };

  describe('target = shearModulus', () => {
    it('calculates G = shearStress / shearStrain', () => {
      const result = calculateShearModulus(baseInputs, 'shearModulus');
      // stress = 500/0.01 = 50000 Pa
      // strain = 0.00001/0.1 = 0.0001
      // G = 50000/0.0001 = 500,000,000 Pa = 500 MPa
      expect(result.shearModulus).toBeCloseTo(500e6);
      expect(result.shearStress).toBeCloseTo(50000);
      expect(result.shearStrain).toBeCloseTo(0.0001);
    });

    it('returns G=0 when area is 0', () => {
      const result = calculateShearModulus(
        { ...baseInputs, area: 0 },
        'shearModulus'
      );
      expect(result.shearModulus).toBe(0);
    });

    it('returns G=0 when height is 0', () => {
      const result = calculateShearModulus(
        { ...baseInputs, height: 0 },
        'shearModulus'
      );
      expect(result.shearModulus).toBe(0);
    });

    it('returns G=0 when deformation is 0', () => {
      const result = calculateShearModulus(
        { ...baseInputs, deformation: 0 },
        'shearModulus'
      );
      expect(result.shearModulus).toBe(0);
    });
  });

  describe('target = shearForce', () => {
    it('calculates F = G * strain * A', () => {
      const inputs = {
        shearForce: 0,
        area: 0.01,
        height: 0.1,
        deformation: 0.00001,
        shearModulus: 80e9,
      };
      const result = calculateShearModulus(inputs, 'shearForce');
      // strain = 0.00001/0.1 = 0.0001
      // F = 80e9 * 0.0001 * 0.01 = 80,000 N
      expect(result.shearForce).toBeCloseTo(80000);
    });

    it('returns F=0 when shearModulus is 0', () => {
      const result = calculateShearModulus(baseInputs, 'shearForce');
      expect(result.shearForce).toBe(0);
    });
  });

  describe('target = deformation', () => {
    it('calculates Δx = (stress / G) * height', () => {
      const inputs = {
        shearForce: 1000,
        area: 0.01,
        height: 0.1,
        deformation: 0,
        shearModulus: 80e9,
      };
      const result = calculateShearModulus(inputs, 'deformation');
      // stress = 1000/0.01 = 100000 Pa
      // Δx = (100000/80e9) * 0.1 = 1.25e-7 m
      expect(result.deformation).toBeCloseTo(1.25e-7);
    });

    it('returns Δx=0 when shearModulus is 0', () => {
      const result = calculateShearModulus(baseInputs, 'deformation');
      expect(result.deformation).toBe(0);
    });

    it('returns Δx=0 when height is 0', () => {
      const inputs = {
        ...baseInputs,
        height: 0,
        shearModulus: 80e9,
      };
      const result = calculateShearModulus(inputs, 'deformation');
      expect(result.deformation).toBe(0);
    });
  });
});

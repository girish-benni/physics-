
export enum CalculatorTab {
  Modulus = 'modulus',
  SurfaceTension = 'surfaceTension',
  Viscosity = 'viscosity',
}

export enum ModulusType {
  Youngs = 'youngs',
  Bulk = 'bulk',
  Shear = 'shear',
}

export type UnitOption = {
  label: string;
  factor: number; // Conversion factor to base SI unit
};

export type MaterialPreset = {
  name: string;
  youngsModulus: number; // In GPa
};
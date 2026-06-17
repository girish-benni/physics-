
import { CalculatorTab, MaterialPreset, ModulusType } from './types';

export const TABS = [
  { id: CalculatorTab.Modulus, label: "Modulus of Elasticity" },
  { id: CalculatorTab.SurfaceTension, label: 'Surface Tension' },
  { id: CalculatorTab.Viscosity, label: 'Viscosity' },
];

export const MODULUS_TABS = [
  { id: ModulusType.Youngs, label: "Young's" },
  { id: ModulusType.Bulk, label: 'Bulk' },
  { id: ModulusType.Shear, label: 'Shear' },
];

export const YOUNGS_MODULUS_MATERIALS: MaterialPreset[] = [
    { name: 'Select Material (optional)', youngsModulus: 0 },
    { name: 'Steel', youngsModulus: 200 },
    { name: 'Aluminum', youngsModulus: 70 },
    { name: 'Titanium', youngsModulus: 116 },
    { name: 'Copper', youngsModulus: 117 },
    { name: 'Glass', youngsModulus: 70 },
    { name: 'Concrete (Compression)', youngsModulus: 30 },
    { name: 'Polyethylene (HDPE)', youngsModulus: 0.8 },
    { name: 'Diamond', youngsModulus: 1220 },
];
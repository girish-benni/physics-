export type YoungsModulusInputs = {
  force: number;
  area: number;
  initialLength: number;
  deltaLength: number;
  youngsModulus: number;
};

export type YoungsModulusResult = {
  stress: number | null;
  strain: number | null;
  youngsModulus: number;
  force: number;
  area: number;
  initialLength: number;
  deltaLength: number;
};

export function calculateYoungsModulus(
  inputs: YoungsModulusInputs,
  target: string
): YoungsModulusResult {
  const { force, area, initialLength, deltaLength, youngsModulus } = inputs;
  let newStress: number | null = null;
  let newStrain: number | null = null;
  let newE = youngsModulus;
  let newF = force;
  const newA = area;
  const newL0 = initialLength;
  let newDL = deltaLength;

  if (area > 0) newStress = force / area;
  if (initialLength > 0) newStrain = deltaLength / initialLength;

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

  return {
    stress: newStress,
    strain: newStrain,
    youngsModulus: newE,
    force: newF,
    area: newA,
    initialLength: newL0,
    deltaLength: newDL,
  };
}

export type BulkModulusInputs = {
  pressureChange: number;
  initialVolume: number;
  changeInVolume: number;
  bulkModulus: number;
};

export type BulkModulusResult = {
  bulkModulus: number;
  pressureChange: number;
  initialVolume: number;
  changeInVolume: number;
  volumetricStrain: number | null;
};

export function calculateBulkModulus(
  inputs: BulkModulusInputs,
  target: string
): BulkModulusResult {
  const { pressureChange, initialVolume, changeInVolume, bulkModulus } = inputs;
  let newP = pressureChange;
  const newV0 = initialVolume;
  let newDV = changeInVolume;
  let newK = bulkModulus;
  let newVolumetricStrain: number | null = null;

  if (initialVolume > 0) newVolumetricStrain = changeInVolume / initialVolume;

  const absVolumetricStrain =
    newVolumetricStrain !== null ? Math.abs(newVolumetricStrain) : null;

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
      newDV = pressureChange > 0 ? -newDV : newDV;
      newVolumetricStrain = newDV / initialVolume;
    } else newDV = 0;
  }

  return {
    bulkModulus: newK,
    pressureChange: newP,
    initialVolume: newV0,
    changeInVolume: newDV,
    volumetricStrain: newVolumetricStrain,
  };
}

export type ShearModulusInputs = {
  shearForce: number;
  area: number;
  height: number;
  deformation: number;
  shearModulus: number;
};

export type ShearModulusResult = {
  shearStress: number | null;
  shearStrain: number | null;
  shearModulus: number;
  shearForce: number;
  area: number;
  height: number;
  deformation: number;
};

export function calculateShearModulus(
  inputs: ShearModulusInputs,
  target: string
): ShearModulusResult {
  const { shearForce, area, height, deformation, shearModulus } = inputs;
  let newStress: number | null = null;
  let newStrain: number | null = null;
  let newG = shearModulus;
  let newF = shearForce;
  const newA = area;
  const newH = height;
  let newDX = deformation;

  if (area > 0) newStress = shearForce / area;
  if (height > 0) newStrain = deformation / height;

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

  return {
    shearStress: newStress,
    shearStrain: newStrain,
    shearModulus: newG,
    shearForce: newF,
    area: newA,
    height: newH,
    deformation: newDX,
  };
}

export function calculateSurfaceTension(
  force: number,
  length: number
): number | null {
  if (length === 0) return null;
  return force / length;
}

export type ViscosityResult = {
  dynamicViscosity: number | null;
  kinematicViscosity: number | null;
};

export function calculateViscosity(
  shearStress: number,
  shearRate: number,
  density: number
): ViscosityResult {
  const dynamic = shearRate > 0 ? shearStress / shearRate : null;
  const kinematic =
    dynamic !== null && density > 0 ? dynamic / density : null;
  return { dynamicViscosity: dynamic, kinematicViscosity: kinematic };
}

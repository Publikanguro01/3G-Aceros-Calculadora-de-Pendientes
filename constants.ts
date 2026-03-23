export enum MaterialType {
  GALVANIZED_COMMON = 'GALVANIZED_COMMON',
  RN_100_35 = 'RN_100_35',
  CONCRETE = 'CONCRETE',
  SNOW_ZONE = 'SNOW_ZONE',
}

export interface MaterialConfig {
  id: MaterialType;
  label: string;
  minSlope: number; // The absolute technical minimum
  suggestedSlope: number; // The recommended slope for safety
  description: string;
}

export const MATERIALS: MaterialConfig[] = [
  {
    id: MaterialType.GALVANIZED_COMMON,
    label: 'Lámina Galvanizada Común',
    minSlope: 7,
    suggestedSlope: 9, // "Sugerir 8-9%" -> Taking 9 for safety
    description: 'Estándar para construcciones residenciales y comerciales ligeras.'
  },
  {
    id: MaterialType.RN_100_35,
    label: 'Lámina Especial RN-100/35',
    minSlope: 3,
    suggestedSlope: 3, // Can work with low slopes
    description: 'Perfil acanalado de alta capacidad de desagüe.'
  },
  {
    id: MaterialType.CONCRETE,
    label: 'Techo de Concreto / Losa Plana',
    minSlope: 2,
    suggestedSlope: 2,
    description: 'Losas monolíticas o vigueta y bovedilla.'
  },
  {
    id: MaterialType.SNOW_ZONE,
    label: 'Zona con Nieve',
    minSlope: 35,
    suggestedSlope: 35,
    description: 'Pendiente alta obligatoria para evitar acumulación de carga.'
  }
];

export const calculateRoofData = (
  distance: number,
  materialId: MaterialType,
  isHeavyRain: boolean
) => {
  const material = MATERIALS.find(m => m.id === materialId) || MATERIALS[0];
  
  let recommendedSlope = material.suggestedSlope;
  let minSlope = material.minSlope;

  // Logic: "Incluir un checkbox para '¿Zona de lluvias intensas?' que añada un margen de seguridad del 1% extra a las recomendaciones de concreto o lámina común."
  if (isHeavyRain) {
    if (material.id === MaterialType.GALVANIZED_COMMON || material.id === MaterialType.CONCRETE) {
      recommendedSlope += 1;
      minSlope += 1;
    }
    // Optional: Safety margin for RN-100/35 in heavy rain isn't explicitly requested but often good practice. 
    // Staying strict to prompt: only concrete or common.
  }

  // Formula: Height = Distance * (Slope / 100)
  // Distance is in meters. Height result in meters.
  const heightMeters = distance * (recommendedSlope / 100);
  const heightCm = heightMeters * 100;

  return {
    recommendedSlope,
    minSlope, // Return strictly the minimum required if user wants to know
    heightCm,
    materialName: material.label
  };
};
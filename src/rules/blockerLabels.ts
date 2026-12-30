export const BLOCKER_LABELS: Record<string, { fr: string; en: string; es: string }> = {
  plot_level_geojson: {
    fr: 'Polygones GeoJSON parcellaires requis (Module 4)',
    en: 'Plot-level GeoJSON polygons required (Module 4)',
    es: 'Polígonos GeoJSON por parcela requeridos (Módulo 4)'
  },
  post_2020_deforestation_or_degradation: {
    fr: 'Alerte déforestation/dégradation post-2020 (Module 1)',
    en: 'Post-2020 deforestation/degradation flag (Module 1)',
    es: 'Alerta de deforestación/degradación post-2020 (Módulo 1)'
  },
  car_douala_transit_seals: {
    fr: 'Preuves de scellés transit RCA → Douala (Module 5)',
    en: 'CAR → Douala transit seal proofs (Module 5)',
    es: 'Pruebas de precintos tránsito RCA → Duala (Módulo 5)'
  },
  mass_balance_or_mixing_disqualification: {
    fr: 'Mélange / bilan massique détecté (Module 5)',
    en: 'Mixing / mass-balance disqualification (Module 5)',
    es: 'Mezcla / balance de masas detectado (Módulo 5)'
  },
  cites_permits_missing: {
    fr: 'Permis CITES d’exportation/importation + ACNP requis (Module 6)',
    en: 'CITES Export/Import + NDF permits required (Module 6)',
    es: 'Permisos CITES de exportación/importación + DENP (NDF) requeridos (Módulo 6)'
  }
};

export function formatBlockerLabel(key: string, lang: 'fr' | 'en' | 'es'): string {
  const entry = BLOCKER_LABELS[key];
  if (!entry) return key;
  return entry[lang];
}

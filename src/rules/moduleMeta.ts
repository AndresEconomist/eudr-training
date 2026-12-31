export interface ModuleEditorialMeta {
  id: number;
  block: 1 | 2 | 3 | 4;
  durationMin: number;
  wideLayout?: boolean;
  summaryFr: string;
  summaryEn: string;
  summaryEs: string;
  deliverableFr: string;
  deliverableEn: string;
  deliverableEs: string;
  guardrailFr: string;
  guardrailEn: string;
  guardrailEs: string;
}

export const MODULE_EDITORIAL_META: Record<number, ModuleEditorialMeta> = {
  1: {
    id: 1,
    block: 1,
    durationMin: 2,
    summaryFr: 'Vérifiez l’éligibilité (Annexe I), les alertes CITES et la date butoir du 31 déc. 2020.',
    summaryEn: 'Screen Annex I scope, CITES flags, and the 31 Dec 2020 cut-off gate.',
    summaryEs: 'Verifica el ámbito del Anexo I, las alertas CITES y la fecha límite del 31 dic. 2020.',
    deliverableFr: 'Profil de lot partagé',
    deliverableEn: 'Shared Shipment Profile',
    deliverableEs: 'Perfil de lote compartido',
    guardrailFr: 'La non-déforestation (art. 3a) et la légalité (art. 3b) sont deux tests distincts.',
    guardrailEn: 'Deforestation-free (Art. 3a) and legality (Art. 3b) are two independent tests.',
    guardrailEs: 'Cero deforestación (art. 3a) y legalidad (art. 3b) son dos requisitos independientes.'
  },
  2: {
    id: 2,
    block: 1,
    durationMin: 4,
    summaryFr: 'Distinguez ce qui survit du RBUE des 7 ruptures qui bloquent en douane UE.',
    summaryEn: 'Separate EUTR continuity from the 7 structural shifts that block EU customs.',
    summaryEs: 'Distingue lo que continúa del EUTR frente a los 7 cambios que bloquean aduana UE.',
    deliverableFr: 'Diagnostic Pièges RBUE',
    deliverableEn: 'Legacy Trap Scorecard',
    deliverableEs: 'Diagnóstico Trampas EUTR',
    guardrailFr: 'Aucun report PME en 2027 pour les produits bois déjà couverts par le RBUE.',
    guardrailEn: 'No 2027 SME grace period for timber products previously covered by EUTR.',
    guardrailEs: 'Sin prórroga PYME en 2027 para productos madereros ya cubiertos por el EUTR.'
  },
  3: {
    id: 3,
    block: 1,
    durationMin: 4,
    wideLayout: true,
    summaryFr: 'Déterminez qui dépose la DDR (importateur UE / DDP) et qui fournit le dossier acheteur (FOB/CIF).',
    summaryEn: 'Map who files a DDS (Importer/DDP) vs. who supplies the Data Pack (FOB/CIF).',
    summaryEs: 'Identifica quién presenta la DDD (importador UE / DDP) y quién entrega el paquete de datos (FOB/CIF).',
    deliverableFr: 'Guide de rôle réglementaire',
    deliverableEn: 'Statutory Role Router',
    deliverableEs: 'Guía de rol legal',
    guardrailFr: 'Un exportateur FOB hors UE n’a ni numéro EORI ni accès à TRACES-NT et ne dépose ni DDR ni déclaration simplifiée.',
    guardrailEn: 'Non-EU FOB exporters hold no EORI, never log into TRACES-NT, and cannot file an SD.',
    guardrailEs: 'Un exportador FOB fuera de la UE no tiene EORI ni acceso a TRACES-NT y no presenta DDD ni declaración simplificada.'
  },
  4: {
    id: 4,
    block: 2,
    durationMin: 6,
    wideLayout: true,
    summaryFr: 'Diagnostiquez et corrigez vos polygones WGS84 à 6 décimales 100 % hors ligne.',
    summaryEn: 'Diagnose and repair 6-decimal WGS84 plot polygons 100% client-side.',
    summaryEs: 'Diagnostica y corrige polígonos WGS84 con 6 decimales 100 % sin conexión.',
    deliverableFr: 'GeoJSON valide (< 25 Mo)',
    deliverableEn: 'Clean GeoJSON (<25 MB)',
    deliverableEs: 'GeoJSON válido (< 25 MB)',
    guardrailFr: 'Au-delà de 4 ha (> 4 ha) : polygone fermé sans trou ni croisement ; cercles interdits.',
    guardrailEn: '>4 ha requires a closed Polygon (no holes, no self-intersections); circles banned.',
    guardrailEs: 'Más de 4 ha (> 4 ha): polígono cerrado sin huecos ni cruces; círculos prohibidos.'
  },
  5: {
    id: 5,
    block: 2,
    durationMin: 6,
    summaryFr: 'Évitez l’effondrement de lot (bilan massique) et sécurisez le transit RCA → Douala.',
    summaryEn: 'Prevent batch collapse (mass balance) and log CAR → Douala transit seals.',
    summaryEs: 'Evita la descalificación del lote (balance de masas) y asegura el tránsito RCA → Duala.',
    deliverableFr: 'Fiche Preuve Scierie PDF',
    deliverableEn: 'Mill & Transit Proof PDF',
    deliverableEs: 'Ficha Prueba Aserradero PDF',
    guardrailFr: 'Le bilan massique est interdit : 1 parcelle non vérifiée disqualifie tout le lot.',
    guardrailEn: 'Mass balance is banned: 1 unverified plot disqualifies the entire declared batch.',
    guardrailEs: 'El balance de masas está prohibido: 1 parcela sin verificar descalifica todo el lote.'
  },
  6: {
    id: 6,
    block: 3,
    durationMin: 5,
    summaryFr: 'Couvrez les 8 piliers Art. 2(40), le pont papier-numérique et les permis CITES.',
    summaryEn: 'Map all 8 Art. 2(40) pillars, Paper-to-Digital Bridge, and CITES permits.',
    summaryEs: 'Cubre los 8 pilares Art. 2(40), el puente papel-digital y los permisos CITES.',
    deliverableFr: 'Demande de Pièces FR/EN',
    deliverableEn: 'FR/EN Missing Docs PDF',
    deliverableEs: 'Solicitud de Documentos PDF',
    guardrailFr: 'APV ≠ FLEGT : aucun pays du Bassin du Congo ne délivre de licence FLEGT.',
    guardrailEn: 'VPA ≠ FLEGT: no Congo Basin country issues FLEGT licenses.',
    guardrailEs: 'AVA ≠ FLEGT: ningún país de la Cuenca del Congo emite licencias FLEGT.'
  },
  7: {
    id: 7,
    block: 3,
    durationMin: 5,
    summaryFr: 'Préparez les mesures ciblées Art. 11 face aux alertes ONG Art. 31 et gels 72 h.',
    summaryEn: 'Build targeted Art. 11 mitigation against Art. 31 concerns and 3-day holds.',
    summaryEs: 'Prepara medidas específicas Art. 11 ante alertas ONG Art. 31 y retenciones de 72 h.',
    deliverableFr: 'Résumé Atténuation PDF',
    deliverableEn: 'Art. 11 Mitigation PDF',
    deliverableEs: 'Resumen Mitigación Art. 11 PDF',
    guardrailFr: 'Une préoccupation étayée (art. 31) annule immédiatement le régime Faible Risque.',
    guardrailEn: 'An Art. 31 substantiated concern immediately collapses Low-Risk simplified checks.',
    guardrailEs: 'Una preocupación fundada (art. 31) anula de inmediato el régimen de Riesgo Bajo.'
  },
  8: {
    id: 8,
    block: 3,
    durationMin: 5,
    summaryFr: 'Normalisez et rassemblez vos justificatifs dans l’arborescence standardisée en 5 dossiers.',
    summaryEn: 'Sanitize and bundle evidence into the standardized 5-folder buyer tree.',
    summaryEs: 'Normaliza y agrupa tus justificantes en la estructura estandarizada de 5 carpetas.',
    deliverableFr: 'Dossier acheteur .ZIP + PDF',
    deliverableEn: '.ZIP Data Pack + PDF',
    deliverableEs: 'Paquete .ZIP + PDF',
    guardrailFr: 'Déclarez la masse nette (netWeight kg) hors palettes et demandez geoLocationConfidential = true.',
    guardrailEn: 'Use netWeight (kg) excluding pallets and request geoLocationConfidential = true.',
    guardrailEs: 'Declara la masa neta (netWeight kg) sin palés y solicita geoLocationConfidential = true.'
  },
  9: {
    id: 9,
    block: 4,
    durationMin: 5,
    summaryFr: 'Maîtrisez DDR multi-lots, déclaration mère (Group Head > 25 Mo) et verrous de modification à 72 h.',
    summaryEn: 'Master multi-batch DDS, Group Heads (>25 MB), and 72h amendment locks.',
    summaryEs: 'Domina la DDD multilote, declaración principal (Group Head > 25 MB) y los bloqueos de modificación de 72 h.',
    deliverableFr: 'Plan de dépôt DDR',
    deliverableEn: 'DDS Strategy Plan',
    deliverableEs: 'Plan de presentación DDD',
    guardrailFr: 'Les déclarations membres GROUPED deviennent immuables et leurs masses ne s’additionnent pas seules.',
    guardrailEn: 'GROUPED member statements lock immediately and do not auto-sum onto the Group Head.',
    guardrailEs: 'Las declaraciones miembro GROUPED quedan inmutables y sus pesos no se suman automáticamente.'
  },
  10: {
    id: 10,
    block: 4,
    durationMin: 6,
    summaryFr: 'Simulez le dépôt sur TRACES-NT (mode sûr) et le suivi de contrôle à +48 h.',
    summaryEn: 'Practice TRACES-NT filing (Safe-Mode) and the +48h verification/lock loop.',
    summaryEs: 'Simula la presentación en TRACES-NT (modo seguro) y el ciclo de verificación a +48 h.',
    deliverableFr: 'Archive de vérif. 5 ans PDF',
    deliverableEn: '5-Yr Verification PDF',
    deliverableEs: 'Archivo de verificación 5 años PDF',
    guardrailFr: 'Le dédouanement verrouille immédiatement la DDR, même avant l’expiration des 72 h.',
    guardrailEn: 'Customs clearance locks the DDS immediately, even before 72 hours expire.',
    guardrailEs: 'El despacho aduanero bloquea la DDD de inmediato, incluso antes de cumplirse las 72 h.'
  },
  11: {
    id: 11,
    block: 4,
    durationMin: 5,
    summaryFr: 'Négociez les clauses de surestaries et accédez aux guichets SCBFE de la Banque mondiale.',
    summaryEn: 'Negotiate demurrage splits and match World Bank SCBFE financing windows.',
    summaryEs: 'Negocia cláusulas de estadías y accede a la financiación SCBFE del Banco Mundial.',
    deliverableFr: 'Avenant et note SCBFE PDF',
    deliverableEn: 'Addendum & SCBFE PDF',
    deliverableEs: 'Adenda y nota SCBFE PDF',
    guardrailFr: 'Art. 25 : 4 % du CA UE est un plancher pour l’amende maximale ; aucune prime de prix garantie.',
    guardrailEn: 'Art. 25: 4% EU turnover is a minimum ceiling for max fines; no guaranteed price premium.',
    guardrailEs: 'Art. 25: 4 % de la facturación UE es el mínimo para la multa máxima; sin prima de precio garantizada.'
  },
  12: {
    id: 12,
    block: 4,
    durationMin: 5,
    summaryFr: 'Évaluez l’apport de FSC/PEFC/OLB et exportez votre score de préparation final.',
    summaryEn: 'Apply FSC/PEFC/OLB audit pre-fill and export your Capstone Readiness Plan.',
    summaryEs: 'Evalúa el aporte de FSC/PEFC/OLB y exporta tu plan de preparación final.',
    deliverableFr: 'Plan d’action final PDF',
    deliverableEn: 'Capstone Action Plan PDF',
    deliverableEs: 'Plan de acción final PDF',
    guardrailFr: 'Aucune certification ne dispense du GeoJSON parcellaire ni de la DDR de l’opérateur.',
    guardrailEn: 'No certification ever bypasses mandatory plot-level GeoJSON or Operator DDS.',
    guardrailEs: 'Ninguna certificación exime del GeoJSON por parcela ni de la DDD del operador.'
  }
};

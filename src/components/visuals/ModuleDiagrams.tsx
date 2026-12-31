import React from 'react';
import {
  FileArchive,
  FileCheck2,
  FolderOpen,
  Lock,
  MapPin,
  ShieldAlert,
  ShieldCheck,
  Trees,
  Truck
} from 'lucide-react';
import { eudrRules } from '../../rules/rulesLoader';
import type { StatutoryRole } from '../../rules/rulesTypes';
import type { ReadinessBreakdown } from '../../rules/validators/readinessEngine';

export type VisualDiagramId =
  | 'congo_basin_route'
  | 'm1_timeline_locks'
  | 'm1_forest_vs_degradation'
  | 'm2_eutr_vs_eudr'
  | 'm3_supply_chain_flow'
  | 'm4_point_vs_polygon'
  | 'm5_yard_and_douala'
  | 'm6_eight_pillars_house'
  | 'm6_cites_gate'
  | 'm7_hold_timeline'
  | 'm8_visual_folders'
  | 'm9_dds_tree'
  | 'm10_traces_wireframe'
  | 'm11_contract_split'
  | 'm12_five_gates_lock';

interface ModuleVisualDiagramProps {
  id: VisualDiagramId;
  lang: 'fr' | 'en' | 'es';
  statutoryRole?: StatutoryRole | null;
}

export const ModuleVisualDiagram: React.FC<ModuleVisualDiagramProps> = ({
  id,
  lang,
  statutoryRole
}) => {
  const t3 = (fr: string, en: string, es: string) =>
    lang === 'fr' ? fr : lang === 'es' ? es : en;
  const cutoff = eudrRules.deadlines.deforestationAndDegradationCutoff;
  const deadlineEutr = eudrRules.deadlines.applicationDateLargeMediumAndEutrTimber;
  const deadlineNonEutr = eudrRules.deadlines.applicationDateMicroSmallNonEutr;

  switch (id) {
    case 'congo_basin_route':
      return (
        <div className="rounded-2xl border border-[#E2DFD7] bg-white p-4 shadow-xs sm:p-5">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] font-bold uppercase tracking-widest text-emerald-800">
              {t3(
                'Carte du parcours : De votre forêt au port européen',
                'Journey Map: From Your Forest Plot to EU Customs',
                'Mapa del recorrido: De su bosque a la aduana europea'
              )}
            </span>
            <span className="text-[11px] text-slate-500">
              {statutoryRole
                ? t3(
                    `Rôle actif : ${statutoryRole}`,
                    `Active role: ${statutoryRole}`,
                    `Rol activo: ${statutoryRole}`
                  )
                : t3('Schéma hors ligne · 4 blocs', 'Offline Schematic · 4 Training Blocks', 'Esquema sin conexión · 4 bloques')}
            </span>
          </div>
          <svg viewBox="0 0 820 190" className="h-auto w-full" role="img" aria-label="Congo Basin Export Route">
            <rect x="0" y="0" width="820" height="190" rx="12" fill="#FBF9F5" />
            {/* Route line */}
            <path d="M 105 78 L 295 78 L 495 78 L 705 78" stroke="#0C291E" strokeWidth="3" strokeDasharray="6 4" fill="none" />
            <polygon points="287,73 297,78 287,83" fill="#0C291E" />
            <polygon points="487,73 497,78 487,83" fill="#0C291E" />
            <polygon points="697,73 707,78 697,83" fill="#0C291E" />

            {/* Node 1: Forest & Plots */}
            <rect x="18" y="34" width="174" height="86" rx="10" fill="#0C291E" />
            <text x="105" y="58" textAnchor="middle" fill="#A7F3D0" fontSize="10" fontWeight="700">
              {t3('1. FORÊT & PARCELLES', '1. FOREST PLOTS', '1. BOSQUE Y PARCELAS')}
            </text>
            <text x="105" y="76" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700">
              CM · CF · CG · GA · CD · GQ
            </text>
            <text x="105" y="94" textAnchor="middle" fill="#D1FAE5" fontSize="9.5">
              {t3('GPS parcellaire + 8 preuves', 'Plot GPS + 8 Legal Proofs', 'GPS parcela + 8 pruebas')}
            </text>
            <text x="105" y="109" textAnchor="middle" fill="#FCD34D" fontSize="9" fontWeight="700">
              {t3('Blocs 1, 2 & 3 (M1–M4, M6)', 'Blocks 1, 2 & 3 (M1–M4, M6)', 'Bloques 1, 2 y 3 (M1–M4, M6)')}
            </text>

            {/* Node 2: Sawmill & Segregation */}
            <rect x="218" y="34" width="174" height="86" rx="10" fill="#FFFFFF" stroke="#0C291E" strokeWidth="1.5" />
            <text x="305" y="58" textAnchor="middle" fill="#065F46" fontSize="10" fontWeight="700">
              {t3('2. SCIERIE & TRIAGE', '2. SAWMILL & YARD', '2. ASERRADERO Y TRIAJE')}
            </text>
            <text x="305" y="76" textAnchor="middle" fill="#0C291E" fontSize="11" fontWeight="700">
              {t3('Parc UE vs Quarantaine', 'EU Yard vs. Quarantine', 'Patio UE vs. Cuarentena')}
            </text>
            <text x="305" y="94" textAnchor="middle" fill="#475569" fontSize="9.5">
              {t3('Rendement 42 % · Zéro mélange', '42% Yield · Zero Mass-Balance', 'Rendimiento 42 % · Cero mezcla')}
            </text>
            <text x="305" y="109" textAnchor="middle" fill="#065F46" fontSize="9" fontWeight="700">
              {t3('Bloc 2 (M5) · Financement M11', 'Block 2 (M5) · Finance M11', 'Bloque 2 (M5) · Finanzas M11')}
            </text>

            {/* Node 3: CEMAC Transit & Port */}
            <rect x="418" y="34" width="174" height="86" rx="10" fill="#FFFFFF" stroke="#D97706" strokeWidth="1.5" />
            <text x="505" y="58" textAnchor="middle" fill="#92400E" fontSize="10" fontWeight="700">
              {t3('3. TRANSIT & PORT FOB/CIF', '3. TRANSIT & FOB/CIF PORT', '3. TRÁNSITO Y PUERTO FOB/CIF')}
            </text>
            <text x="505" y="76" textAnchor="middle" fill="#0C291E" fontSize="9.8" fontWeight="700">
              {t3('Douala · Pointe-Noire · Owendo', 'Douala · Pointe-Noire · Owendo', 'Duala · Pointe-Noire · Bata')}
            </text>
            <text x="505" y="94" textAnchor="middle" fill="#475569" fontSize="9.5">
              {t3('Scellés route + Dossier acheteur', 'Transit Seals + Buyer Pack', 'Precintos ruta + Dossier comprador')}
            </text>
            <text x="505" y="109" textAnchor="middle" fill="#92400E" fontSize="9" fontWeight="700">
              {t3('Bloc 3 (M7–M8) · CITES', 'Block 3 (M7–M8) · CITES', 'Bloque 3 (M7–M8) · CITES')}
            </text>

            {/* Node 4: EU Customs & TRACES-NT */}
            <rect x="618" y="34" width="184" height="86" rx="10" fill="#ECFDF5" stroke="#059669" strokeWidth="1.5" />
            <text x="710" y="58" textAnchor="middle" fill="#065F46" fontSize="10" fontWeight="700">
              {t3('4. ACHETEUR & DOUANE UE', '4. EU BUYER & CUSTOMS', '4. COMPRADOR Y ADUANA UE')}
            </text>
            <text x="710" y="76" textAnchor="middle" fill="#0C291E" fontSize="11" fontWeight="700">
              {t3('Anvers · Hambourg · Le Havre', 'Antwerp · Hamburg · Le Havre', 'Amberes · Hamburgo · Valencia')}
            </text>
            <text x="710" y="94" textAnchor="middle" fill="#475569" fontSize="9.5">
              {t3('Dépôt douane UE (acheteur)', 'EU Customs Filing (Buyer)', 'Declaración aduana UE (comprador)')}
            </text>
            <text x="710" y="109" textAnchor="middle" fill="#065F46" fontSize="9" fontWeight="700">
              {t3('Bloc 4 (M9–M10, M12)', 'Block 4 (M9–M10, M12)', 'Bloque 4 (M9–M10, M12)')}
            </text>

            {/* Footer caption strip */}
            <rect x="18" y="138" width="784" height="36" rx="8" fill="#EDEAE2" />
            <text x="410" y="160" textAnchor="middle" fill="#0C291E" fontSize="10.5" fontWeight="600">
              {t3(
                'En vente FOB/CIF, vous préparez les étapes 1 → 3 pour que votre acheteur européen dédouane l’étape 4 sans blocage.',
                'Under FOB/CIF, you prepare Steps 1 → 3 so your European buyer clears Step 4 without customs holds.',
                'En venta FOB/CIF, usted prepara los pasos 1 → 3 para que su comprador europeo despache el paso 4 sin retenciones.'
              )}
            </text>
          </svg>
        </div>
      );

    case 'm1_timeline_locks':
      return (
        <div className="my-5 rounded-xl border border-[#E2DFD7] bg-[#FBF9F5] p-4">
          <div className="mb-2 text-[11px] font-bold uppercase tracking-wider text-[#0C291E]">
            {t3(
              'Repère visuel : 3 Dates Clés & Les 3 Verrous Cumulatifs',
              'Visual Anchor: 3 Binding Dates & 3 Cumulative Locks',
              'Referencia visual: 3 Fechas Clave y 3 Candados Acumulativos'
            )}
          </div>
          <svg viewBox="0 0 700 185" className="h-auto w-full" role="img" aria-label="EUDR Dates and 3 Locks">
            <line x1="65" y1="42" x2="635" y2="42" stroke="#CBD5E1" strokeWidth="4" strokeLinecap="round" />
            {/* Milestone 1 */}
            <circle cx="95" cy="42" r="10" fill="#0C291E" />
            <text x="95" y="22" textAnchor="middle" fill="#0C291E" fontSize="11" fontWeight="800">{cutoff}</text>
            <text x="95" y="68" textAnchor="middle" fill="#334155" fontSize="9.5" fontWeight="600">
              {t3('Seuil forêt intacte', 'Deforestation Cutoff', 'Fecha de corte forestal')}
            </text>
            {/* Milestone 2 */}
            <circle cx="350" cy="42" r="11" fill="#DC2626" />
            <text x="350" y="22" textAnchor="middle" fill="#991B1B" fontSize="11" fontWeight="800">{deadlineEutr}</text>
            <text x="350" y="68" textAnchor="middle" fill="#991B1B" fontSize="9.5" fontWeight="700">
              {t3('BOIS & SCIAGES (Aucun report PME)', 'TIMBER & SAWNWOOD (No SME Delay)', 'MADERA Y ASERRADA (Sin prórroga PYME)')}
            </text>
            {/* Milestone 3 */}
            <circle cx="600" cy="42" r="10" fill="#D97706" />
            <text x="600" y="22" textAnchor="middle" fill="#92400E" fontSize="11" fontWeight="800">{deadlineNonEutr}</text>
            <text x="600" y="68" textAnchor="middle" fill="#92400E" fontSize="9.5" fontWeight="600">
              {t3('Micro-PME hors ex-RBUE seul.', 'Non-EUTR Micro/Small Only', 'Solo micro/pequeñas fuera ex-EUTR')}
            </text>

            {/* 3 Padlocks */}
            {[
              {
                x: 20,
                fill: '#ECFDF5',
                stroke: '#059669',
                t1: t3('VERROU 1 · FORÊT', 'LOCK 1 · FOREST', 'CANDADO 1 · BOSQUE'),
                t2: t3('0 déforestation / dégradation', 'Zero deforestation / degradation', 'Cero deforestación / degradación'),
                t3: t3('après le 31 déc. 2020', 'after 31 Dec 2020', 'después del 31 dic. 2020')
              },
              {
                x: 245,
                fill: '#EFF6FF',
                stroke: '#2563EB',
                t1: t3('VERROU 2 · LÉGALITÉ', 'LOCK 2 · LEGALITY', 'CANDADO 2 · LEGALIDAD'),
                t2: t3('8 piliers de l’Art. 2(40)', 'All 8 Art. 2(40) Pillars', '8 pilares del Art. 2(40)'),
                t3: t3('+ Permis CITES si listé', '+ CITES permits if listed', '+ Permisos CITES si aplica')
              },
              {
                x: 470,
                fill: '#FEF3C7',
                stroke: '#D97706',
                t1: t3('VERROU 3 · DÉCLARATION', 'LOCK 3 · FILING', 'CANDADO 3 · DECLARACIÓN'),
                t2: t3('DDR déposée dans TRACES-NT', 'DDS Filed in TRACES-NT', 'DDD presentada en TRACES-NT'),
                t3: t3('avec GeoJSON parcellaire', 'with plot-level GeoJSON', 'con GeoJSON por parcela')
              }
            ].map((card, i) => (
              <g key={i}>
                <rect x={card.x} y="92" width="210" height="78" rx="10" fill={card.fill} stroke={card.stroke} strokeWidth="1.5" />
                <text x={card.x + 105} y="114" textAnchor="middle" fill="#0C291E" fontSize="10" fontWeight="800">
                  {card.t1}
                </text>
                <text x={card.x + 105} y="135" textAnchor="middle" fill="#1E293B" fontSize="10.5" fontWeight="700">
                  {card.t2}
                </text>
                <text x={card.x + 105} y="153" textAnchor="middle" fill="#475569" fontSize="9.5">
                  {card.t3}
                </text>
              </g>
            ))}
          </svg>
        </div>
      );

    case 'm2_eutr_vs_eudr':
      return (
        <div className="my-4 rounded-xl border border-[#E2DFD7] bg-[#FBF9F5] p-4">
          <div className="mb-2 text-[11px] font-bold uppercase tracking-wider text-[#0C291E]">
            {t3(
              'Avant (RBUE) vs Maintenant (RDUE) — Ce qui change concrètement',
              'Before (EUTR) vs. Now (EUDR) — Concrete Shift',
              'Antes (EUTR) vs. Ahora (EUDR) — El cambio concreto'
            )}
          </div>
          <svg viewBox="0 0 700 175" className="h-auto w-full" role="img" aria-label="EUTR vs EUDR Comparison">
            <rect x="12" y="10" width="315" height="152" rx="10" fill="#F1F5F9" stroke="#94A3B8" strokeWidth="1.5" />
            <text x="170" y="34" textAnchor="middle" fill="#475569" fontSize="11" fontWeight="800">
              {t3('ANCIEN MONDE : RBUE (2013)', 'OLD WORLD: EUTR (2013)', 'MUNDO ANTERIOR: EUTR (2013)')}
            </text>
            <text x="28" y="60" fill="#334155" fontSize="10.5">• {t3('Volume UE contrôlé : ~132 M m³', 'EU wood checked: ~132M m³', 'Volumen UE controlado: ~132 M m³')}</text>
            <text x="28" y="82" fill="#334155" fontSize="10.5">• {t3('Carte globale de concession suffisante', 'Concession-wide map accepted', 'Mapa global de concesión aceptado')}</text>
            <text x="28" y="104" fill="#334155" fontSize="10.5">• {t3('Mélange bilan massique toléré', 'Mass-balance mixing allowed', 'Mezcla por balance de masas tolerada')}</text>
            <text x="28" y="126" fill="#334155" fontSize="10.5">• {t3('Légalité forestière locale seule', 'Forestry legality only', 'Solo legalidad forestal local')}</text>
            <text x="28" y="148" fill="#334155" fontSize="10.5">• {t3('Case 44 papier (DAU douane)', 'Paper customs SAD Box 44', 'Casilla 44 en papel (DUA aduana)')}</text>

            {/* Arrow */}
            <path d="M 334 86 L 364 86" stroke="#059669" strokeWidth="3.5" />
            <polygon points="360,79 372,86 360,93" fill="#059669" />

            <rect x="374" y="10" width="315" height="152" rx="10" fill="#0C291E" />
            <text x="531" y="34" textAnchor="middle" fill="#6EE7B7" fontSize="11" fontWeight="800">
              {t3('NOUVEAU MONDE : RDUE (2026)', 'NEW WORLD: EUDR (2026)', 'NUEVO MUNDO: EUDR (2026)')}
            </text>
            <text x="390" y="60" fill="#FFFFFF" fontSize="10.5" fontWeight="700">✓ {t3('Volume UE multiplié ×6,5 (>860 M m³)', 'EU wood volume 6.5x (>860M m³)', 'Volumen UE ×6,5 (>860 M m³)')}</text>
            <text x="390" y="82" fill="#D1FAE5" fontSize="10.5">✓ {t3('Polygone GPS par parcelle (6 déc.)', 'Plot-level GeoJSON Polygon (6 dec.)', 'Polígono GPS por parcela (6 dec.)')}</text>
            <text x="390" y="104" fill="#D1FAE5" fontSize="10.5">✓ {t3('Ségrégation physique 100 % stricte', '100% strict physical segregation', 'Segregación física 100 % estricta')}</text>
            <text x="390" y="126" fill="#D1FAE5" fontSize="10.5">✓ {t3('8 piliers (incl. CLIP, droits humains)', '8 pillars (incl. FPIC, human rights)', '8 pilares (incl. CLPI, derechos humanos)')}</text>
            <text x="390" y="148" fill="#FCD34D" fontSize="10.5" fontWeight="700">✓ {t3('DDR électronique TRACES-NT pré-douane', 'Electronic TRACES-NT DDS pre-border', 'DDD electrónica TRACES-NT preaduana')}</text>
          </svg>
        </div>
      );

    case 'm3_supply_chain_flow': {
      const highlightIdx =
        statutoryRole === 'UPSTREAM_OPERATOR'
          ? 3
          : statutoryRole === 'DOWNSTREAM_OPERATOR'
            ? 4
            : 2;
      const steps = [
        { fr: 'Parcelle', en: 'Plot', es: 'Parcela', subFr: 'GeoJSON + 8 piliers', subEn: 'GeoJSON + 8 Pillars', subEs: 'GeoJSON + 8 pilares' },
        { fr: 'Scierie', en: 'Sawmill', es: 'Aserradero', subFr: 'Tri & Rendement', subEn: 'Segregation & Yield', subEs: 'Triaje y rendimiento' },
        { fr: 'Export FOB/CIF', en: 'FOB/CIF Port', es: 'Export FOB/CIF', subFr: 'Envoie dossier acheteur', subEn: 'Sends Data Pack', subEs: 'Envía paquete de datos' },
        { fr: 'Importateur UE', en: 'EU Importer', es: 'Importador UE', subFr: 'Dépose DDR (EORI)', subEn: 'Files DDS (EORI)', subEs: 'Presenta DDD (EORI)' },
        { fr: 'Douane UE', en: 'EU Customs', es: 'Aduana UE', subFr: 'Contrôle N° Réf.', subEn: 'Checks Ref. No.', subEs: 'Verifica N.º Ref.' }
      ];
      return (
        <div className="my-4 rounded-xl border border-[#E2DFD7] bg-[#FBF9F5] p-4">
          <div className="mb-2 text-[11px] font-bold uppercase tracking-wider text-[#0C291E]">
            {t3(
              'Chaîne de responsabilité : Qui envoie quoi ?',
              'Chain of Responsibility: Who Sends What?',
              'Cadena de responsabilidad: ¿Quién envía qué?'
            )}
          </div>
          <svg viewBox="0 0 740 135" className="h-auto w-full" role="img" aria-label="Supply Chain Liability Flow">
            {steps.map((s, idx) => {
              const x = 10 + idx * 146;
              const isYou = idx === highlightIdx;
              return (
                <g key={idx}>
                  {idx < steps.length - 1 && (
                    <>
                      <line x1={x + 132} y1="68" x2={x + 146} y2="68" stroke="#0C291E" strokeWidth="2.5" />
                      <polygon points={`${x + 141},63 ${x + 148},68 ${x + 141},73`} fill="#0C291E" />
                    </>
                  )}
                  {isYou && (
                    <g>
                      <rect x={x + 14} y="6" width="104" height="20" rx="10" fill="#059669" />
                      <text x={x + 66} y="19" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="800">
                        {t3('VOUS ÊTES ICI', 'YOU ARE HERE', 'USTED ESTÁ AQUÍ')}
                      </text>
                    </g>
                  )}
                  <rect
                    x={x}
                    y="32"
                    width="132"
                    height="74"
                    rx="10"
                    fill={isYou ? '#0C291E' : '#FFFFFF'}
                    stroke={isYou ? '#059669' : '#CBD5E1'}
                    strokeWidth={isYou ? '2.5' : '1.5'}
                  />
                  <text
                    x={x + 66}
                    y="58"
                    textAnchor="middle"
                    fill={isYou ? '#FFFFFF' : '#0C291E'}
                    fontSize="11"
                    fontWeight="800"
                  >
                    {t3(s.fr, s.en, s.es)}
                  </text>
                  <text
                    x={x + 66}
                    y="80"
                    textAnchor="middle"
                    fill={isYou ? '#A7F3D0' : '#475569'}
                    fontSize="9.5"
                    fontWeight="600"
                  >
                    {t3(s.subFr, s.subEn, s.subEs)}
                  </text>
                </g>
              );
            })}
            <text x="370" y="124" textAnchor="middle" fill="#475569" fontSize="9.5">
              {t3(
                'Le compte TRACES-NT n’est exigé qu’à l’étape 4 (Importateur UE ou Exportateur DDP).',
                'A TRACES-NT account is required only at Step 4 (EU Importer or DDP Exporter).',
                'La cuenta TRACES-NT solo se exige en el paso 4 (Importador UE o Exportador DDP).'
              )}
            </text>
          </svg>
        </div>
      );
    }

    case 'm4_point_vs_polygon':
      return (
        <div className="my-4 rounded-xl border border-[#E2DFD7] bg-[#FBF9F5] p-4">
          <div className="mb-2 text-[11px] font-bold uppercase tracking-wider text-[#0C291E]">
            {t3(
              'Règle GPS : Point (<= 4 ha) vs Polygone (> 4 ha) vs Rejets',
              'GPS Rule: Point (<=4 ha) vs. Polygon (>4 ha) vs. Rejections',
              'Regla GPS: Punto (<= 4 ha) vs. Polígono (> 4 ha) vs. Rechazos'
            )}
          </div>
          <svg viewBox="0 0 700 140" className="h-auto w-full" role="img" aria-label="GeoJSON Geometry Rules">
            {/* Valid Point */}
            <rect x="10" y="10" width="215" height="120" rx="10" fill="#ECFDF5" stroke="#059669" strokeWidth="1.5" />
            <circle cx="117" cy="52" r="9" fill="#0284C7" stroke="#FFFFFF" strokeWidth="2.5" />
            <text x="117" y="84" textAnchor="middle" fill="#065F46" fontSize="12" fontWeight="800">
              {t3('<= 4 ha : Point GPS OK', '<= 4 ha: GPS Point OK', '<= 4 ha: Punto GPS OK')}
            </text>
            <text x="117" y="104" textAnchor="middle" fill="#334155" fontSize="11">
              {t3('[lon, lat] à 6 décimales', '[lon, lat] at 6 decimals', '[lon, lat] con 6 decimales')}
            </text>

            {/* Valid Polygon */}
            <rect x="242" y="10" width="215" height="120" rx="10" fill="#ECFDF5" stroke="#059669" strokeWidth="1.5" />
            <polygon points="305,28 395,28 385,68 295,64" fill="#10B981" fillOpacity="0.3" stroke="#059669" strokeWidth="2.5" />
            <text x="350" y="88" textAnchor="middle" fill="#065F46" fontSize="12" fontWeight="800">
              {t3('> 4 ha : Polygone fermé', '> 4 ha: Closed Polygon', '> 4 ha: Polígono cerrado')}
            </text>
            <text x="350" y="108" textAnchor="middle" fill="#334155" fontSize="11">
              {t3('1er sommet = dernier · Sans trou', '1st vertex = last · Zero holes', '1.er vértice = último · Sin huecos')}
            </text>

            {/* Rejected */}
            <rect x="474" y="10" width="215" height="120" rx="10" fill="#FEF2F2" stroke="#DC2626" strokeWidth="1.5" />
            <polygon points="525,26 635,66 635,26 525,66" fill="#EF4444" fillOpacity="0.25" stroke="#DC2626" strokeWidth="2" />
            <text x="582" y="88" textAnchor="middle" fill="#991B1B" fontSize="12" fontWeight="800">
              {t3('REJETÉ par TRACES-NT', 'REJECTED by TRACES-NT', 'RECHAZADO por TRACES-NT')}
            </text>
            <text x="582" y="108" textAnchor="middle" fill="#7F1D1D" fontSize="11">
              {t3('Croisement en 8 · Trou · Cercle', 'Figure-8 · Hole · Circle · Line', 'Cruce en 8 · Hueco · Círculo')}
            </text>
          </svg>
          <div className="mt-2.5 grid gap-2 text-[11px] sm:grid-cols-2">
            <div className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-amber-950">
              <strong>{t3('Troncature à 6 décimales :', '6-Decimal Truncation:', 'Truncado a 6 decimales:')}</strong>{' '}
              {t3('12.3456789 → 12.345678 (jamais arrondir, sinon dérive de ~11 cm).', '12.3456789 → 12.345678 (truncate, never round, to avoid plot shift).', '12.3456789 → 12.345678 (truncar, nunca redondear).')}
            </div>
            <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-emerald-950">
              <strong>{t3('Trou / Enclave ?', 'Hole / Enclave?', '¿Hueco / Enclave?')}</strong>{' '}
              {t3('Découpez en 2 polygones séparés autour de la zone exclue.', 'Split around the excluded patch into 2 separate polygons.', 'Divida alrededor de la zona excluida en 2 polígonos.')}
            </div>
          </div>
        </div>
      );

    case 'm5_yard_and_douala':
      return (
        <div className="my-4 rounded-xl border border-[#E2DFD7] bg-[#FBF9F5] p-4">
          <div className="mb-2 text-[11px] font-bold uppercase tracking-wider text-[#0C291E]">
            {t3(
              'Plan visuel : Parc scierie (Zéro mélange) & Corridor RCA → Douala',
              'Visual Blueprint: Sawmill Yard Segregation & CAR → Douala Corridor',
              'Esquema visual: Parque de aserradero (Cero mezcla) y Corredor RCA → Duala'
            )}
          </div>
          <svg viewBox="0 0 720 175" className="h-auto w-full" role="img" aria-label="Mill Yard and CAR Douala Transit">
            {/* Left: Yard A vs Yard B */}
            <rect x="10" y="10" width="330" height="154" rx="10" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
            <text x="175" y="29" textAnchor="middle" fill="#0C291E" fontSize="10.5" fontWeight="800">
              {t3('SÉGRÉGATION PHYSIQUE EN SCIERIE', 'PHYSICAL MILL YARD SEGREGATION', 'SEGREGACIÓN FÍSICA EN ASERRADERO')}
            </text>
            <rect x="24" y="42" width="144" height="72" rx="8" fill="#ECFDF5" stroke="#059669" strokeWidth="1.5" />
            <text x="96" y="64" textAnchor="middle" fill="#065F46" fontSize="10" fontWeight="800">
              {t3('PARC A · EXPORT UE', 'YARD A · EU EXPORT', 'PATIO A · EXPORT UE')}
            </text>
            <text x="96" y="82" textAnchor="middle" fill="#047857" fontSize="9.5">
              {t3('100 m³ grumes GPS', '100 m³ GPS logs', '100 m³ trozas GPS')}
            </text>
            <text x="96" y="99" textAnchor="middle" fill="#065F46" fontSize="9.5" fontWeight="700">
              → 42 m³ (42%) OK
            </text>

            <rect x="182" y="42" width="144" height="72" rx="8" fill="#FEF2F2" stroke="#DC2626" strokeWidth="1.5" />
            <text x="254" y="64" textAnchor="middle" fill="#991B1B" fontSize="10" fontWeight="800">
              {t3('PARC B · QUARANTAINE', 'YARD B · QUARANTINE', 'PATIO B · CUARENTENA')}
            </text>
            <text x="254" y="82" textAnchor="middle" fill="#7F1D1D" fontSize="9.5">
              {t3('Bois sans GPS', 'Un-geolocated wood', 'Madera sin GPS')}
            </text>
            <text x="254" y="99" textAnchor="middle" fill="#991B1B" fontSize="9.5" fontWeight="700">
              {t3('INTERDIT DE MÉLANGER', 'NEVER BLEND', 'PROHIBIDO MEZCLAR')}
            </text>
            <text x="175" y="142" textAnchor="middle" fill="#475569" fontSize="9.5" fontWeight="600">
              {t3(
                'Plafond tolérance FAO : +15 % max (48,3 m³). Au-delà = alerte blanchiment.',
                'FAO Tolerance Cap: +15% max (48.3 m³). Higher triggers laundering alert.',
                'Tope tolerancia FAO: +15 % máx. (48,3 m³). Más activa alerta de blanqueo.'
              )}
            </text>

            {/* Right: CAR -> Douala Corridor */}
            <rect x="356" y="10" width="354" height="154" rx="10" fill="#0C291E" />
            <text x="533" y="29" textAnchor="middle" fill="#FCD34D" fontSize="10.5" fontWeight="800">
              {t3('CORRIDOR RCA → CAMEROUN → DOUALA (Art. 13(1))', 'CAR → CAMEROON → DOUALA CORRIDOR (Art. 13(1))', 'CORREDOR RCA → CAMERÚN → DUALA (Art. 13(1))')}
            </text>
            <line x1="395" y1="78" x2="670" y2="78" stroke="#6EE7B7" strokeWidth="3" />
            <circle cx="400" cy="78" r="10" fill="#10B981" />
            <text x="400" y="57" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="700">RCA / Bangui</text>
            <text x="400" y="104" textAnchor="middle" fill="#D1FAE5" fontSize="8.5">{t3('Lettre voiture', 'Waybill', 'Carta de porte')}</text>

            <rect x="462" y="64" width="142" height="28" rx="6" fill="#F59E0B" />
            <text x="533" y="81" textAnchor="middle" fill="#0C291E" fontSize="9" fontWeight="800">
              {t3('5 Postes CEMAC (Arr. 00135)', '5 CEMAC Posts (Order 00135)', '5 Puestos CEMAC (Ord. 00135)')}
            </text>
            <text x="533" y="104" textAnchor="middle" fill="#FDE68A" fontSize="8.5">
              {t3('Visas + Scellés intacts', 'Stamps + Intact Seals', 'Visados + Precintos intactos')}
            </text>

            <circle cx="665" cy="78" r="10" fill="#38BDF8" />
            <text x="665" y="57" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="700">Douala</text>
            <text x="665" y="104" textAnchor="middle" fill="#BAE6FD" fontSize="8.5">{t3('Connaissement', 'Bill of Lading', 'Conocimiento embarque')}</text>

            <text x="533" y="142" textAnchor="middle" fill="#A7F3D0" fontSize="9.5">
              {t3(
                'Aucune substitution possible avec du bois camerounais sur le trajet.',
                'Continuous seal trail proves zero substitution en route.',
                'El rastro continuo de precintos prueba cero sustitución en ruta.'
              )}
            </text>
          </svg>
        </div>
      );

    case 'm6_cites_gate':
      return (
        <div className="my-4 rounded-xl border border-amber-300 bg-amber-50/70 p-4">
          <div className="mb-2 text-[11px] font-bold uppercase tracking-wider text-amber-950">
            {t3(
              'Feu Rouge CITES Annexe II (Doussié, Padouk, Acajou, Assamela)',
              'CITES Appendix II Loading Gate (Doussié, Padouk, Khaya, Assamela)',
              'Semáforo Rojo CITES Apéndice II (Doussié, Padouk, Caoba, Assamela)'
            )}
          </div>
          <svg viewBox="0 0 700 120" className="h-auto w-full" role="img" aria-label="CITES Red Light Gate">
            {[
              { x: 12, t: t3('1. Avis ACNP (NDF)', '1. NDF (Non-Detriment Finding)', '1. Dictamen DENP (NDF)'), s: t3('Autorité scientifique', 'Scientific authority', 'Autoridad científica') },
              { x: 185, t: t3('2. Permis Export', '2. Export Permit', '2. Permiso Export'), s: t3('Pays d’origine (RCA/CM)', 'Origin country (CAR/CM)', 'País de origen (RCA/CM)') },
              { x: 358, t: t3('3. Permis Import UE', '3. EU Import Permit', '3. Permiso Import UE'), s: t3('Jusqu’à 26–30 mois (BE)!', 'Up to 26–30 mos (BE)!', '¡Hasta 26–30 meses (BE)!') },
              { x: 531, t: t3('4. CHARGEMENT OK', '4. VESSEL LOAD OK', '4. EMBARQUE OK'), s: t3('Jamais avant #1–3 !', 'Never load before #1–3!', '¡Nunca antes de #1–3!'), final: true }
            ].map((b, i) => (
              <g key={i}>
                {i < 3 && (
                  <>
                    <line x1={b.x + 156} y1="58" x2={b.x + 173} y2="58" stroke="#92400E" strokeWidth="2.5" />
                    <polygon points={`${b.x + 168},53 ${b.x + 175},58 ${b.x + 168},63`} fill="#92400E" />
                  </>
                )}
                <rect
                  x={b.x}
                  y="18"
                  width="156"
                  height="80"
                  rx="10"
                  fill={b.final ? '#0C291E' : '#FFFFFF'}
                  stroke={b.final ? '#059669' : '#D97706'}
                  strokeWidth="1.5"
                />
                <text x={b.x + 78} y="50" textAnchor="middle" fill={b.final ? '#6EE7B7' : '#92400E'} fontSize="10.5" fontWeight="800">
                  {b.t}
                </text>
                <text x={b.x + 78} y="72" textAnchor="middle" fill={b.final ? '#FFFFFF' : '#475569'} fontSize="9.5">
                  {b.s}
                </text>
              </g>
            ))}
          </svg>
        </div>
      );

    case 'm7_hold_timeline':
      return (
        <div className="my-4 rounded-xl border border-[#E2DFD7] bg-[#FBF9F5] p-4">
          <div className="mb-2 text-[11px] font-bold uppercase tracking-wider text-[#0C291E]">
            {t3(
              'Chrono contrôle douanier et règle anti-envoi en vrac',
              'Customs Hold Clock & Targeted Proof vs. File-Dump',
              'Reloj de retención aduanera y regla contra envíos masivos sin clasificar'
            )}
          </div>
          <svg viewBox="0 0 700 155" className="h-auto w-full" role="img" aria-label="Art 31 Timeline">
            <rect x="12" y="10" width="676" height="58" rx="8" fill="#0C291E" />
            <text x="115" y="34" textAnchor="middle" fill="#FCD34D" fontSize="10" fontWeight="800">
              {t3('DÉCLENCHEUR (Art. 17 / 31)', 'TRIGGER (Art. 17 / 31)', 'DETONANTE (Art. 17 / 31)')}
            </text>
            <text x="115" y="52" textAnchor="middle" fill="#FFFFFF" fontSize="9.5">
              {t3('Alerte ONG ou Douane', 'NGO Concern or Customs Flag', 'Alerta ONG o Aduana')}
            </text>
            <text x="220" y="44" fill="#6EE7B7" fontSize="14" fontWeight="800">→</text>
            <text x="350" y="34" textAnchor="middle" fill="#FCD34D" fontSize="10" fontWeight="800">
              {t3('DÉLAI INITIAL', 'INITIAL WINDOW', 'PLAZO INICIAL')}
            </text>
            <text x="350" y="52" textAnchor="middle" fill="#FFFFFF" fontSize="9.5">
              {t3('3 jours ouvrés (port) / 2 sem. (audit)', '3 Working Days (Port) / 2 Wks (Desk)', '3 días hábiles (puerto) / 2 sem. (auditoría)')}
            </text>
            <text x="475" y="44" fill="#6EE7B7" fontSize="14" fontWeight="800">→</text>
            <text x="585" y="34" textAnchor="middle" fill="#6EE7B7" fontSize="10" fontWeight="800">
              {t3('MAINLEVÉE', 'RELEASE', 'LEVANTE')}
            </text>
            <text x="585" y="52" textAnchor="middle" fill="#FFFFFF" fontSize="9.5">
              {t3('Preuve ciblée par risque', 'Risk-Specific Proof Accepted', 'Prueba específica aceptada')}
            </text>

            {/* Bottom Comparison */}
            <rect x="12" y="80" width="328" height="64" rx="8" fill="#FEF2F2" stroke="#DC2626" strokeWidth="1.5" />
            <text x="176" y="104" textAnchor="middle" fill="#991B1B" fontSize="10.5" fontWeight="800">
              ❌ {t3('450 Mo de PDF en vrac (non indexés)', '450 MB Generic Archive ("File-Dump")', '450 MB de PDF sin ordenar (envío masivo)')}
            </text>
            <text x="176" y="124" textAnchor="middle" fill="#7F1D1D" fontSize="9.5">
              {t3('Rejeté : aucun lien entre alerte transit et scellés.', 'Fails: fails to answer the exact transit allegation.', 'Rechazado: sin vínculo entre alerta de tránsito y precintos.')}
            </text>

            <rect x="360" y="80" width="328" height="64" rx="8" fill="#ECFDF5" stroke="#059669" strokeWidth="1.5" />
            <text x="524" y="104" textAnchor="middle" fill="#065F46" fontSize="10.5" fontWeight="800">
              ✅ {t3('3 Preuves indexées (< 6 Mo)', '3 Targeted Indexed Proofs (< 6 MB)', '3 Pruebas indexadas (< 6 MB)')}
            </text>
            <text x="524" y="124" textAnchor="middle" fill="#047857" fontSize="9.5">
              {t3('Lettre voiture + Visas CEMAC + Scellés & Rendement.', 'Waybill + CEMAC Stamps + Seal Log & Yield Sheet.', 'Carta de porte + Visados CEMAC + Precintos y rendimiento.')}
            </text>
          </svg>
        </div>
      );

    case 'm8_visual_folders':
      return <VisualDataPackFolders lang={lang} />;

    case 'm9_dds_tree':
      return (
        <div className="my-4 rounded-xl border border-[#E2DFD7] bg-[#FBF9F5] p-4">
          <div className="mb-2 text-[11px] font-bold uppercase tracking-wider text-[#0C291E]">
            {t3(
              'Arbre de décision DDR & Fenêtre de 72 h',
              'DDS Grouping Decision Tree & 72h Edit Window',
              'Árbol de decisión DDD y Ventana de 72 h'
            )}
          </div>
          <svg viewBox="0 0 700 155" className="h-auto w-full" role="img" aria-label="DDS Decision Tree">
            {[
              { x: 12, title: t3('1. DDR UNIQUE', '1. SINGLE DDS', '1. DDD ÚNICA'), desc1: t3('1 conteneur · < 25 Mo', '1 container · < 25 MB', '1 contenedor · < 25 MB'), desc2: t3('Modifiable 72 h avant douane', 'Editable 72h pre-customs', 'Editable 72 h preaduana'), c: '#FFFFFF', b: '#059669' },
              { x: 242, title: t3('2. MULTI-LOTS', '2. MULTI-BATCH', '2. MULTILOTES'), desc1: t3('Flux réguliers <= 12 mois', 'Repeat lots <= 12 months', 'Flujos regulares <= 12 meses'), desc2: t3('Même essence / origine', 'Same species / origin', 'Misma especie / origen'), c: '#EFF6FF', b: '#2563EB' },
              { x: 472, title: '3. GROUP HEAD', desc1: t3('Fichiers > 25 Mo scindés', 'GeoJSON > 25 MB split', 'GeoJSON > 25 MB dividido'), desc2: t3('Membres figés (GROUPED)', 'Members lock (GROUPED)', 'Miembros fijados (GROUPED)'), c: '#FEF3C7', b: '#D97706' }
            ].map((k, idx) => (
              <g key={idx}>
                <rect x={k.x} y="10" width="215" height="84" rx="10" fill={k.c} stroke={k.b} strokeWidth="1.5" />
                <text x={k.x + 107} y="34" textAnchor="middle" fill="#0C291E" fontSize="11" fontWeight="800">{k.title}</text>
                <text x={k.x + 107} y="56" textAnchor="middle" fill="#334155" fontSize="10">{k.desc1}</text>
                <text x={k.x + 107} y="74" textAnchor="middle" fill="#475569" fontSize="9.5" fontWeight="600">{k.desc2}</text>
              </g>
            ))}
            <rect x="12" y="106" width="676" height="38" rx="8" fill="#0C291E" />
            <text x="350" y="129" textAnchor="middle" fill="#FCD34D" fontSize="10" fontWeight="700">
              {t3(
                'Règle d’or : Dès que le N° de Référence passe en douane UE, la DDR est verrouillée à vie (même avant 72 h) !',
                'Golden Rule: Once the Reference Number enters EU customs, the DDS locks permanently (even before 72h)!',
                'Regla de oro: ¡En cuanto el N.º de referencia entra en aduana UE, la DDD se bloquea de por vida (incluso antes de 72 h)!'
              )}
            </text>
          </svg>
        </div>
      );

    case 'm10_traces_wireframe':
      return (
        <div className="my-4 rounded-xl border border-[#E2DFD7] bg-white p-4 shadow-xs">
          <div className="mb-2 text-[11px] font-bold uppercase tracking-wider text-sky-900">
            {t3(
              'Aperçu simplifié du portail TRACES-NT (4 champs critiques annotés)',
              'Simplified TRACES-NT V3 Screen Preview (4 Critical Fields Annotated)',
              'Vista previa del portal TRACES-NT V3 (4 campos críticos anotados)'
            )}
          </div>
          <div className="overflow-hidden rounded-xl border border-slate-300 bg-slate-50">
            <div className="flex items-center justify-between bg-[#004494] px-3.5 py-2 text-[11px] font-bold text-white">
              <span>EU EUDR Information System (Acceptance / Production)</span>
              <span className="rounded bg-white/20 px-2 py-0.5 text-[10px]">
                {t3('E-mail perso + App EU Login', 'Personal Email + EU Login App', 'Correo personal + App EU Login')}
              </span>
            </div>
            <div className="grid gap-2.5 p-3.5 text-xs sm:grid-cols-2">
              <div className="rounded-lg border border-amber-300 bg-amber-50 p-2.5">
                <div className="text-[10px] font-bold text-amber-900">
                  {t3('Champ 2 · Référence interne', 'Field 2 · Internal Reference', 'Campo 2 · Referencia interna')}
                </div>
                <div className="mt-1 rounded border border-amber-300 bg-white px-2 py-1 font-mono text-[11px]">
                  CAR-SAPELLI-2026-01
                </div>
                <div className="mt-1 text-[10px] text-amber-950">
                  {t3('⚠️ Zéro espace · max 35 caractères', '⚠️ Zero spaces · max 35 chars', '⚠️ Cero espacios · máx. 35 caracteres')}
                </div>
              </div>

              <div className="rounded-lg border border-sky-300 bg-sky-50 p-2.5">
                <div className="text-[10px] font-bold text-sky-900">
                  {t3('Champ 4 · Lieu d’activité', 'Field 4 · Place of Activity', 'Campo 4 · Lugar de actividad')}
                </div>
                <div className="mt-1 rounded border border-sky-300 bg-white px-2 py-1 font-semibold text-[11px]">
                  {t3('BE (Port d’entrée UE, jamais RCA !)', 'BE (EU entry state, never CAR!)', 'BE (Estado entrada UE, ¡nunca RCA!)')}
                </div>
                <div className="mt-1 text-[10px] text-sky-950">
                  {t3('Pays où le bois entre en UE', 'Member State clearing customs', 'Estado miembro de despacho aduanero')}
                </div>
              </div>

              <div className="rounded-lg border border-emerald-300 bg-emerald-50 p-2.5">
                <div className="text-[10px] font-bold text-emerald-900">
                  {t3('Champ 5 · Masse nette & Essence', 'Field 5 · Net Mass & Species', 'Campo 5 · Masa neta y Especie')}
                </div>
                <div className="mt-1 rounded border border-emerald-300 bg-white px-2 py-1 text-[11px]">
                  22 400 kg (netWeight) · SH 4407 · Sapelli
                </div>
                <div className="mt-1 text-[10px] text-emerald-950">
                  {t3('Hors palettes · + nom latin', 'Excl. pallets · + Latin name', 'Sin palés · + nombre en latín')}
                </div>
              </div>

              <div className="rounded-lg border border-emerald-300 bg-emerald-50 p-2.5">
                <div className="text-[10px] font-bold text-emerald-900">
                  {t3('Champ 6 · GeoJSON & Confidentialité', 'Field 6 · GeoJSON & Privacy', 'Campo 6 · GeoJSON y Privacidad')}
                </div>
                <div className="mt-1 rounded border border-emerald-300 bg-white px-2 py-1 text-[11px]">
                  ☑ geoLocationConfidential = TRUE
                </div>
                <div className="mt-1 text-[10px] text-emerald-950">
                  {t3('Protège vos parcelles en aval (FAQ 3.6)', 'Shields plots downstream (FAQ 3.6)', 'Protege sus parcelas aguas abajo (FAQ 3.6)')}
                </div>
              </div>
            </div>
          </div>
        </div>
      );

    case 'm11_contract_split':
      return (
        <div className="my-4 grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-red-200 bg-red-50/70 p-4 text-xs">
            <div className="flex items-center gap-1.5 font-bold text-red-900">
              <ShieldAlert className="h-4 w-4 text-red-600" />
              <span>{t3('Clauses toxiques à refuser ❌', 'Toxic Clauses to Reject ❌', 'Cláusulas tóxicas a rechazar ❌')}</span>
            </div>
            <ul className="mt-2 space-y-1.5 text-[11px] text-red-950">
              <li>• {t3('« Le vendeur paie 100 % des surestaries quoi qu’il arrive »', '“Seller pays 100% of port demurrage unconditionally”', '«El vendedor paga el 100 % de las demoras pase lo que pase»')}</li>
              <li>• {t3('« Vos parcelles GPS restent publiques en aval »', '“Your plot polygons may be published openly”', '«Sus parcelas GPS quedan públicas aguas abajo»')}</li>
              <li>• {t3('« Ouvrez un compte TRACES-NT même en FOB »', '“Open a TRACES-NT account under FOB”', '«Abra una cuenta TRACES-NT incluso en FOB»')}</li>
            </ul>
          </div>

          <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 text-xs">
            <div className="flex items-center gap-1.5 font-bold text-emerald-950">
              <ShieldCheck className="h-4 w-4 text-emerald-700" />
              <span>{t3('Accord équilibré + SCBFE ✅', 'Balanced Deal + SCBFE Finance ✅', 'Acuerdo equilibrado + SCBFE ✅')}</span>
            </div>
            <ul className="mt-2 space-y-1.5 text-[11px] text-emerald-950">
              <li>• {t3('Délai dossier acheteur 5 à 7 jours avant embarquement FOB/CIF', '5–7 day Data Pack delivery pre-loading', 'Plazo paquete de datos 5–7 días antes del embarque FOB/CIF')}</li>
              <li>• {t3('geoLocationConfidential = TRUE + partage selon la faute', 'geoLocationConfidential = TRUE + fault-based hold split', 'geoLocationConfidential = TRUE + reparto según culpa')}</li>
              <li>• {t3('Cofinancement Art. 11(1) + Garantie Crédit RCA 60 %/70 %', 'Art. 11(1) co-funding + CAR 60%/70% Credit Guarantee', 'Cofinanciación Art. 11(1) + Garantía Crédito RCA 60 %/70 %')}</li>
            </ul>
          </div>
        </div>
      );

    case 'm1_forest_vs_degradation':
      return (
        <div className="my-4 grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 text-xs">
            <div className="font-bold text-emerald-950">
              {t3('Coupe sélective durable (AUTORISÉE)', 'Sustainable Selective Logging (ALLOWED)', 'Tala selectiva sostenible (PERMITIDA)')}
            </div>
            <p className="mt-1.5 text-[11px] leading-relaxed text-emerald-900">
              {t3(
                'Canopée maintenue, arbres semenciers préservés et plan de régénération approuvé : aucune déforestation ni dégradation.',
                'Canopy stays intact, seed trees remain, and an approved regeneration plan is active: zero deforestation or degradation.',
                'Dosel intacto, árboles semilleros conservados y plan de regeneración activo: cero deforestación o degradación.'
              )}
            </p>
          </div>
          <div className="rounded-xl border border-red-200 bg-red-50/70 p-4 text-xs">
            <div className="font-bold text-red-950">
              {t3('Dégradation / Conversion post-2020 (INTERDITE)', 'Post-2020 Degradation / Conversion (BANNED)', 'Degradación / Conversión post-2020 (PROHIBIDA)')}
            </div>
            <p className="mt-1.5 text-[11px] leading-relaxed text-red-900">
              {t3(
                'Conversion d’une forêt primaire en plantation, ou coupe rase sans régénération après le 31 déc. 2020 → lot bloqué.',
                'Converting primary forest into plantation, or clear-cutting without regeneration after 31 Dec 2020 → container blocked.',
                'Convertir bosque primario en plantación o tala rasa sin regeneración tras el 31 dic. 2020 → lote bloqueado.'
              )}
            </p>
          </div>
        </div>
      );

    case 'm6_eight_pillars_house':
      return (
        <div className="my-4 rounded-xl border border-[#E2DFD7] bg-[#FBF9F5] p-4">
          <div className="mb-2.5 text-[11px] font-bold uppercase tracking-wider text-[#0C291E]">
            {t3('Les 8 Piliers de Légalité Art. 2(40)', 'The 8 Art. 2(40) Legality Pillars', 'Los 8 Pilares de Legalidad Art. 2(40)')}
          </div>
          <div className="grid grid-cols-2 gap-2 text-[11px] sm:grid-cols-4">
            {[
              { n: '1', fr: 'Droits fonciers', en: 'Land-use rights', es: 'Derechos de uso', flag: false },
              { n: '2', fr: 'Environnement (EIES)', en: 'Environment (ESIA)', es: 'Ambiente (EIA)', flag: false },
              { n: '3', fr: 'Régénération forêt', en: 'Regeneration plan', es: 'Regeneración', flag: true },
              { n: '4', fr: 'Droits des tiers', en: 'Third-party rights', es: 'Derechos terceros', flag: false },
              { n: '5', fr: 'Droit du travail', en: 'Labour rights', es: 'Derecho laboral', flag: false },
              { n: '6', fr: 'Droits humains', en: 'Human rights', es: 'Derechos humanos', flag: false },
              { n: '7', fr: 'CLIP / FPIC signé', en: 'Signed FPIC', es: 'CLPI firmado', flag: true },
              { n: '8', fr: 'Taxes & douanes', en: 'Tax & customs', es: 'Tasas y aduanas', flag: true }
            ].map((p) => (
              <div
                key={p.n}
                className={`rounded-lg border p-2 ${
                  p.flag ? 'border-amber-300 bg-amber-50 text-amber-950' : 'border-emerald-200 bg-white text-slate-800'
                }`}
              >
                <div className="font-bold">#{p.n} · {t3(p.fr, p.en, p.es)}</div>
                {p.flag && (
                  <div className="mt-0.5 text-[10px] font-semibold text-amber-800">
                    {t3('Manque souvent', 'Often missing', 'Suele faltar')}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      );

    case 'm12_five_gates_lock':
      return (
        <div className="my-4 rounded-xl border border-[#E2DFD7] bg-[#FBF9F5] p-4">
          <div className="mb-2.5 text-[11px] font-bold uppercase tracking-wider text-[#0C291E]">
            {t3(
              'Score Final : 40 % assisté par certification · 30 % GeoJSON = Verrou Dur',
              'Readiness Split: 40% Audit-Assisted · 30% Plot GeoJSON = Hard Lock',
              'Puntaje Final: 40 % asistido por certificación · 30 % GeoJSON = Candado Duro'
            )}
          </div>
          <div className="grid gap-2 text-[11px] sm:grid-cols-5">
            {[
              { title: '15% M1–M3', subFr: 'Rôle & Scope', subEn: 'Role & Scope', subEs: 'Rol y Alcance', tone: 'bg-emerald-50 border-emerald-200 text-emerald-950' },
              { title: '30% M4', subFr: 'GeoJSON (VERROU)', subEn: 'GeoJSON (LOCKED)', subEs: 'GeoJSON (CANDADO)', tone: 'bg-red-50 border-red-300 text-red-950 font-bold' },
              { title: '20% M5', subFr: 'Ségrégation (FSC/PAFC)', subEn: 'Segregation (CoC)', subEs: 'Segregación (CdC)', tone: 'bg-amber-50 border-amber-300 text-amber-950' },
              { title: '20% M6–M7', subFr: 'Légalité (OLB/FSC)', subEn: 'Legality (Audit)', subEs: 'Legalidad (Audit)', tone: 'bg-amber-50 border-amber-300 text-amber-950' },
              { title: '15% M8–M10', subFr: 'Dossier acheteur & DDR', subEn: 'Data Pack & DDS', subEs: 'Paquete y DDD', tone: 'bg-emerald-50 border-emerald-200 text-emerald-950' }
            ].map((g) => (
              <div key={g.title} className={`rounded-lg border p-2.5 text-center ${g.tone}`}>
                <div className="font-bold">{g.title}</div>
                <div className="mt-0.5">{t3(g.subFr, g.subEn, g.subEs)}</div>
              </div>
            ))}
          </div>
        </div>
      );

    default:
      return null;
  }
};

export const VisualDataPackFolders: React.FC<{ lang: 'fr' | 'en' | 'es' }> = ({ lang }) => {
  const t3 = (fr: string, en: string, es: string) =>
    lang === 'fr' ? fr : lang === 'es' ? es : en;
  const folders = [
    {
      code: '00',
      nameFr: 'Fiche de Garde (.pdf + .json)',
      nameEn: 'Batch Cover Sheet (.pdf + .json)',
      nameEs: 'Hoja de Portada (.pdf + .json)',
      descFr: 'Poids net (kg hors palettes), essence latine, code SH et case Confidentialité.',
      descEn: 'Net weight (kg excl. pallets), Latin species, HS code, privacy flag.',
      descEs: 'Peso neto (kg sin palés), especie en latín, código SA y casilla de privacidad.',
      badge: 'PDF + JSON'
    },
    {
      code: '01',
      nameFr: 'Géolocalisation GeoJSON',
      nameEn: 'Plot Geolocation (GeoJSON)',
      nameEs: 'Geolocalización GeoJSON',
      descFr: 'Parcelles récoltées uniquement, WGS84 à 6 décimales.',
      descEn: 'Harvest plots only, WGS84 at 6 decimal places.',
      descEs: 'Solo parcelas aprovechadas, WGS84 con 6 decimales.',
      badge: `< ${eudrRules.dataPackSchema.maxGeoJsonMb} ${t3('Mo', 'MB', 'MB')}`
    },
    {
      code: '02',
      nameFr: 'Légalité — 8 Piliers Art. 2(40)',
      nameEn: 'Legality — 8 Art. 2(40) Pillars',
      nameEs: 'Legalidad — 8 Pilares Art. 2(40)',
      descFr: 'Pièces A à H nommées sans accents ni espaces.',
      descEn: 'Indexed Pillar01..Pillar08 PDFs without spaces/accents.',
      descEs: 'Documentos A–H nombrados sin tildes ni espacios.',
      badge: `< ${eudrRules.dataPackSchema.lowBandwidthTargetPdfMb} ${t3('Mo/PDF', 'MB/PDF', 'MB/PDF')}`
    },
    {
      code: '03',
      nameFr: 'Chaîne de Contrôle & Transit',
      nameEn: 'Mill Yield & Transit Corridor',
      descFr: 'Registre scierie (séparation Parc A/B) + scellés Douala.',
      descEn: 'Mill yard segregation log + Douala CEMAC transit seals.',
      badge: t3('Rendement', 'CoC & Seals', 'Rendimiento')
    },
    {
      code: '04–05',
      nameFr: 'CITES, Atténuation & Certificats',
      nameEn: 'CITES, Mitigation & Voluntary Certs',
      descFr: 'Permis CITES si listé, réponses Art. 11, FSC/PAFC/OLB.',
      descEn: 'CITES permits if listed, Art. 11 proofs, FSC/PAFC/OLB.',
      badge: '5 ans / yrs'
    }
  ];

  return (
    <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
      {folders.map((f) => (
        <div
          key={f.code}
          className="flex flex-col justify-between rounded-xl border border-[#E2DFD7] bg-[#FBF9F5] p-3.5 text-xs"
        >
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 font-bold text-[#0C291E]">
                {f.code === '00' ? (
                  <FileCheck2 className="h-4 w-4 text-emerald-700" />
                ) : f.code === '01' ? (
                  <MapPin className="h-4 w-4 text-emerald-700" />
                ) : f.code === '03' ? (
                  <Truck className="h-4 w-4 text-emerald-700" />
                ) : f.code === '04–05' ? (
                  <Trees className="h-4 w-4 text-emerald-700" />
                ) : (
                  <FolderOpen className="h-4 w-4 text-emerald-700" />
                )}
                <span>{t3(`Dossier ${f.code}`, `Folder ${f.code}`, `Carpeta ${f.code}`)}</span>
              </span>
              <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-900">
                {f.badge}
              </span>
            </div>
            <div className="mt-1.5 font-bold text-slate-900">{t3(f.nameFr, f.nameEn, f.nameEs ?? f.nameEn)}</div>
            <p className="mt-1 text-[11px] leading-relaxed text-slate-600">
              {t3(f.descFr, f.descEn, f.descEs ?? f.descEn)}
            </p>
          </div>
          <div className="mt-2 flex items-center gap-1 text-[10px] font-semibold text-slate-500">
            <FileArchive className="h-3 w-3" />
            <span>{t3('Nommage ASCII propre', 'Clean ASCII filename', 'Nombre ASCII limpio')}</span>
          </div>
        </div>
      ))}
    </div>
  );
};

export const CapstoneReadinessGauge: React.FC<{
  scorePct: number;
  status: ReadinessBreakdown['status'];
  pillarScores: ReadinessBreakdown['pillarScores'];
  hardLocks: string[];
  lang: 'fr' | 'en' | 'es';
}> = ({ scorePct, status, pillarScores, hardLocks, lang }) => {
  const t3 = (fr: string, en: string, es: string) =>
    lang === 'fr' ? fr : lang === 'es' ? es : en;
  const radius = 44;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (Math.max(0, Math.min(100, scorePct)) / 100) * circumference;
  const isAmber = status === 'AMBER' || status === 'AMBER_BLOCKED_BY_GEOJSON';
  const strokeColor = status === 'GREEN' ? '#059669' : isAmber ? '#D97706' : '#DC2626';

  const pillars = [
    {
      label: t3('M1–3 Rôle & Éligibilité', 'M1–3 Role & Scope', 'M1–3 Rol y Alcance'),
      val: pillarScores.eligibilityAndRole,
      max: 15,
      locked: false
    },
    {
      label: t3('M4 GeoJSON Parcellaire', 'M4 Plot GeoJSON', 'M4 GeoJSON Parcela'),
      val: pillarScores.geolocation,
      max: 30,
      locked: hardLocks.includes('plot_level_geojson')
    },
    {
      label: t3('M5 Scierie & Transit Douala', 'M5 Mill & Douala Transit', 'M5 Aserradero y Tránsito Duala'),
      val: pillarScores.segregationAndTransit,
      max: 20,
      locked:
        hardLocks.includes('car_douala_transit_seals') ||
        hardLocks.includes('mass_balance_or_mixing_disqualification')
    },
    {
      label: t3('M6–7 Légalité & Atténuation', 'M6–7 Legality & Mitigation', 'M6–7 Legalidad y Mitigación'),
      val: pillarScores.legalityAndMitigation,
      max: 20,
      locked: hardLocks.includes('cites_permits_missing')
    },
    {
      label: t3('M8–10 Dossier acheteur & DDR', 'M8–10 Data Pack & DDS', 'M8–10 Paquete y DDD'),
      val: pillarScores.dataPackAndDds,
      max: 15,
      locked: false
    }
  ];

  return (
    <div className="grid items-center gap-4 sm:grid-cols-12">
      <div className="flex flex-col items-center justify-center sm:col-span-4">
        <svg viewBox="0 0 120 120" className="h-28 w-28" role="img" aria-label="Readiness Gauge">
          <circle cx="60" cy="60" r={radius} fill="none" stroke="#E2DFD7" strokeWidth="10" />
          <circle
            cx="60"
            cy="60"
            r={radius}
            fill="none"
            stroke={strokeColor}
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
            transform="rotate(-90 60 60)"
          />
          <text x="60" y="58" textAnchor="middle" fill="#0C291E" fontSize="22" fontWeight="800">
            {scorePct}%
          </text>
          <text x="60" y="75" textAnchor="middle" fill={strokeColor} fontSize="9.5" fontWeight="800">
            {status === 'GREEN'
              ? t3('PRÊT UE', 'READY', 'LISTO UE')
              : isAmber
                ? t3('EN COURS', 'PROGRESS', 'EN CURSO')
                : t3('BLOQUÉ', 'BLOCKED', 'BLOQUEADO')}
          </text>
        </svg>
      </div>

      <div className="space-y-2 sm:col-span-8">
        {pillars.map((p) => {
          const pct = Math.round((p.val / p.max) * 100);
          return (
            <div key={p.label} className="space-y-1">
              <div className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-1.5 font-semibold text-slate-800">
                  {p.locked && <Lock className="h-3 w-3 text-red-600" />}
                  <span>{p.label}</span>
                </span>
                <span className="font-bold text-[#0C291E]">
                  {p.val}/{p.max}
                </span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200">
                <div
                  className={`h-full rounded-full ${
                    p.locked ? 'bg-red-500' : pct >= 80 ? 'bg-emerald-600' : 'bg-amber-500'
                  }`}
                  style={{ width: `${Math.max(p.val > 0 ? 6 : 0, pct)}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

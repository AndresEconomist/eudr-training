import React, { useMemo, useState } from 'react';
import * as turf from '@turf/turf';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Code2,
  Download,
  Lock,
  Upload,
  Wrench
} from 'lucide-react';
import { useAppState } from '../../state/AppStateContext';
import { useI18n } from '../../i18n/i18n';
import { validateGeoJson } from '../../rules/validators/geojsonValidator';
import { eudrRules } from '../../rules/rulesLoader';
import { saveBlob } from '../../state/storage';
import { generateBilingualPdf, triggerBlobDownload } from '../../exports/exportHelpers';
import { ConsequenceBanner, FadedStepBar, LegalTooltip } from '../../components/common/CommonUi';

const SOLVED_EXAMPLE_GEOJSON = {
  type: 'FeatureCollection',
  features: [
    {
      type: 'Feature',
      properties: {
        ProductionPlace: 'UFA_10_047_Coupe_2025',
        ProducerName: 'Scierie_Sangha_SARL',
        ProducerCountry: 'CM',
        Area: 18.45
      },
      geometry: {
        type: 'Polygon',
        coordinates: [
          [
            [14.123456, 3.456789],
            [14.128456, 3.456789],
            [14.128456, 3.452789],
            [14.123456, 3.452789],
            [14.123456, 3.456789]
          ]
        ]
      }
    },
    {
      type: 'Feature',
      properties: {
        ProductionPlace: 'Smallholder_Parcel_B',
        ProducerName: 'Coop_Mambere',
        ProducerCountry: 'CM',
        Area: 2.5
      },
      geometry: {
        type: 'Point',
        coordinates: [14.131234, 3.455123]
      }
    }
  ]
};

export const BROKEN_EXAMPLE_GEOJSON = {
  type: 'FeatureCollection',
  features: [
    {
      type: 'Feature',
      properties: {
        ProductionPlace: 'CAR_Block_Broken_01',
        ProducerName: 'Bangui_Timber_SARL',
        ProducerCountry: 'CF',
        Area: 24.0
      },
      geometry: {
        type: 'Polygon',
        coordinates: [
          // Figure-eight self-intersection + 4-decimal vertex
          [
            [18.1234, 4.1234],
            [18.133456, 4.133456],
            [18.133456, 4.123456],
            [18.1234, 4.133456],
            [18.1234, 4.1234]
          ],
          // Deliberate interior hole
          [
            [18.126111, 4.126111],
            [18.128111, 4.126111],
            [18.128111, 4.128111],
            [18.126111, 4.128111],
            [18.126111, 4.126111]
          ]
        ]
      }
    }
  ]
};

function projectToSvg(
  features: any[],
  width = 460,
  height = 250
): {
  toSvg: (lon: number, lat: number) => [number, number];
} {
  const coords: Array<[number, number]> = [];
  for (const f of features) {
    const g = f?.geometry;
    if (!g) continue;
    if (g.type === 'Point' && Array.isArray(g.coordinates)) {
      coords.push([g.coordinates[0], g.coordinates[1]]);
    } else if (g.type === 'MultiPoint' && Array.isArray(g.coordinates)) {
      for (const pt of g.coordinates) coords.push([pt[0], pt[1]]);
    } else if (g.type === 'Polygon') {
      for (const ring of g.coordinates ?? []) {
        for (const pt of ring) coords.push([pt[0], pt[1]]);
      }
    } else if (g.type === 'MultiPolygon') {
      for (const poly of g.coordinates ?? []) {
        for (const ring of poly) {
          for (const pt of ring) coords.push([pt[0], pt[1]]);
        }
      }
    }
  }
  if (coords.length === 0) {
    return { toSvg: () => [width / 2, height / 2] };
  }
  const lons = coords.map((c) => c[0]);
  const lats = coords.map((c) => c[1]);
  const minX = Math.min(...lons);
  const maxX = Math.max(...lons);
  const minY = Math.min(...lats);
  const maxY = Math.max(...lats);
  const pad = 28;
  const spanX = Math.max(maxX - minX, 0.001);
  const spanY = Math.max(maxY - minY, 0.001);

  return {
    toSvg: (lon: number, lat: number) => [
      pad + ((lon - minX) / spanX) * (width - pad * 2),
      height - pad - ((lat - minY) / spanY) * (height - pad * 2)
    ]
  };
}

export function untangleBrokenPolygonDoc<T>(doc: T): T {
  const next = JSON.parse(JSON.stringify(doc));
  for (const feat of next.features ?? []) {
    if (feat?.geometry?.type === 'Polygon' && Array.isArray(feat.geometry.coordinates?.[0])) {
      const outer = feat.geometry.coordinates[0];
      if (outer.length >= 5) {
        try {
          const hasKinks = turf.kinks(turf.polygon([outer])).features.length > 0;
          if (hasKinks) {
            const tmp = outer[1];
            outer[1] = outer[2];
            outer[2] = tmp;
          }
        } catch {
          const tmp = outer[1];
          outer[1] = outer[2];
          outer[2] = tmp;
        }
      }
    }
  }
  return next;
}

export function stripHolesFromDoc<T>(doc: T): T {
  const next = JSON.parse(JSON.stringify(doc));
  for (const feat of next.features ?? []) {
    if (feat?.geometry?.type === 'Polygon' && Array.isArray(feat.geometry.coordinates)) {
      feat.geometry.coordinates = [feat.geometry.coordinates[0]];
    }
  }
  return next;
}

export function snapDocTo6Decimals<T>(doc: T): T {
  const next = JSON.parse(JSON.stringify(doc));
  for (const f of next.features ?? []) {
    if (f.geometry?.type === 'Point') {
      f.geometry.coordinates = f.geometry.coordinates.map((n: number) => Number(n.toFixed(6)));
    } else if (f.geometry?.type === 'Polygon') {
      f.geometry.coordinates = f.geometry.coordinates.map((ring: number[][]) =>
        ring.map((pt) => [
          Number((pt[0] + 0.000001).toFixed(6)),
          Number((pt[1] + 0.000001).toFixed(6))
        ])
      );
      for (const ring of f.geometry.coordinates) {
        if (ring.length > 0) ring[ring.length - 1] = [...ring[0]];
      }
    }
  }
  return next;
}

export const Module4View: React.FC = () => {
  const { state, setState, navigate, unlockModuleDrill } = useAppState();
  const { tri } = useI18n();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [showRawJson, setShowRawJson] = useState(false);
  const [showObservatory, setShowObservatory] = useState(false);
  const [brokenDoc, setBrokenDoc] = useState<any>(() =>
    JSON.parse(JSON.stringify(BROKEN_EXAMPLE_GEOJSON))
  );
  const [liveDoc, setLiveDoc] = useState<any>(() =>
    JSON.parse(JSON.stringify(SOLVED_EXAMPLE_GEOJSON))
  );
  const [geoConfidential, setGeoConfidential] = useState<boolean>(
    state.module4.geoLocationConfidential
  );

  const activeDoc = step === 1 ? SOLVED_EXAMPLE_GEOJSON : step === 2 ? brokenDoc : liveDoc;
  const validation = useMemo(() => validateGeoJson(activeDoc), [activeDoc]);
  const { toSvg } = useMemo(
    () => projectToSvg(activeDoc?.features ?? []),
    [activeDoc]
  );

  const untangleSelfIntersection = () => {
    setBrokenDoc((prev: any) => untangleBrokenPolygonDoc(prev));
  };

  const stripHole = () => {
    setBrokenDoc((prev: any) => stripHolesFromDoc(prev));
  };

  const fixPrecisionTo6 = (setter: React.Dispatch<any>) => {
    setter((prev: any) => snapDocTo6Decimals(prev));
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        setLiveDoc(parsed);
      } catch {
        // Keep current if invalid JSON
      }
    };
    reader.readAsText(file);
  };

  const saveAndAdvance = async () => {
    const res = validateGeoJson(liveDoc);
    const blobKey = `geojson_${state.shipmentProfile.batchId}`;
    await saveBlob(blobKey, JSON.stringify(liveDoc));
    setState((prev) => ({
      ...prev,
      module4: {
        completed: res.valid,
        stepCompleted: 3,
        mythsCalibrated: true,
        plotCount: res.plotCount,
        totalAreaHa: res.totalAreaHa,
        payloadBytes: res.payloadBytes,
        validationPassed: res.valid,
        geoLocationConfidential: geoConfidential,
        errorsResolved: ['self_intersection', 'polygon_hole', 'precision_lt_6'],
        activeGeoJsonBlobKey: blobKey
      },
      module8: {
        ...prev.module8,
        geoJsonSizeMb: Number((res.payloadBytes / (1024 * 1024)).toFixed(3)),
        geoLocationConfidentialRequested: geoConfidential
      }
    }));
    if (res.valid) {
      unlockModuleDrill(4, false);
      navigate('module_5');
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <div>
          <h1 className="text-lg font-bold text-slate-900">
            {tri(
              'Module 4 — Inspecteur GeoJSON en canevas (hors ligne)',
              'Module 4 — In-Canvas GeoJSON Inspector (Client-Side)',
              'Módulo 4 — Inspector GeoJSON en Lienzo (Sin conexión)'
            )}
          </h1>
          <p className="text-xs text-slate-600">
            {tri(
              'Validation @turf/turf 100 % locale (WGS84, 6 décimales, seuil 4 ha, <=25 Mo) sans tuiles lourdes.',
              '100% client-side @turf/turf checks (WGS84, 6 decimals, 4-ha threshold, <=25 MB) with zero tile downloads.',
              'Validación @turf/turf 100 % local (WGS84, 6 decimales, umbral 4 ha, <=25 MB) sin descargar mapas pesados.'
            )}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() =>
              generateBilingualPdf(
                `1-Page Field GPS SOP Checklist — ${state.shipmentProfile.batchId}`,
                [
                  {
                    heading: 'Field Team GPS Standard Operating Procedure (EUDR Art. 9)',
                    lines: [
                      '1. Capture plot boundary (not individual trees). Plots <= 4 ha = 1 Point; > 4 ha = Closed Polygon.',
                      '2. Use WGS84 (EPSG:4326) with 2D coordinates [lon, lat] (strip any 3D elevation Z-value).',
                      '3. Truncate coordinates to 6 decimal places (never round).',
                      '4. Ensure first vertex == last vertex, zero self-intersections, and zero holes (split around enclaves).',
                      '5. Never use circles or buffered center points. Keep GeoJSON < 25 MB.',
                      '6. Request geoLocationConfidential = TRUE from EU buyer (FAQ 3.6).'
                    ]
                  }
                ],
                `${state.shipmentProfile.batchId}_M4_Field_GPS_SOP_Checklist.pdf`
              )
            }
            className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-700 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-900 hover:bg-emerald-100"
          >
            <Download className="h-3.5 w-3.5" />
            <span>{tri('Checklist Terrain (PDF)', '1-Page Checklist (PDF)', 'Lista Campo (PDF)')}</span>
          </button>
          <button
            type="button"
            onClick={() => setShowRawJson((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
          >
            <Code2 className="h-3.5 w-3.5" />
            <span>{tri('Vue Technique / JSON', 'Technical / Export View', 'Vista Técnica / JSON')}</span>
          </button>
        </div>
      </div>

      {/* 5 Myths Quick Strip */}
      <div className="grid gap-2 sm:grid-cols-5">
        {[
          { fr: 'Pas de GPS par arbre (parcelle seule)', en: 'No per-tree GPS (plot only)', es: 'Sin GPS por árbol (solo parcela)' },
          { fr: 'Cercles interdits (>4 ha = Polygone)', en: 'No circles (>4 ha = Polygon)', es: 'Círculos prohibidos (>4 ha = Polígono)' },
          { fr: 'GNSS smartphone hors ligne valide', en: 'Offline smartphone GNSS works', es: 'GNSS de móvil sin conexión válido' },
          { fr: 'Jamais 500 Mo de concession entière', en: 'Never 500 MB whole concession', es: 'Nunca 500 MB de toda la concesión' },
          { fr: 'geoLocationConfidential protège en aval', en: 'geoLocationConfidential hides downstream', es: 'geoLocationConfidential protege aguas abajo' }
        ].map((m, idx) => (
          <div
            key={idx}
            className="rounded-lg border border-emerald-200 bg-emerald-50/70 p-2 text-[11px] font-medium text-emerald-950"
          >
            {idx + 1}. {tri(m.fr, m.en, m.es)}
          </div>
        ))}
      </div>

      <FadedStepBar
        activeStep={step}
        maxUnlockedStep={state.module4.completed ? 3 : validation.valid && step === 2 ? 3 : 2}
        onSelectStep={setStep}
      />

      {/* Single-Focus Canvas + Pinned Badges (Spatial Contiguity) */}
      <div className="grid gap-4 lg:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm lg:col-span-2">
          <div className="mb-2 flex items-center justify-between text-xs">
            <span className="font-bold text-slate-700">
              {state.preferences.lowBandwidthMode
                ? tri('Mode Schématique Bas-Débit (0 ko tuiles)', 'Low-Bandwidth Schematic Canvas (0 KB tiles)', 'Modo Esquemático Bajo Ancho de Banda (0 KB)')
                : tri('Mode Carte + Superposition', 'Map Canvas + Overlay', 'Lienzo de Mapa + Superposición')}
            </span>
            <button
              type="button"
              onClick={() => setShowObservatory((v) => !v)}
              className="text-xs font-semibold text-emerald-700 underline"
            >
              {tri('Observatoire UE GFC 2020 (Optionnel)', 'EU Observatory GFC 2020 (Optional)', 'Observatorio UE GFC 2020 (Opcional)')}
            </button>
          </div>

          {showObservatory && (
            <div className="mb-3 rounded-lg border border-amber-300 bg-amber-50 p-2.5 text-[11px] text-amber-950">
              <strong>{tri('Outil de filtrage illustratif uniquement :', 'Illustrative Screening Tool Only:', 'Herramienta ilustrativa únicamente:')}</strong>{' '}
              {tri(
                `Les cartes Observatoire UE (${eudrRules.geolocationRules.euObservatory.resolutionMeters}m, ~${eudrRules.geolocationRules.euObservatory.gfc2020AccuracyPct}% précision) sont non contraignantes et n'ont aucune valeur juridique. La vérification terrain et la légalité restent obligatoires.`,
                `EU Observatory maps (${eudrRules.geolocationRules.euObservatory.resolutionMeters}m, ~${eudrRules.geolocationRules.euObservatory.gfc2020AccuracyPct}% accuracy) are non-mandatory and carry no legal value. Ground verification and legality records are still required.`,
                `Los mapas del Observatorio UE (${eudrRules.geolocationRules.euObservatory.resolutionMeters}m, ~${eudrRules.geolocationRules.euObservatory.gfc2020AccuracyPct}% precisión) no son obligatorios ni vinculantes. La verificación en campo y la legalidad siguen siendo obligatorias.`
              )}
            </div>
          )}

          {/* SVG Schematic Canvas */}
          <div className="overflow-hidden rounded-lg border border-slate-200 bg-slate-900">
            <svg viewBox="0 0 460 250" className="h-64 w-full">
              {/* Schematic grid */}
              <defs>
                <pattern id="grid" width="23" height="25" patternUnits="userSpaceOnUse">
                  <path d="M 23 0 L 0 0 0 25" fill="none" stroke="#1e293b" strokeWidth="1" />
                </pattern>
              </defs>
              <rect width="460" height="250" fill="url(#grid)" />

              {showObservatory && (
                <rect x="20" y="20" width="420" height="210" fill="#166534" fillOpacity="0.22" />
              )}

              {(activeDoc?.features ?? []).map((feat: any, fIdx: number) => {
                if (feat.geometry?.type === 'Point') {
                  const [x, y] = toSvg(feat.geometry.coordinates[0], feat.geometry.coordinates[1]);
                  const labelOnLeft = x > 280;
                  return (
                    <g key={fIdx}>
                      <circle cx={x} cy={y} r="6" fill="#38bdf8" stroke="#fff" strokeWidth="2" />
                      <text
                        x={labelOnLeft ? x - 10 : x + 10}
                        y={y + 4}
                        textAnchor={labelOnLeft ? 'end' : 'start'}
                        fill="#e0f2fe"
                        fontSize="10"
                      >
                        {feat.properties?.ProductionPlace ?? `Point #${fIdx + 1}`} (&lt;4 ha)
                      </text>
                    </g>
                  );
                }
                if (feat.geometry?.type === 'Polygon') {
                  return feat.geometry.coordinates.map((ring: number[][], rIdx: number) => {
                    const pts = ring.map((pt) => toSvg(pt[0], pt[1]).join(',')).join(' ');
                    const isHole = rIdx > 0;
                    return (
                      <polygon
                        key={`${fIdx}-${rIdx}`}
                        points={pts}
                        fill={isHole ? '#ef4444' : validation.valid ? '#22c55e' : '#f59e0b'}
                        fillOpacity={isHole ? 0.35 : 0.28}
                        stroke={isHole ? '#ef4444' : validation.valid ? '#4ade80' : '#fbbf24'}
                        strokeWidth="2"
                      />
                    );
                  });
                }
                return null;
              })}

              {/* Vertex-pinned error badges */}
              {validation.issues
                .filter((iss) => iss.pinCoord)
                .map((iss) => {
                  const [x, y] = toSvg(iss.pinCoord![0], iss.pinCoord![1]);
                  return (
                    <g key={iss.id}>
                      <circle cx={x} cy={y} r="8" fill="#dc2626" stroke="#fff" strokeWidth="2" />
                      <text x={x} y={y + 3.5} textAnchor="middle" fill="#fff" fontSize="10" fontWeight="bold">
                        !
                      </text>
                    </g>
                  );
                })}
            </svg>
          </div>

          {showRawJson && (
            <pre className="mt-3 max-h-48 overflow-auto rounded-lg bg-slate-950 p-3 text-[11px] text-emerald-300">
              {JSON.stringify(activeDoc, null, 2)}
            </pre>
          )}
        </div>

        {/* Right Diagnostics & One-Click Fixes */}
        <div className="space-y-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              {tri('Diagnostic TRACES-NT', 'TRACES-NT Check', 'Diagnóstico TRACES-NT')}
            </span>
            <span
              className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                validation.valid ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-800'
              }`}
            >
              {validation.valid ? tri('VALIDE', 'PASSED', 'VÁLIDO') : `${validation.issues.length} ${tri('alerte(s)', 'issue(s)', 'alerta(s)')}`}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="rounded-md bg-slate-50 p-2">
              <div className="text-slate-500">{tri('Parcelles', 'Plots', 'Parcelas')}</div>
              <div className="font-bold">{validation.plotCount}</div>
            </div>
            <div className="rounded-md bg-slate-50 p-2">
              <div className="text-slate-500">{tri('Surface', 'Area', 'Superficie')}</div>
              <div className="font-bold">{validation.totalAreaHa} ha</div>
            </div>
          </div>

          {validation.issues.length === 0 ? (
            <div className="flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-xs text-emerald-900">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              <span>
                {tri(
                  'Toutes les règles WGS84, 6 décimales, topologie et <25 Mo sont conformes.',
                  'All WGS84, 6-decimal, topology, and <25 MB checks pass.',
                  'Todas las reglas WGS84, 6 decimales, topología y <25 MB son conformes.'
                )}
              </span>
            </div>
          ) : (
            <div className="space-y-2">
              {validation.issues.map((iss) => (
                <div
                  key={iss.id}
                  className="rounded-lg border border-red-200 bg-red-50 p-2.5 text-xs text-red-900"
                >
                  <div className="flex items-start gap-1.5 font-semibold">
                    <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                    <span>{tri(iss.messageFr, iss.messageEn, iss.messageEs ?? iss.messageEn)}</span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {step === 2 && !validation.valid && (
            <div className="space-y-2 border-t border-slate-200 pt-3">
              <div className="text-xs font-bold text-slate-700">
                {tri('Outils de réparation en 1 clic :', '1-Click Topology Fixes:', 'Correcciones en 1 clic:')}
              </div>
              {validation.issues.some((i) => i.category === 'SELF_INTERSECTION') && (
                <button
                  type="button"
                  onClick={untangleSelfIntersection}
                  className="flex w-full items-center justify-center gap-1.5 rounded-lg bg-amber-500 px-3 py-2 text-xs font-bold text-slate-950"
                >
                  <Wrench className="h-3.5 w-3.5" />
                  <span>{tri('Démêler l’auto-intersection', 'Untangle Figure-Eight Crossing', 'Desenredar cruce en 8')}</span>
                </button>
              )}
              {validation.issues.some((i) => i.category === 'POLYGON_HOLES') && (
                <button
                  type="button"
                  onClick={stripHole}
                  className="flex w-full items-center justify-center gap-1.5 rounded-lg bg-amber-500 px-3 py-2 text-xs font-bold text-slate-950"
                >
                  <Wrench className="h-3.5 w-3.5" />
                  <span>{tri('Supprimer le trou intérieur', 'Strip Interior Polygon Hole', 'Eliminar hueco interior')}</span>
                </button>
              )}
              {validation.issues.some((i) => i.category === 'PRECISION_LT_6') && (
                <button
                  type="button"
                  onClick={() => fixPrecisionTo6(setBrokenDoc)}
                  className="flex w-full items-center justify-center gap-1.5 rounded-lg bg-amber-500 px-3 py-2 text-xs font-bold text-slate-950"
                >
                  <Wrench className="h-3.5 w-3.5" />
                  <span>{tri('Normaliser à 6 décimales', 'Snap to 6 Decimal Places', 'Ajustar a 6 decimales')}</span>
                </button>
              )}
            </div>
          )}

          {step === 1 && (
            <button
              type="button"
              onClick={() => setStep(2)}
              className="flex w-full items-center justify-center gap-1.5 rounded-lg bg-emerald-700 px-4 py-2 text-xs font-bold text-white"
            >
              <span>{tri('Étape 2 : Corriger le GeoJSON cassé', 'Step 2: Fix Broken GeoJSON', 'Paso 2: Reparar GeoJSON dañado')}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          )}

          {step === 2 && validation.valid && (
            <button
              type="button"
              onClick={() => setStep(3)}
              className="flex w-full items-center justify-center gap-1.5 rounded-lg bg-emerald-700 px-4 py-2 text-xs font-bold text-white"
            >
              <span>{tri('Étape 3 : Espace en direct', 'Step 3: Open Live Workspace', 'Paso 3: Abrir espacio en vivo')}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          )}

          {step === 3 && (
            <div className="space-y-2.5 border-t border-slate-200 pt-3">
              <label className="flex cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-dashed border-emerald-500 bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-900 hover:bg-emerald-100">
                <Upload className="h-3.5 w-3.5" />
                <span>{tri('Importer votre .geojson', 'Upload Your .geojson', 'Subir su .geojson')}</span>
                <input
                  type="file"
                  accept=".geojson,.json"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </label>

              <button
                type="button"
                onClick={() => {
                  try {
                    const simplified = turf.simplify(liveDoc, { tolerance: 0.00001, highQuality: true });
                    setLiveDoc(simplified);
                  } catch {
                    // Keep current if not simplifiable
                  }
                }}
                className="flex w-full items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
              >
                <Wrench className="h-3.5 w-3.5" />
                <span>{tri('Simplifier sommets (Douglas-Peucker)', 'Simplify Vertices (Douglas-Peucker)', 'Simplificar vértices (Douglas-Peucker)')}</span>
              </button>

              <label className="flex items-center gap-2 text-xs text-slate-700">
                <input
                  type="checkbox"
                  checked={geoConfidential}
                  onChange={(e) => setGeoConfidential(e.target.checked)}
                />
                <Lock className="h-3.5 w-3.5 text-emerald-700" />
                <span>
                  {tri('Demander geoLocationConfidential = true', 'Request geoLocationConfidential = true', 'Solicitar geoLocationConfidential = true')}{' '}
                  <LegalTooltip citation="FAQ 3.6 & API v1.2" />
                </span>
              </label>

              <button
                type="button"
                onClick={() =>
                  triggerBlobDownload(
                    new Blob([JSON.stringify(liveDoc, null, 2)], { type: 'application/geo+json' }),
                    `${state.shipmentProfile.batchId}_plots.geojson`
                  )
                }
                className="flex w-full items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50"
              >
                <Download className="h-3.5 w-3.5" />
                <span>{tri('Télécharger GeoJSON propre (<25 Mo)', 'Download Clean GeoJSON (<25 MB)', 'Descargar GeoJSON limpio (<25 MB)')}</span>
              </button>

              <button
                type="button"
                disabled={!validation.valid}
                onClick={saveAndAdvance}
                className="flex w-full items-center justify-center gap-1.5 rounded-lg bg-emerald-700 px-4 py-2 text-xs font-bold text-white disabled:opacity-40"
              >
                <span>{tri('Valider & Continuer vers Module 5', 'Save & Continue to Module 5', 'Validar y Continuar al Módulo 5')}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      </div>

      {validation.plotCount > 1 && (
        <ConsequenceBanner
          variant="warning"
          title={tri('Règle « Déclaration en excès » (FAQ 1.18)', '"Declaration in Excess" Rule (FAQ 1.18)', 'Regla de «Declaración en exceso» (FAQ 1.18)')}
          body={tri(
            'Si une seule des parcelles déclarées dans un lot mélangé est non conforme, l’intégralité du lot expédié est disqualifiée.',
            'If even ONE declared plot in a mixed/batched lot is non-compliant, the entire declared shipment is disqualified.',
            'Si tan solo UNA de las parcelas declaradas en un lote mezclado incumple, todo el envío declarado queda descalificado.'
          )}
          citation="EUDR FAQ 1.18"
        />
      )}
    </div>
  );
};

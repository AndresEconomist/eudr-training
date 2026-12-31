import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, FileArchive, FileDown, FolderOpen, Upload } from 'lucide-react';
import { useAppState } from '../../state/AppStateContext';
import { useI18n } from '../../i18n/i18n';
import { eudrRules, findSpeciesRule } from '../../rules/rulesLoader';
import {
  generateBilingualPdf,
  generateDataPackZip,
  sanitizeEudrFilename
} from '../../exports/exportHelpers';
import { loadBlob } from '../../state/storage';
import { ConsequenceBanner, FadedStepBar, LegalTooltip } from '../../components/common/CommonUi';
import { VisualDataPackFolders } from '../../components/visuals/ModuleDiagrams';

export const Module8View: React.FC = () => {
  const { state, setState, navigate, unlockModuleDrill } = useAppState();
  const { tri, lang } = useI18n();
  const [step, setStep] = useState<1 | 2 | 3>(1);

  // Step 2: 6-Item Diagnostic Triage (4 defective + 2 valid distractors)
  const [triageDecisions, setTriageDecisions] = useState<Record<string, 'keep' | 'fix'>>({});

  const triageItems = [
    {
      id: 'upside_down_scan',
      isDefective: true,
      nameFr: 'IMG_4921.jpg (photo manuscrite à l’envers, 6,4 Mo)',
      nameEn: 'IMG_4921.jpg (upside-down handwritten waybill, 6.4 MB)',
      nameEs: 'IMG_4921.jpg (foto manuscrita al revés, 6,4 MB)',
      wrongFeedbackFr: 'Rejeté par l’importateur : photo illisible et > 2 Mo sur 3G. Compressez et renommez en PDF.',
      wrongFeedbackEn: 'Rejected by importer: upside-down scan and > 2 MB over 3G. Rotate and compress to PDF.',
      wrongFeedbackEs: 'Rechazado por el importador: foto al revés y > 2 MB. Enderece y comprima a PDF.'
    },
    {
      id: 'valid_cover_json',
      isDefective: false,
      nameFr: '00_Batch_Cover_Sheet.json (Fiche Annexe II + netWeight 22 400 kg)',
      nameEn: '00_Batch_Cover_Sheet.json (Annex II Cover Sheet + 22,400 kg netWeight)',
      nameEs: '00_Batch_Cover_Sheet.json (Portada Anexo II + 22.400 kg netWeight)',
      wrongFeedbackFr: 'Ce fichier est déjà conforme : format JSON propre, sans espaces, avec masse nette hors palettes.',
      wrongFeedbackEn: 'This file is already compliant: clean JSON, no spaces, and net timber mass excluding pallets.',
      wrongFeedbackEs: 'Este archivo ya cumple: JSON limpio, sin espacios y peso neto sin palés.'
    },
    {
      id: '500mb_zip',
      isDefective: true,
      nameFr: 'Concession_500MB.zip (toute la concession UFA non filtrée)',
      nameEn: 'Concession_500MB.zip (unfiltered whole UFA concession)',
      nameEs: 'Concession_500MB.zip (toda la concesión UFA sin filtrar)',
      wrongFeedbackFr: 'Bloqué par TRACES-NT : plafond de 25 Mo dépassé et parcelles non récoltées incluses.',
      wrongFeedbackEn: 'Blocked by TRACES-NT: exceeds 25 MB limit and includes unharvested concession blocks.',
      wrongFeedbackEs: 'Bloqueado por TRACES-NT: supera 25 MB e incluye bloques no cosechados.'
    },
    {
      id: 'gross_weight',
      isDefective: true,
      nameFr: 'PackingList.csv : Poids déclaré = 24 100 kg (palettes et sangles incluses)',
      nameEn: 'PackingList.csv: Declared weight = 24,100 kg (incl. pallets & straps)',
      nameEs: 'PackingList.csv: Peso declarado = 24.100 kg (incluidos palés)',
      wrongFeedbackFr: 'Erreur de masse Annexe II : TRACES-NT exige netWeight (22 400 kg) hors palettes.',
      wrongFeedbackEn: 'Annex II weight error: TRACES-NT requires netWeight (22,400 kg) excluding pallets.',
      wrongFeedbackEs: 'Error de peso Anexo II: TRACES-NT exige netWeight (22.400 kg) sin palés.'
    },
    {
      id: 'valid_geojson',
      isDefective: false,
      nameFr: 'CAR_2026_01_AAC04_plots.geojson (1,42 Mo · WGS84 6 décimales)',
      nameEn: 'CAR_2026_01_AAC04_plots.geojson (1.42 MB · 6-decimal WGS84)',
      nameEs: 'CAR_2026_01_AAC04_plots.geojson (1,42 MB · WGS84 6 decimales)',
      wrongFeedbackFr: 'Ce GeoJSON est déjà valide : < 25 Mo, 6 décimales et nom sans espaces.',
      wrongFeedbackEn: 'This GeoJSON is already valid: < 25 MB, 6 decimals, and space-free filename.',
      wrongFeedbackEs: 'Este GeoJSON ya es válido: < 25 MB, 6 decimales y nombre sin espacios.'
    },
    {
      id: 'unindexed_pdf',
      isDefective: true,
      nameFr: 'scan01.pdf (permis AAC mélangé sans nom de pilier ni nom latin)',
      nameEn: 'scan01.pdf (unindexed AAC permit without pillar tag or Latin species)',
      nameEs: 'scan01.pdf (permiso AAC sin indexar ni especie en latín)',
      wrongFeedbackFr: 'Rejeté au contrôle 5 minutes : ajoutez Entandrophragma cylindricum et indexez sous Dossier 02.',
      wrongFeedbackEn: 'Fails 5-minute buyer review: add Entandrophragma cylindricum and index under Folder 02.',
      wrongFeedbackEs: 'Rechazado en revisión: añada Entandrophragma cylindricum e indexe en Carpeta 02.'
    }
  ];

  const allTriageCorrect = triageItems.every((item) => {
    const pick = triageDecisions[item.id];
    return item.isDefective ? pick === 'fix' : pick === 'keep';
  });

  // Step 3: Live Data Pack
  const [netWeightKg, setNetWeightKg] = useState<number>(state.module5.netWeightKg || 22400);
  const [suppQtyM3, setSuppQtyM3] = useState<number>(state.module5.outputProcessedM3 || 28.0);
  const [geoConfReq, setGeoConfReq] = useState<boolean>(
    state.module8.geoLocationConfidentialRequested
  );
  const [archiveAck, setArchiveAck] = useState<boolean>(state.module8.fiveYearArchiveAcknowledged);
  const [exporting, setExporting] = useState(false);

  const species = findSpeciesRule(
    state.shipmentProfile.speciesScientific ?? state.shipmentProfile.speciesCommon
  );
  const isCites = Boolean(species?.requiresExportAndEuImportPermit);
  const hasTransit = state.shipmentProfile.countryIso2 === 'CF';

  const setTriageDecision = (id: string, choice: 'keep' | 'fix') => {
    setTriageDecisions((prev) => ({ ...prev, [id]: choice }));
  };

  const handleDropFile = (folder: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const sanitizedName = sanitizeEudrFilename(file.name, state.shipmentProfile.batchId);
    setState((prev) => ({
      ...prev,
      module8: {
        ...prev.module8,
        indexedFiles: [
          ...prev.module8.indexedFiles,
          {
            id: `${Date.now()}-${file.name}`,
            folder,
            originalName: file.name,
            sanitizedName,
            sizeBytes: file.size
          }
        ]
      }
    }));
  };

  const buildCoverSheetPdf = () => {
    return generateBilingualPdf(
      `00_Batch_Cover_Sheet — ${state.shipmentProfile.batchId}`,
      [
        {
          heading: 'Annex II Metadata / Métadonnées Annexe II',
          lines: [
            `Company / Entreprise: ${state.shipmentProfile.companyName}`,
            `Country of Production / Pays de production: ${state.shipmentProfile.countryIso2 ?? 'CM'}`,
            `HS Heading / Code SH: ${state.shipmentProfile.hsCode ?? '4407'}`,
            `Species / Essence: ${state.shipmentProfile.speciesCommon ?? 'Sapelli'} (${state.shipmentProfile.speciesScientific ?? 'Entandrophragma cylindricum'})`,
            `Net Mass (netWeight kg, excl. packaging): ${netWeightKg} kg`,
            `Supplementary Unit (MTQ): ${suppQtyM3} m3`,
            `geoLocationConfidential Requested: ${geoConfReq ? 'TRUE' : 'FALSE'}`,
            `5-Year Retention Notice: Mandatory under EUDR Art. 9, 10(4), 11(3), 5(3)`
          ]
        }
      ],
      `${state.shipmentProfile.batchId}_00_Batch_Cover_Sheet.pdf`
    );
  };

  const handleDualExport = async () => {
    setExporting(true);
    try {
      const coverPdf = buildCoverSheetPdf();
      const geoBlobText = state.module4.activeGeoJsonBlobKey
        ? await loadBlob(state.module4.activeGeoJsonBlobKey)
        : null;

      const rootName = `EUDR_DataPack_${state.shipmentProfile.countryIso2 ?? 'CM'}_${state.shipmentProfile.batchId}_${new Date().toISOString().slice(0, 10).replace(/-/g, '')}`;
      await generateDataPackZip({
        rootFolderName: rootName,
        coverSheetJson: {
          batchId: state.shipmentProfile.batchId,
          countryOfProduction: state.shipmentProfile.countryIso2,
          transitCorridor: state.shipmentProfile.transitCorridor,
          hsHeading: state.shipmentProfile.hsCode,
          scientificName: state.shipmentProfile.speciesScientific,
          commonName: state.shipmentProfile.speciesCommon,
          netWeightKg,
          supplementaryUnit: { value: suppQtyM3, qualifier: 'MTQ' },
          geoLocationConfidentialRequested: geoConfReq,
          fiveYearArchiveAcknowledged: archiveAck
        },
        coverSheetPdfBlob: coverPdf,
        geoJsonText: geoBlobText ?? undefined,
        geoJsonFilename: `${state.shipmentProfile.batchId}_${state.shipmentProfile.countryIso2 ?? 'CM'}_plots.geojson`,
        indexedFiles: state.module8.indexedFiles,
        includeTransitFolder: hasTransit || state.module5.completed,
        includeCitesFolder: isCites
      });

      setState((prev) => ({
        ...prev,
        module8: {
          ...prev.module8,
          completed: true,
          stepCompleted: 3,
          coverSheetComplete: true,
          geoLocationConfidentialRequested: geoConfReq,
          fiveYearArchiveAcknowledged: archiveAck,
          packReadinessPct: 100
        }
      }));
      unlockModuleDrill(8, false);
    } finally {
      setExporting(false);
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <div>
          <h1 className="text-lg font-bold text-slate-900">
            {tri(
              'Module 8 — Assembleur du « Data Pack Prêt pour l’Acheteur »',
              'Module 8 — Standardized "Buyer-Ready Data Pack" Assembler',
              'Módulo 8 — Ensamblador estándar del «Paquete de datos listo para el comprador»'
            )}
          </h1>
          <p className="mt-1 text-xs text-slate-600">
            {tri(
              'Structure en 5 dossiers indexés, normalisation des noms de fichiers et export .zip + PDF 100 % hors ligne.',
              'Standardized 5-folder structure, automated filename sanitizer, and 100% offline .zip + PDF export.',
              'Estructura estándar de 5 carpetas, normalizador de nombres y exportación .zip + PDF 100 % sin conexión.'
            )}
          </p>
        </div>
        <button
          type="button"
          onClick={() =>
            generateBilingualPdf(
              `1-Page 5-Folder Data Pack Pre-Flight — ${state.shipmentProfile.batchId}`,
              [
                {
                  heading: '5-Folder Buyer-Ready Data Pack Pre-Flight Checklist (< 8 MB)',
                  lines: [
                    '00_Batch_Cover_Sheet (.pdf + .json): EORI/BatchID, HS code, Latin species, netWeight kg (excl. pallets), geoLocationConfidential = TRUE.',
                    '01_Geolocation: Harvest-plot GeoJSON only (< 25 MB, 6-decimal WGS84). Never whole-concession 500 MB dumps.',
                    '02_Legality_8Pillars: Indexed Pillar01..Pillar08 PDFs (< 2 MB each, space-free ASCII names).',
                    '03_Chain_of_Custody_Transit: Mill yield log + CAR-Douala CEMAC seals (if transit).',
                    '04_Risk_Mitigation & 05_Certifications_CITES: Art. 10/11 proofs + CITES Export/Import Permits + 5-year archive.'
                  ]
                }
              ],
              `${state.shipmentProfile.batchId}_M8_Data_Pack_PreFlight_Checklist.pdf`
            )
          }
          className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-700 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-900 hover:bg-emerald-100"
        >
          <FileDown className="h-3.5 w-3.5" />
          <span>{tri('Checklist paquete de datos (PDF)', '1-Page Checklist (PDF)', 'Lista del paquete de datos (PDF)')}</span>
        </button>
      </div>

      <FadedStepBar
        activeStep={step}
        maxUnlockedStep={state.module8.completed ? 3 : allTriageCorrect ? 3 : 2}
        onSelectStep={setStep}
      />

      {step === 1 && (
        <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="text-xs font-bold uppercase tracking-wider text-emerald-800">
            {tri('Inspecteur du paquete de datos Modèle (22 t Sapelli RCA via Douala)', 'Model paquete de datos Inspector (22t CAR Sapelli via Douala)', 'Inspector del paquete de datos modelo (22 t Sapelli RCA vía Duala)')}
          </div>
          <VisualDataPackFolders lang={lang} />
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => setStep(2)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-4 py-2 text-xs font-bold text-white"
            >
              <span>{tri('Étape 2 : Trier 6 fichiers avant clôture navire', 'Step 2: Triage 6 Files Before Cutoff', 'Paso 2: Revisar 6 archivos antes del cierre')}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <ConsequenceBanner
            variant="warning"
            title={tri('Clôture navire Anvers dans 48h — Triez 6 fichiers reçus', '48h to Antwerp Vessel Cutoff — Triage 6 Received Files', '48h para cierre de buque en Amberes — Revise 6 archivos')}
            body={tri(
              '4 fichiers bloquent l’acheteur et 2 sont déjà conformes. Choisissez « Garder » ou « Corriger » pour chaque pièce.',
              '4 files will stall your buyer and 2 are already compliant. Choose Keep or Flag & Fix for each file.',
              '4 archivos bloquearán al comprador y 2 ya cumplen. Elige Conservar o Corregir para cada uno.'
            )}
          />
          <div className="space-y-2.5">
            {triageItems.map((item) => {
              const pick = triageDecisions[item.id];
              const isCorrect = pick !== undefined && (item.isDefective ? pick === 'fix' : pick === 'keep');
              const isWrong = pick !== undefined && !isCorrect;
              return (
                <div
                  key={item.id}
                  className={`rounded-lg border p-3 text-xs ${
                    isCorrect
                      ? 'border-emerald-300 bg-emerald-50'
                      : isWrong
                        ? 'border-red-300 bg-red-50'
                        : 'border-slate-200 bg-slate-50'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-semibold text-slate-900">
                      {tri(item.nameFr, item.nameEn, item.nameEs)}
                    </span>
                    <div className="flex gap-1.5">
                      <button
                        type="button"
                        onClick={() => setTriageDecision(item.id, 'keep')}
                        className={`rounded-md px-2.5 py-1 font-bold ${
                          pick === 'keep'
                            ? !item.isDefective
                              ? 'bg-emerald-700 text-white'
                              : 'bg-red-700 text-white'
                            : 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        {tri('Garder tel quel', 'Keep as-is', 'Conservar')}
                      </button>
                      <button
                        type="button"
                        onClick={() => setTriageDecision(item.id, 'fix')}
                        className={`rounded-md px-2.5 py-1 font-bold ${
                          pick === 'fix'
                            ? item.isDefective
                              ? 'bg-emerald-700 text-white'
                              : 'bg-red-700 text-white'
                            : 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        {tri('Signaler & Corriger', 'Flag & Fix', 'Corregir')}
                      </button>
                    </div>
                  </div>
                  {isWrong && (
                    <div className="mt-1.5 text-[11px] font-medium text-red-900">
                      {tri(item.wrongFeedbackFr, item.wrongFeedbackEn, item.wrongFeedbackEs)}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
          {allTriageCorrect && (
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setStep(3)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-4 py-2 text-xs font-bold text-white"
              >
                <span>{tri('Étape 3 : Assembler mon paquete de datos', 'Step 3: Assemble Live paquete de datos', 'Paso 3: Ensamblar mi paquete de datos')}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      )}

      {step === 3 && (
        <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-bold text-slate-700">
                {tri('Masse nette netWeight (kg, hors palettes)', 'Net Mass netWeight (kg, excl. pallets)', 'Masa neta netWeight (kg, sin palés)')}
              </label>
              <input
                type="number"
                value={netWeightKg}
                onChange={(e) => setNetWeightKg(Number(e.target.value) || 0)}
                className="mt-1 w-full rounded-lg border border-slate-300 p-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700">
                {tri('Unité supplémentaire (m³ / MTQ)', 'Supplementary Unit (m³ / MTQ)', 'Unidad suplementaria (m³ / MTQ)')}
              </label>
              <input
                type="number"
                value={suppQtyM3}
                onChange={(e) => setSuppQtyM3(Number(e.target.value) || 0)}
                className="mt-1 w-full rounded-lg border border-slate-300 p-2 text-sm"
              />
            </div>
          </div>

          <div className="space-y-2">
            {eudrRules.dataPackSchema.folders.map((folder) => {
              if (folder === '04_CITES_and_Mitigation' && !isCites) {
                return null;
              }
              const filesInFolder = state.module8.indexedFiles.filter((f) => f.folder === folder);
              return (
                <div key={folder} className="rounded-lg border border-slate-200 p-3 text-xs">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 font-bold text-slate-800">
                      <FolderOpen className="h-4 w-4 text-emerald-700" />
                      <span>{folder}/</span>
                    </div>
                    <label className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-slate-300 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold hover:bg-slate-100">
                      <Upload className="h-3 w-3" />
                      <span>{tri('Ajouter fichier', 'Add File', 'Añadir archivo')}</span>
                      <input
                        type="file"
                        onChange={(e) => handleDropFile(folder, e)}
                        className="hidden"
                      />
                    </label>
                  </div>
                  {filesInFolder.length > 0 && (
                    <div className="mt-2 space-y-1 text-[11px] text-emerald-800">
                      {filesInFolder.map((f) => {
                        const exceedsLowBw =
                          f.sizeBytes > eudrRules.dataPackSchema.lowBandwidthTargetPdfMb * 1024 * 1024;
                        return (
                          <div key={f.id} className="flex flex-wrap items-center justify-between gap-2">
                            <span>
                              ✓ {f.sanitizedName} ({(f.sizeBytes / 1024).toFixed(1)} KB)
                            </span>
                            {exceedsLowBw && (
                              <span className="rounded bg-amber-100 px-2 py-0.5 font-bold text-amber-900">
                                {tri(
                                  `> ${eudrRules.dataPackSchema.lowBandwidthTargetPdfMb} Mo (compresser pour bas débit)`,
                                  `> ${eudrRules.dataPackSchema.lowBandwidthTargetPdfMb} MB (compress for low-bandwidth)`,
                                  `> ${eudrRules.dataPackSchema.lowBandwidthTargetPdfMb} MB (comprimir para bajo ancho de banda)`
                                )}
                              </span>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="space-y-2 rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs">
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={geoConfReq}
                onChange={(e) => setGeoConfReq(e.target.checked)}
              />
              <span>
                {tri(
                  'Demander à l’acheteur UE d’activer geoLocationConfidential = true dans TRACES-NT',
                  'Instruct EU buyer to enable geoLocationConfidential = true in TRACES-NT',
                  'Indicar al comprador UE que active geoLocationConfidential = true en TRACES-NT'
                )}{' '}
                <LegalTooltip citation="FAQ 3.6 & API v1.2" />
              </span>
            </label>
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={archiveAck}
                onChange={(e) => setArchiveAck(e.target.checked)}
              />
              <span>
                {tri(
                  'Conservation obligatoire 5 ans confirmée (Art. 9, 10(4), 11(3), 5(3))',
                  '5-year mandatory archive retention acknowledged (Art. 9, 10(4), 11(3), 5(3))',
                  'Conservación obligatoria de 5 años confirmada (Art. 9, 10(4), 11(3), 5(3))'
                )}
              </span>
            </label>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
            <button
              type="button"
              onClick={buildCoverSheetPdf}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-800"
            >
              <FileDown className="h-4 w-4" />
              <span>{tri('Exporter Page de Garde PDF', 'Export Cover Sheet PDF', 'Exportar Portada PDF')}</span>
            </button>

            <div className="flex gap-2">
              <button
                type="button"
                disabled={exporting}
                onClick={handleDualExport}
                className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-800"
              >
                <FileArchive className="h-4 w-4" />
                <span>
                  {exporting
                    ? tri('Génération...', 'Bundling...', 'Generando...')
                    : tri('Télécharger dossier acheteur .ZIP + PDF', 'Download .ZIP dossier acheteur + PDF', 'Descargar dossier acheteur .ZIP + PDF')}
                </span>
              </button>

              {state.module8.completed && (
                <button
                  type="button"
                  onClick={() => navigate('module_9')}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2 text-xs font-bold text-white"
                >
                  <CheckCircle2 className="h-4 w-4" />
                  <span>{tri('Module 9', 'Module 9', 'Módulo 9')}</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

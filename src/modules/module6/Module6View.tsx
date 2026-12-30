import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, FileDown, ShieldAlert } from 'lucide-react';
import { useAppState } from '../../state/AppStateContext';
import { useI18n } from '../../i18n/i18n';
import {
  findSpeciesRule,
  getCountryRule,
  getLegalityPillars
} from '../../rules/rulesLoader';
import { generateBilingualPdf } from '../../exports/exportHelpers';
import { ConsequenceBanner, FadedStepBar, LegalTooltip } from '../../components/common/CommonUi';
import { ModuleVisualDiagram } from '../../components/visuals/ModuleDiagrams';
import type { PillarId } from '../../rules/rulesTypes';

export const Module6View: React.FC = () => {
  const { state, setState, navigate, unlockModuleDrill } = useAppState();
  const { tri, lang } = useI18n();
  const [step, setStep] = useState<1 | 2 | 3>(1);

  // Step 2 Fix-It Gap Finder state
  const [spottedGaps, setSpottedGaps] = useState<string[]>([]);
  const [lastWrongPillar, setLastWrongPillar] = useState<string | null>(null);
  const [flegtChoice, setFlegtChoice] = useState<'promise' | 'wait' | 'reject' | null>(null);

  const country = getCountryRule(state.shipmentProfile.countryIso2 ?? 'CM')!;
  const socialAgency =
    country.iso2 === 'CM' ? 'CNPS' : country.iso2 === 'GQ' ? 'INSESO' : 'CNSS';
  const pillars = getLegalityPillars();
  const species = findSpeciesRule(
    state.shipmentProfile.speciesScientific ?? state.shipmentProfile.speciesCommon
  );
  const isCites = Boolean(species?.requiresExportAndEuImportPermit);

  const toggleGapSpot = (id: string) => {
    const isBroken = id === 'c' || id === 'g';
    setLastWrongPillar(isBroken ? null : id);
    setSpottedGaps((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const step2Solved =
    spottedGaps.includes('c') &&
    spottedGaps.includes('g') &&
    spottedGaps.every((id) => id === 'c' || id === 'g') &&
    flegtChoice === 'reject';

  const setPillarStatus = (id: PillarId, status: 'complete' | 'partial' | 'missing') => {
    setState((prev) => ({
      ...prev,
      module6: {
        ...prev.module6,
        flegtLicenseAvailable: false,
        pillars: { ...prev.module6.pillars, [id]: status }
      }
    }));
  };

  const exportMissingDocsRequest = () => {
    const missing = pillars.filter((p) => state.module6.pillars[p.id as PillarId] !== 'complete');
    generateBilingualPdf(
      `Missing Documents Request (FR/EN) — ${state.shipmentProfile.batchId}`,
      [
        {
          heading: 'Country & Traceability System / Pays & Système National',
          lines: [
            `Country / Pays: ${country.name} (${country.nameFr}) | Tier: ${country.riskTier}`,
            `Portal / Système: ${country.traceabilitySystem} (${country.traceabilityStatus})`,
            `FLEGT License Available: FALSE (No Congo Basin country issues FLEGT licenses)`
          ]
        },
        {
          heading: 'Missing or Partial Article 2(40) Pillars / Piliers Manquants ou Partiels',
          lines:
            missing.length === 0
              ? ['All 8 Article 2(40) pillars marked COMPLETE.']
              : missing.map(
                  (m) =>
                    `[Pillar ${m.id.toUpperCase()}] ${m.label} / ${m.labelFr} -> Expected: ${
                      lang === 'fr'
                        ? country.pillarEvidenceExamplesFr?.[m.id as PillarId] ??
                          country.pillarEvidenceExamples[m.id as PillarId]
                        : lang === 'es'
                          ? country.pillarEvidenceExamplesEs?.[m.id as PillarId] ??
                            country.pillarEvidenceExamples[m.id as PillarId]
                          : country.pillarEvidenceExamples[m.id as PillarId]
                    }`
                )
        },
        {
          heading: 'CITES & Transit Checks',
          lines: [
            isCites
              ? `CITES App. ${species?.citesAppendix} (${species?.scientificName}): Export + EU Import Permits + NDF required (Ready: ${state.module6.citesPermitsReady})`
              : 'Species not CITES-listed.'
          ]
        }
      ],
      `${state.shipmentProfile.batchId}_Missing_Documents_Request_FR_EN.pdf`
    );
  };

  const saveAndContinue = () => {
    setState((prev) => ({
      ...prev,
      module6: {
        ...prev.module6,
        completed: true,
        stepCompleted: 3,
        flegtLicenseAvailable: false
      }
    }));
    unlockModuleDrill(6, false);
    navigate('module_7');
  };

  return (
    <div className="space-y-5">
      <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <h1 className="text-lg font-bold text-slate-900">
          {tri(
            'Module 6 — Cartographie dynamique de légalité, CITES & Piège « Faible Risque »',
            'Module 6 — Dynamic Country Legality Mapper, CITES & Low-Risk Trap',
            'Módulo 6 — Mapa Dinámico de Legalidad, CITES y Trampa del Bajo Riesgo'
          )}
        </h1>
        <div className="mt-2 flex flex-wrap gap-2 text-xs">
          <span className="rounded-full bg-slate-100 px-2.5 py-1 font-semibold">
            {tri(country.nameFr, country.name, country.nameEs ?? country.name)} • {country.traceabilitySystem}
          </span>
          {country.requiresPaperToDigitalBridge && (
            <span className="rounded-full bg-amber-100 px-2.5 py-1 font-semibold text-amber-900">
              {tri('Pont Papier-Numérique requis', 'Paper-to-Digital Bridge Required', 'Puente Papel-Digital requerido')}
            </span>
          )}
          <span className="rounded-full bg-red-100 px-2.5 py-1 font-semibold text-red-900">
            {tri('Licence FLEGT : NON (APV ≠ FLEGT)', 'FLEGT License: NONE (VPA ≠ FLEGT)', 'Licencia FLEGT: NO (AVA ≠ FLEGT)')}
          </span>
        </div>
      </div>

      <FadedStepBar
        activeStep={step}
        maxUnlockedStep={state.module6.completed ? 3 : step2Solved ? 3 : 2}
        onSelectStep={setStep}
      />

      {step === 1 && (
        <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <ConsequenceBanner
            variant="info"
            title={tri(
              `Dossier résolu pour ${country.nameFr} (${country.traceabilitySystem})`,
              `Solved Dossier for ${country.name} (${country.traceabilitySystem})`,
              `Expediente resuelto para ${country.nameEs ?? country.name} (${country.traceabilitySystem})`
            )}
            body={tri(
              'Les 8 piliers de l’art. 2(40) s’appliquent intégralement — même dans les pays à Faible Risque (RCA, Congo, Gabon). Seuls l’Indonésie et le Ghana délivrent des licences FLEGT.',
              'All 8 Art. 2(40) pillars apply in full — even in Low-Risk countries (CAR, RoC, Gabon). Only Indonesia and Ghana issue FLEGT licenses.',
              'Los 8 pilares del art. 2(40) aplican íntegramente — incluso en países de Bajo Riesgo (RCA, Congo, Gabón). Solo Indonesia y Ghana emiten licencias FLEGT.'
            )}
            citation="Art. 2(40) & Art. 13"
          />

          {isCites && <ModuleVisualDiagram id="m6_cites_gate" lang={lang} />}

          <div className="grid gap-2.5 sm:grid-cols-2">
            {pillars.map((p) => (
              <div key={p.id} className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs">
                <div className="font-bold text-emerald-950">
                  {p.id.toUpperCase()}. {tri(p.labelFr, p.label, p.labelEs ?? p.label)}
                </div>
                <div className="mt-1 text-slate-600">
                  {tri(
                    country.pillarEvidenceExamplesFr?.[p.id as PillarId] ??
                      country.pillarEvidenceExamples[p.id as PillarId],
                    country.pillarEvidenceExamples[p.id as PillarId],
                    country.pillarEvidenceExamplesEs?.[p.id as PillarId] ??
                      country.pillarEvidenceExamples[p.id as PillarId]
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => setStep(2)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-4 py-2 text-xs font-bold text-white"
            >
              <span>{tri('Étape 2 : Trouver les 2 lacunes + Piège FLEGT', 'Step 2: Spot 2 Gaps + FLEGT Trap', 'Paso 2: Detectar 2 brechas + Trampa FLEGT')}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <ConsequenceBanner
            variant="warning"
            title={tri('Défi Acheteur d’Anvers', 'Antwerp Buyer Challenge', 'Reto del Comprador de Amberes')}
            body={tri(
              'Le responsable conformité signale 2 lacunes dans votre dossier et réclame votre « licence FLEGT ». Cochez les 2 piliers incomplets et rejetez la demande FLEGT.',
              'The compliance officer flags 2 gaps in this draft dossier and demands your "FLEGT license". Select the 2 incomplete pillars and reject the false FLEGT request.',
              'El responsable de cumplimiento señala 2 brechas en este borrador y exige su «licencia FLEGT». Seleccione los 2 pilares incompletos y rechace la falsa exigencia FLEGT.'
            )}
          />

          <div className="grid gap-2 sm:grid-cols-2">
            {pillars.map((p) => {
              const isBroken = p.id === 'c' || p.id === 'g';
              const selected = spottedGaps.includes(p.id);
              const excerptMap: Record<string, { fr: string; en: string; es: string }> = {
                a: {
                  fr: 'Extrait : Titre UFA/CFAD n° 1042 et arrêté d’attribution joints.',
                  en: 'Excerpt: Gazetted concession title #1042 and allocation decree attached.',
                  es: 'Extracto: Título de concesión #1042 y decreto de asignación adjuntos.'
                },
                b: {
                  fr: 'Extrait : Certificat de conformité environnementale (EIES 2025) joint.',
                  en: 'Excerpt: Approved 2025 Environmental Impact compliance certificate attached.',
                  es: 'Extracto: Certificado de cumplimiento ambiental (EIA 2025) adjunto.'
                },
                c: {
                  fr: 'Extrait : Permis AAC-2026-04 joint (volume de coupe seul — sans plan de régénération post-récolte).',
                  en: 'Excerpt: AAC-2026-04 felling permit attached (cut volume only — no post-harvest regeneration plan).',
                  es: 'Extracto: Permiso AAC-2026-04 adjunto (solo volumen — sin plan de regeneración postcosecha).'
                },
                d: {
                  fr: 'Extrait : Cahier des charges signé et quittances de redevance communautaire.',
                  en: 'Excerpt: Signed community benefit-sharing agreement (cahier des charges) and fee receipts.',
                  es: 'Extracto: Acuerdo de beneficios comunitarios firmado y recibos de pago.'
                },
                e: {
                  fr: `Extrait : Contrats écrits et bordereau ${socialAgency} T1 2026 joints.`,
                  en: `Excerpt: Written worker contracts and Q1 2026 ${socialAgency} social security receipt attached.`,
                  es: `Extracto: Contratos escritos y recibo de seguridad social ${socialAgency} T1 2026 adjuntos.`
                },
                f: {
                  fr: 'Extrait : Registre d’audit social et attestation d’absence de litige foncier.',
                  en: 'Excerpt: Social audit log and signed land-dispute clearance attached.',
                  es: 'Extracto: Registro de auditoría social y certificado sin conflictos de tierras adjunto.'
                },
                g: {
                  fr: 'Extrait : Feuille de présence réunion villageoise 14 mars 2026 (brouillon sans signatures des chefs/communauté).',
                  en: 'Excerpt: Village consultation attendance sheet 14 Mar 2026 (draft without chief or community signatures).',
                  es: 'Extracto: Hoja de asistencia reunión comunitaria 14 mar 2026 (borrador sin firmas de líderes).'
                },
                h: {
                  fr: 'Extrait : Quittances de taxe d’abattage, lettre de voiture et déclaration douanière.',
                  en: 'Excerpt: Stumpage tax receipts, transport waybill, and customs export declaration attached.',
                  es: 'Extracto: Recibos de tasa forestal, guía de transporte y declaración aduanera adjuntos.'
                }
              };
              const excerpt = excerptMap[p.id];
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => toggleGapSpot(p.id)}
                  className={`rounded-lg border p-3 text-left text-xs transition ${
                    selected
                      ? isBroken
                        ? 'border-emerald-600 bg-emerald-50 font-semibold'
                        : 'border-red-500 bg-red-50'
                      : 'border-slate-200 bg-white hover:bg-slate-50'
                  }`}
                >
                  <div className="font-bold">
                    {p.id.toUpperCase()}. {tri(p.labelFr, p.label, p.labelEs ?? p.label)}
                  </div>
                  <div className="mt-1 text-[11px] text-slate-600">
                    {excerpt ? tri(excerpt.fr, excerpt.en, excerpt.es) : ''}
                  </div>
                </button>
              );
            })}
          </div>

          {lastWrongPillar && (
            <ConsequenceBanner
              variant="danger"
              title={tri(
                `Fausse alerte sur le Pilier ${lastWrongPillar.toUpperCase()}`,
                `False alarm on Pillar ${lastWrongPillar.toUpperCase()}`,
                `Falsa alarma en el Pilar ${lastWrongPillar.toUpperCase()}`
              )}
              body={tri(
                'Ce document est déjà conforme à l’art. 2(40). Décochez-le et cherchez l’absence de plan de régénération ou le PV CLIP non signé.',
                'This file already satisfies Art. 2(40). Deselect it and look for the missing regeneration plan or unsigned community consent minutes.',
                'Este archivo ya cumple el art. 2(40). Desmárquelo y busque el plan de regeneración faltante o el acta CLPI sin firmar.'
              )}
            />
          )}

          <div className="space-y-2 rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs">
            <div className="font-semibold text-slate-800">
              {tri(
                'L’acheteur réclame aussi : « Joignez votre licence FLEGT ». Quelle est votre réponse ?',
                'The buyer also asks: "Please attach your FLEGT license." How do you respond?',
                'El comprador también pide: «Adjunte su licencia FLEGT». ¿Cómo responde?'
              )}
            </div>
            <div className="grid gap-2 sm:grid-cols-3">
              {(
                [
                  {
                    id: 'promise',
                    fr: 'Promettre une licence FLEGT car le pays a signé un APV',
                    en: 'Promise a FLEGT license because the country signed a VPA',
                    es: 'Prometer licencia FLEGT porque el país firmó un AVA'
                  },
                  {
                    id: 'wait',
                    fr: 'Attendre que les douanes UE acceptent le dossier sans réponse',
                    en: 'Wait and hope EU customs accepts the file without replying',
                    es: 'Esperar que la aduana UE acepte el expediente sin responder'
                  },
                  {
                    id: 'reject',
                    fr: 'Refuser poliment (APV ≠ FLEGT ; seul ID/GH) & envoyer grille APV + GeoJSON',
                    en: 'Decline politely (VPA ≠ FLEGT; only ID/GH) & send VPA grid + GeoJSON',
                    es: 'Rechazar con cortesía (AVA ≠ FLEGT; solo ID/GH) y enviar matriz AVA + GeoJSON'
                  }
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setFlegtChoice(opt.id)}
                  className={`rounded-lg border p-2.5 text-left font-semibold transition ${
                    flegtChoice === opt.id
                      ? opt.id === 'reject'
                        ? 'border-emerald-600 bg-emerald-50 text-emerald-950'
                        : 'border-red-500 bg-red-50 text-red-900'
                      : 'border-slate-200 bg-white text-slate-800 hover:bg-slate-100'
                  }`}
                >
                  {tri(opt.fr, opt.en, opt.es)}
                </button>
              ))}
            </div>
            {flegtChoice && flegtChoice !== 'reject' && (
              <div className="rounded border border-red-200 bg-red-50 px-3 py-2 text-[11px] font-medium text-red-900">
                {tri(
                  'Erreur : Aucun pays du Bassin du Congo n’émet de licence FLEGT aujourd’hui. Seuls l’Indonésie et le Ghana en délivrent.',
                  'Incorrect: No Congo Basin country issues FLEGT licenses today. Only Indonesia and Ghana do—and even FLEGT never waives plot GeoJSON.',
                  'Error: Ningún país de la Cuenca del Congo emite licencias FLEGT hoy. Solo Indonesia y Ghana lo hacen.'
                )}
              </div>
            )}
          </div>

          {step2Solved && (
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setStep(3)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-4 py-2 text-xs font-bold text-white"
              >
                <span>{tri('Étape 3 : Espace Légalité & Export FR/EN', 'Step 3: Live Legality & FR/EN Export', 'Paso 3: Legalidad en vivo y Export PDF')}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      )}

      {step === 3 && (
        <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          {isCites && (
            <div className="rounded-lg border-2 border-amber-400 bg-amber-50 p-3.5 text-xs">
              <div className="flex items-center gap-2 font-bold text-amber-950">
                <ShieldAlert className="h-4 w-4" />
                <span>
                  {tri(
                    `Verrou CITES Annexe ${species?.citesAppendix} : ${species?.scientificName}`,
                    `CITES Appendix ${species?.citesAppendix} Lock: ${species?.scientificName}`,
                    `Candado CITES Apéndice ${species?.citesAppendix}: ${species?.scientificName}`
                  )}
                </span>
              </div>
              <label className="mt-2 flex items-center gap-2 font-medium text-amber-900">
                <input
                  type="checkbox"
                  checked={state.module6.citesPermitsReady}
                  onChange={(e) =>
                    setState((prev) => ({
                      ...prev,
                      module6: { ...prev.module6, citesPermitsReady: e.target.checked }
                    }))
                  }
                />
                <span>
                  {tri(
                    'Permis d’exportation CITES + Permis d’importation UE + ACNP (NDF) prêts',
                    'Valid CITES Export Permit + EU Import Permit + Non-Detriment Findings (NDF) ready',
                    'Permiso de exportación CITES + permiso de importación UE + dictamen DENP (NDF) listos'
                  )}
                </span>
              </label>
            </div>
          )}

          <div className="space-y-2">
            {pillars.map((p) => {
              const current = state.module6.pillars[p.id as PillarId];
              return (
                <div
                  key={p.id}
                  className="flex flex-col justify-between gap-2 rounded-lg border border-slate-200 p-3 text-xs sm:flex-row sm:items-center"
                >
                  <div>
                    <div className="font-bold text-slate-900">
                      {p.id.toUpperCase()}. {tri(p.labelFr, p.label, p.labelEs ?? p.label)}
                    </div>
                    <div className="text-[11px] text-slate-600">
                      {tri(
                        country.pillarEvidenceExamplesFr?.[p.id as PillarId] ??
                          country.pillarEvidenceExamples[p.id as PillarId],
                        country.pillarEvidenceExamples[p.id as PillarId],
                        country.pillarEvidenceExamplesEs?.[p.id as PillarId] ??
                          country.pillarEvidenceExamples[p.id as PillarId]
                      )}
                    </div>
                  </div>
                  <div className="flex shrink-0 gap-1">
                    {(['complete', 'partial', 'missing'] as const).map((st) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => setPillarStatus(p.id as PillarId, st)}
                        className={`rounded-md border px-2.5 py-1 text-[11px] font-semibold ${
                          current === st
                            ? st === 'complete'
                              ? 'border-emerald-700 bg-emerald-700 text-white'
                              : st === 'partial'
                                ? 'border-amber-600 bg-amber-500 text-slate-950'
                                : 'border-red-600 bg-red-600 text-white'
                            : 'border-slate-300 bg-white text-slate-700'
                        }`}
                      >
                        {st === 'complete'
                          ? tri('Complet', 'Available', 'Completo')
                          : st === 'partial'
                            ? tri('Partiel', 'Partial', 'Parcial')
                            : tri('Manquant', 'Missing', 'Faltante')}
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
            <button
              type="button"
              onClick={exportMissingDocsRequest}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50"
            >
              <FileDown className="h-4 w-4" />
              <span>{tri('Exporter Demande de Pièces FR/EN (PDF)', 'Export FR/EN Missing Docs Request (PDF)', 'Exportar Solicitud de Documentos (PDF)')}</span>
            </button>

            <button
              type="button"
              disabled={isCites && !state.module6.citesPermitsReady}
              onClick={saveAndContinue}
              className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-4 py-2 text-xs font-bold text-white disabled:opacity-40"
            >
              <CheckCircle2 className="h-4 w-4" />
              <span>{tri('Valider & Continuer vers Module 7', 'Save & Continue to Module 7', 'Guardar y Continuar al Módulo 7')}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

import React, { useState } from 'react';
import { ArrowRight, Award, Building2, CheckCircle2, FileDown, Lock, ShieldAlert } from 'lucide-react';
import { useAppState } from '../../state/AppStateContext';
import { useI18n } from '../../i18n/i18n';
import {
  getCertificationSchemes,
  getScbfeInstrumentsForCountry
} from '../../rules/rulesLoader';
import { formatBlockerLabel } from '../../rules/blockerLabels';
import { computeCapstoneReadiness } from '../../rules/validators/readinessEngine';
import { generateBilingualPdf } from '../../exports/exportHelpers';
import { ConsequenceBanner, FadedStepBar, LegalTooltip } from '../../components/common/CommonUi';
import { CapstoneReadinessGauge } from '../../components/visuals/ModuleDiagrams';
import type { CertificationSchemeRule } from '../../rules/rulesTypes';

export const Module12View: React.FC = () => {
  const { state, setState, unlockModuleDrill } = useAppState();
  const { tri, lang } = useI18n();
  const [step, setStep] = useState<1 | 2 | 3>(1);

  // Step 2: 2 Diagnostic Certification Decisions
  const [step2Choices, setStep2Choices] = useState<Record<string, 'a' | 'b'>>({});
  const step2AllCorrect = step2Choices['skip_gps'] === 'b' && step2Choices['unverified_mix'] === 'a';

  const schemes = getCertificationSchemes();
  const instruments = getScbfeInstrumentsForCountry(state.shipmentProfile.countryIso2 ?? 'CM');
  const readiness = computeCapstoneReadiness(state);

  const toggleScheme = (scheme: CertificationSchemeRule) => {
    setState((prev) => {
      const exists = prev.module12.activeSchemes.includes(scheme.id);
      const nextSchemes = exists
        ? prev.module12.activeSchemes.filter((s) => s !== scheme.id)
        : [...prev.module12.activeSchemes, scheme.id];

      const prefilledSet = new Set<string>();
      for (const sId of nextSchemes) {
        const found = schemes.find((x) => x.id === sId);
        found?.prefillPillars.forEach((p) => prefilledSet.add(p));
      }

      return {
        ...prev,
        module12: {
          ...prev.module12,
          completed: true,
          stepCompleted: 3,
          activeSchemes: nextSchemes,
          prefilledPillars: Array.from(prefilledSet),
          // HARD LOCK: certification NEVER removes plot_level_geojson or dds_submission
          hardLocksRemaining: ['plot_level_geojson', 'dds_submission']
        }
      };
    });
    unlockModuleDrill(12, false);
  };

  const toggleSelfDeclaration = (checked: boolean) => {
    setState((prev) => {
      const prefilledSet = new Set<string>();
      if (!checked) {
        for (const sId of prev.module12.activeSchemes) {
          const found = schemes.find((x) => x.id === sId);
          found?.prefillPillars.forEach((p) => prefilledSet.add(p));
        }
      }
      return {
        ...prev,
        module12: {
          ...prev.module12,
          selfDeclarationOnly: checked,
          prefilledPillars: Array.from(prefilledSet)
        }
      };
    });
  };

  const exportReadinessPlan = () => {
    generateBilingualPdf(
      `Capstone EUDR Readiness Action Plan — ${state.shipmentProfile.batchId}`,
      [
        {
          heading: '1. Overall Readiness Score / Score de Préparation',
          lines: [
            `Score: ${readiness.scorePct}% (${readiness.status})`,
            `Eligibility & Role (15%): ${readiness.pillarScores.eligibilityAndRole}/15`,
            `Plot-Level GeoJSON (30% HARD BLOCKER): ${readiness.pillarScores.geolocation}/30`,
            `Segregation & Transit (20%): ${readiness.pillarScores.segregationAndTransit}/20`,
            `Legality & Mitigation (20%): ${readiness.pillarScores.legalityAndMitigation}/20`,
            `Data Pack & DDS (15%): ${readiness.pillarScores.dataPackAndDds}/15`
          ]
        },
        {
          heading: '2. Remaining Hard Locks & Certification Status',
          lines: [
            `Active Certifications: ${state.module12.activeSchemes.join(', ') || 'None'}`,
            `Note: Certification NEVER replaces plot-level GeoJSON or Operator DDS (Art. 8).`,
            `Hard Locks Remaining: ${readiness.hardLocks.join(', ') || 'None'}`
          ]
        },
        {
          heading: '3. Matched Public Support (World Bank SCBFE)',
          lines:
            instruments.length > 0
              ? instruments.map((i) => `- ${i.name} (${i.services?.join(', ') ?? `US$${i.envelopeUsdMillions}M`})`)
              : ['Country scheduled for SCBFE Phase 2/3.']
        }
      ],
      `${state.shipmentProfile.batchId}_EUDR_Readiness_Action_Plan.pdf`
    );
  };

  return (
    <div className="space-y-5">
      <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <h1 className="text-lg font-bold text-slate-900">
          {tri(
            'Module 12 — Pré-remplissage Certification & Tableau de Préparation Final',
            'Module 12 — Certification Pre-Fill & Capstone Readiness Dashboard',
            'Módulo 12 — Prellenado de Certificación y Panel Final de Preparación'
          )}
        </h1>
        <p className="mt-1 text-xs text-slate-600">
          {tri(
            'Aucun « couloir vert » : FSC, PEFC/PAFC et OLB accélèrent l’évaluation des risques mais ne remplacent JAMAIS le GeoJSON parcellaire.',
            'No "Green Lane": FSC, PEFC/PAFC, and OLB support risk assessment but NEVER waive plot-level GeoJSON or Operator due diligence.',
            'Sin «vía verde»: FSC, PEFC/PAFC y OLB apoyan la evaluación de riesgos pero NUNCA eximen del GeoJSON por parcela ni de la diligencia.'
          )}
        </p>
      </div>

      <FadedStepBar
        activeStep={step}
        maxUnlockedStep={state.module12.completed ? 3 : step2AllCorrect ? 3 : 2}
        onSelectStep={setStep}
      />

      {step === 1 && (
        <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <ConsequenceBanner
            variant="warning"
            title={tri(
              'Exemple résolu — « Le Piège du Certifié » (Scierie FSC Cameroun → Hambourg)',
              'Solved Example — "The Certified Trap" (Cameroon FSC Sawmill → Hamburg)',
              'Ejemplo resuelto — «La Trampa del Certificado» (Aserradero FSC Camerún → Hamburgo)'
            )}
            body={tri(
              'Le certificat FSC pré-remplit « Probable via Audit » pour le plan d’aménagement, le CLIP/FPIC et la ségrégation. MAIS l’autorité compétente (BLE) bloque le lot si seul un polygone de concession est fourni sans polygones parcellaires.',
              'FSC pre-fills "Likely Available via Audit" for management plan, FPIC, and CoC. Yet BLE still blocks the shipment if only concession boundaries are sent instead of harvest-plot GeoJSON.',
              'El certificado FSC facilita la cumplimentación del plan de ordenación, CLPI y CdC, pero la autoridad (BLE) bloquea el envío si solo se entrega el límite de concesión sin GeoJSON de parcelas.'
            )}
            citation="Guidance C(2026) 3896 & Art. 8"
          />
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => setStep(2)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-4 py-2 text-xs font-bold text-white"
            >
              <span>{tri('Étape 2 : Défi OLB Gabon (2 erreurs)', 'Step 2: Gabon OLB Challenge (2 Errors)', 'Paso 2: Reto OLB Gabón (2 errores)')}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <ConsequenceBanner
            variant="info"
            title={tri('Contexte : L’acheteur dit « Votre certificat OLB suffit, sautez le GPS »', 'Context: Buyer says "Your OLB certificate is enough — skip GPS"', 'Contexto: El comprador dice «Su certificado OLB basta — omita el GPS»')}
            body={tri('Corrigez les 2 erreurs dans ce dossier certifié.', 'Fix both deliberate errors in this certified draft.', 'Corrija ambos errores deliberados en este borrador certificado.')}
          />
          {[
            {
              id: 'skip_gps',
              promptFr: 'Votre acheteur dit : « Avec votre certificat OLB, envoyez seulement le nom de l’UFA sans polygones GPS ». Que faites-vous ?',
              promptEn: 'Your buyer says: "With your OLB certificate, just send the concession name without plot GPS." What do you do?',
              promptEs: 'Su comprador dice: «Con su sello OLB basta el nombre de la concesión sin GPS». ¿Qué hace?',
              optAFr: 'Accepter : la certification crée un « couloir vert » dispensant du GeoJSON',
              optAEn: 'Accept: certification creates a "green lane" waiving plot GeoJSON',
              optAEs: 'Aceptar: la certificación crea una «vía verde» que exime del GeoJSON',
              optBFr: 'Refuser : joindre les polygones AAC exacts (le verrou GeoJSON 30 % reste obligatoire)',
              optBEn: 'Decline: attach exact AAC harvest polygons (30% GeoJSON hard lock stays mandatory)',
              optBEs: 'Rechazar: adjuntar polígonos AAC exactos (el candado GeoJSON 30 % es obligatorio)',
              correct: 'b' as const,
              wrongFr: 'Bloqué par la BLE/NVWA : aucune certification ne crée de « couloir vert » ni ne dispense du GeoJSON parcellaire (Art. 8).',
              wrongEn: 'Blocked by EU inspectors: certification never creates a "green lane" or waives plot GeoJSON (Art. 8).',
              wrongEs: 'Bloqueado por inspectores UE: ninguna certificación crea «vía verde» ni exime del GeoJSON (Art. 8).'
            },
            {
              id: 'unverified_mix',
              promptFr: 'Un lot affiche « 70 % certifié PAFC / 30 % bois local sans GPS ». Passe-t-il le contrôle RDUE ?',
              promptEn: 'A batch claims "70% PAFC certified / 30% local timber without GPS." Does it pass EUDR?',
              promptEs: 'Un lote declara «70 % certificado PAFC / 30 % madera local sin GPS». ¿Pasa el EUDR?',
              optAFr: 'Non : ségrégation physique à 100 % et GeoJSON exigés pour tout le lot',
              optAEn: 'No: 100% physical segregation and plot GeoJSON required for the entire batch',
              optAEs: 'No: se exige segregación física al 100 % y GeoJSON para todo el lote',
              optBFr: 'Oui : la règle des 70 % est tolérée pour les PME en 2026',
              optBEn: 'Yes: the 70% credit mix rule is allowed for SMEs in 2026',
              optBEs: 'Sí: se tolera la mezcla del 70 % para PYMES en 2026',
              correct: 'a' as const,
              wrongFr: 'Disqualifié : les modèles à pourcentage ou bilan massique sont interdits sous le RDUE.',
              wrongEn: 'Disqualified: percentage-mix and mass-balance credits are banned under EUDR.',
              wrongEs: 'Descalificado: los modelos de porcentaje o balance de masas están prohibidos bajo el EUDR.'
            }
          ].map((e) => {
            const pick = step2Choices[e.id];
            const ok = pick === e.correct;
            const wrong = pick !== undefined && !ok;
            return (
              <div
                key={e.id}
                className={`space-y-2 rounded-lg border p-3 text-xs ${
                  ok ? 'border-emerald-300 bg-emerald-50' : wrong ? 'border-red-300 bg-red-50' : 'border-slate-200 bg-slate-50'
                }`}
              >
                <div className="font-semibold text-slate-900">{tri(e.promptFr, e.promptEn, e.promptEs)}</div>
                <div className="grid gap-2 sm:grid-cols-2">
                  {(['a', 'b'] as const).map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setStep2Choices((p) => ({ ...p, [e.id]: opt }))}
                      className={`rounded-md border p-2 text-left font-semibold transition ${
                        pick === opt
                          ? opt === e.correct
                            ? 'border-emerald-600 bg-emerald-700 text-white'
                            : 'border-red-600 bg-red-700 text-white'
                          : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-100'
                      }`}
                    >
                      {opt === 'a' ? tri(e.optAFr, e.optAEn, e.optAEs) : tri(e.optBFr, e.optBEn, e.optBEs)}
                    </button>
                  ))}
                </div>
                {wrong && (
                  <div className="text-[11px] font-medium text-red-900">
                    {tri(e.wrongFr, e.wrongEn, e.wrongEs)}
                  </div>
                )}
              </div>
            );
          })}
          {step2AllCorrect && (
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setStep(3)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-4 py-2 text-xs font-bold text-white"
              >
                <span>{tri('Étape 3 : Tableau de Préparation Final', 'Step 3: Capstone Readiness Dashboard', 'Paso 3: Panel Final de Preparación')}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      )}

      {step === 3 && (
        <div className="space-y-5 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          {/* Certification Toggles */}
          <div>
            <div className="mb-2 text-xs font-bold text-slate-700">
              {tri('Vos certifications tierces actives :', 'Your Active Third-Party Certifications:', 'Sus certificaciones de terceros activas:')}{' '}
              <LegalTooltip citation="Guidance C(2026) 3896 (5 Criteria)" />
            </div>
            <div className="flex flex-wrap gap-2">
              {schemes.map((sc) => {
                const active = state.module12.activeSchemes.includes(sc.id);
                return (
                  <button
                    key={sc.id}
                    type="button"
                    onClick={() => toggleScheme(sc)}
                    className={`rounded-lg border px-3 py-2 text-xs font-semibold ${
                      active
                        ? 'border-amber-600 bg-amber-100 text-amber-950'
                        : 'border-slate-300 bg-white text-slate-700'
                    }`}
                  >
                    {sc.name}
                  </button>
                );
              })}
            </div>
          </div>

          {state.module12.activeSchemes.length > 0 && (
            <div className="space-y-3 rounded-lg border border-amber-300 bg-amber-50 p-3.5 text-xs text-amber-950">
              <div className="flex items-center gap-2 font-bold">
                <Lock className="h-4 w-4" />
                <span>
                  {tri(
                    'Verrou Obligatoire Maintenu : La certification pré-remplit les piliers d’audit (Ambre), mais le GeoJSON parcellaire et la DDR restent OBLIGATOIRES.',
                    'Mandatory Lock Active: Certification pre-fills overlapping audit pillars (Amber), but Plot-Level GeoJSON and Operator DDS remain MANDATORY.',
                    'Bloqueo obligatorio activo: la certificación facilita los pilares de auditoría (ámbar), pero el GeoJSON por parcela y la DDD (DDS) siguen siendo OBLIGATORIOS.'
                  )}
                </span>
              </div>

              <div className="grid gap-2 sm:grid-cols-2">
                {state.module12.activeSchemes.map((sId) => (
                  <div key={sId}>
                    <label className="block text-[11px] font-bold">
                      {tri(`N° Certificat ${sId}`, `${sId} Certificate ID`, `N.º Certificado ${sId}`)}
                    </label>
                    <input
                      type="text"
                      placeholder={`${sId}-2026-001`}
                      value={state.module12.certificateIds[sId] ?? ''}
                      onChange={(e) =>
                        setState((prev) => ({
                          ...prev,
                          module12: {
                            ...prev.module12,
                            certificateIds: {
                              ...prev.module12.certificateIds,
                              [sId]: e.target.value
                            }
                          }
                        }))
                      }
                      className="mt-1 w-full rounded border border-amber-300 bg-white px-2 py-1 text-xs"
                    />
                  </div>
                ))}
              </div>

              <label className="flex items-center gap-2 font-semibold">
                <input
                  type="checkbox"
                  checked={state.module12.selfDeclarationOnly}
                  onChange={(e) => toggleSelfDeclaration(e.target.checked)}
                />
                <span>
                  {tri(
                    'Auto-déclaration uniquement (sans audit tiers indépendant)',
                    'Self-declaration only (no independent 3rd-party attestation)',
                    'Solo autodeclaración (sin auditoría independiente de terceros)'
                  )}
                </span>
              </label>

              {state.module12.selfDeclarationOnly ? (
                <div className="font-bold text-red-800">
                  {tri(
                    'Hors Guide UE : Les auto-déclarations ne déclenchent aucun pré-remplissage.',
                    'Outside EU Guidance: Self-declaration schemes never trigger pre-fill credit.',
                    'Fuera de la Guía UE: las autodeclaraciones no aportan verificación previa.'
                  )}
                </div>
              ) : (
                <div className="text-[11px]">
                  {tri('Piliers accélérés par audit :', 'Likely Available via Audit (Verify PDF):', 'Pilares acelerados por auditoría:')}{' '}
                  {state.module12.prefilledPillars.map((p) => p.toUpperCase()).join(', ')}
                </div>
              )}
            </div>
          )}

          {/* SCBFE Public Support Infrastructure Card */}
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 text-xs">
            <div className="flex items-center gap-2 font-bold text-emerald-950">
              <Building2 className="h-4 w-4 text-emerald-700" />
              <span>
                {tri(
                  'Infrastructures Publiques & Soutien SCBFE (Banque mondiale)',
                  'Public Support Infrastructure (World Bank SCBFE)',
                  'Infraestructura Pública y Apoyo SCBFE (Banco Mundial)'
                )}
              </span>
            </div>
            {instruments.length > 0 ? (
              <div className="mt-2 grid gap-2 sm:grid-cols-2">
                {instruments.map((inst) => (
                  <div key={inst.id} className="rounded-lg border border-emerald-200 bg-white p-2.5">
                    <div className="font-bold text-emerald-950">
                      {tri(inst.nameFr, inst.name, inst.nameEs ?? inst.name)}
                    </div>
                    <div className="mt-1 text-[11px] text-slate-600">
                      {lang === 'fr'
                        ? 'servicesFr' in inst && Array.isArray(inst.servicesFr)
                          ? inst.servicesFr.join(' · ')
                          : 'preconditionsFr' in inst && Array.isArray(inst.preconditionsFr)
                            ? inst.preconditionsFr.join(' · ')
                            : 'services' in inst && Array.isArray(inst.services)
                              ? inst.services.join(' · ')
                              : 'preconditions' in inst && Array.isArray(inst.preconditions)
                                ? inst.preconditions.join(' · ')
                                : ''
                        : lang === 'es'
                          ? 'servicesEs' in inst && Array.isArray(inst.servicesEs)
                            ? inst.servicesEs.join(' · ')
                            : 'preconditionsEs' in inst && Array.isArray(inst.preconditionsEs)
                              ? inst.preconditionsEs.join(' · ')
                              : 'services' in inst && Array.isArray(inst.services)
                                ? inst.services.join(' · ')
                                : 'preconditions' in inst && Array.isArray(inst.preconditions)
                                  ? inst.preconditions.join(' · ')
                                  : ''
                          : 'services' in inst && Array.isArray(inst.services)
                            ? inst.services.join(' · ')
                            : 'preconditions' in inst && Array.isArray(inst.preconditions)
                              ? inst.preconditions.join(' · ')
                              : ''}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="mt-1.5 text-emerald-900">
                {tri(
                  'Votre pays est programmé en Phase 2 (Gabon) ou Phase 3 (RDC) du programme SCBFE.',
                  'Your country is scheduled for SCBFE Phase 2 (Gabon) or Phase 3 (DRC).',
                  'Su país está previsto para la Fase 2 (Gabón) o Fase 3 (RDC) del programa SCBFE.'
                )}
              </p>
            )}
          </div>

          {/* Weighted Capstone Score */}
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Award className="h-5 w-5 text-emerald-700" />
                <span className="text-sm font-bold text-slate-900">
                  {tri('Score de Préparation Global :', 'Capstone Readiness Score:', 'Puntuación Global de Preparación:')} {readiness.scorePct}%
                </span>
              </div>
              <span
                className={`rounded-full px-3 py-1 text-xs font-bold ${
                  readiness.status === 'GREEN'
                    ? 'bg-emerald-600 text-white'
                    : readiness.status === 'RED'
                      ? 'bg-red-600 text-white'
                      : 'bg-amber-400 text-slate-950'
                }`}
              >
                {readiness.status === 'GREEN'
                  ? tri('PRÊT ACHETEUR', 'BUYER-READY', 'LISTO COMPRADOR')
                  : readiness.status === 'RED'
                    ? tri('BLOQUÉ', 'BLOCKED', 'BLOQUEADO')
                    : tri('EN COURS', 'IN PROGRESS', 'EN CURSO')}
              </span>
            </div>

            <div className="mt-4">
              <CapstoneReadinessGauge
                scorePct={readiness.scorePct}
                status={readiness.status}
                pillarScores={readiness.pillarScores}
                hardLocks={readiness.hardLocks}
                lang={lang}
              />
            </div>

            {readiness.hardLocks.length > 0 && (
              <div className="mt-3 flex items-start gap-1.5 text-xs font-semibold text-red-800">
                <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" />
                <span>
                  {tri('Verrous bloquants restants :', 'Critical blockers remaining:', 'Bloqueos críticos restantes:')}{' '}
                  {readiness.hardLocks.map((lock) => formatBlockerLabel(lock, lang)).join(' · ')}
                </span>
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <button
              type="button"
              onClick={exportReadinessPlan}
              className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-800"
            >
              <FileDown className="h-4 w-4" />
              <span>{tri('Exporter Plan d’Action Final (PDF FR/EN)', 'Export Capstone Readiness Plan (FR/EN PDF)', 'Exportar Plan de Acción Final (PDF)')}</span>
            </button>
            <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-800">
              <CheckCircle2 className="h-4 w-4" />
              <span>
                {readiness.status === 'GREEN'
                  ? tri('Dossier prêt pour l’acheteur UE', 'Buyer-Ready EUDR Dossier Verified', 'Expediente EUDR listo para comprador UE')
                  : tri(
                      `Score actuel ${readiness.scorePct} % — levez les verrous ci-dessus`,
                      `Current readiness ${readiness.scorePct}% — resolve remaining blockers above`,
                      `Preparación actual ${readiness.scorePct} % — resuelva los bloqueos anteriores`
                    )}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

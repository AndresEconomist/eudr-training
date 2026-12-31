import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, FileDown, Landmark } from 'lucide-react';
import { useAppState } from '../../state/AppStateContext';
import { useI18n } from '../../i18n/i18n';
import { eudrRules, getScbfeInstrumentsForCountry } from '../../rules/rulesLoader';
import { generateBilingualPdf } from '../../exports/exportHelpers';
import { ConsequenceBanner, FadedStepBar, LegalTooltip } from '../../components/common/CommonUi';
import { ModuleVisualDiagram } from '../../components/visuals/ModuleDiagrams';

export const Module11View: React.FC = () => {
  const { state, setState, navigate, unlockModuleDrill } = useAppState();
  const { tri, lang } = useI18n();
  const [step, setStep] = useState<1 | 2 | 3>(1);

  // Step 2: 2 Toxic Clauses (3 counter-clause choices each)
  const [fixedClauses, setFixedClauses] = useState<string[]>(state.module11.brokenClausesFixed);
  const [clausePicks, setClausePicks] = useState<Record<string, 'a' | 'b' | 'c'>>({});

  // Step 3: 4-Round Negotiation
  const [round, setRound] = useState<1 | 2 | 3 | 4>(1);
  const [cashScore, setCashScore] = useState<number>(70);
  const [privacyScore, setPrivacyScore] = useState<number>(70);
  const [acceptanceScore, setAcceptanceScore] = useState<number>(75);
  const [roundFeedback, setRoundFeedback] = useState<string | null>(null);
  const [womenOrYouth, setWomenOrYouth] = useState<boolean>(
    state.shipmentProfile.ownerDemographics.womenLed ||
      state.shipmentProfile.ownerDemographics.youthLed
  );

  const enf = eudrRules.enforcementAndMitigation;
  const scbfe = eudrRules.scbfeFinancingAndSupport;
  const countryInstruments = getScbfeInstrumentsForCountry(state.shipmentProfile.countryIso2 ?? 'CM');
  const isFobOrCif =
    state.module3.businessModel === 'non_eu_exporter_fob_cif' || !state.module3.obligations.requiresTracesAccount;

  const chooseCounterClause = (clauseId: string, opt: 'a' | 'b' | 'c', correctOpt: 'a' | 'b' | 'c') => {
    setClausePicks((prev) => ({ ...prev, [clauseId]: opt }));
    if (opt === correctOpt) {
      setFixedClauses((prev) => (prev.includes(clauseId) ? prev : [...prev, clauseId]));
    }
  };

  const chooseRoundOption = (opt: 'A' | 'B' | 'C') => {
    let dc = 0;
    let dp = 0;
    let da = 0;
    let fb = '';

    if (round === 1) {
      if (opt === 'A') {
        dc = -15; da = +5;
        fb = tri('Risque opérationnel élevé (21 jours avant récolte irréaliste).', 'Unrealistic operational risk (21 days pre-harvest).', 'Riesgo operativo irreal (21 días antes de la corta).');
      } else if (opt === 'B') {
        dc = +10; dp = +10; da = +5;
        fb = isFobOrCif
          ? tri('Optimal : En FOB/CIF vous refusez le dépôt TRACES-NT et livrez le Data Pack 5 jours avant chargement.', 'Optimal: Under FOB/CIF you decline TRACES-NT filing and deliver Data Pack 5 days before loading.', 'Óptimo: En FOB/CIF rechaza presentar en TRACES-NT y entrega el Data Pack 5 días antes de cargar.')
          : tri('Optimal : En DDP vous allouez clairement les coûts EORI / Représentant autorisé.', 'Optimal: Under DDP you allocate EORI / Authorised Representative costs clearly.', 'Óptimo: En DDP asigna claramente los costes de EORI / Representante Autorizado.');
      } else {
        da = -40;
        fb = tri('L’acheteur refuse : il doit obtenir le N° DDR avant le dédouanement (art. 26(4)).', 'Deal fails: EU buyer needs DDS Reference Number before customs declaration (Art. 26(4)).', 'El comprador rechaza: necesita el N.º de Referencia DDS antes de aduana (art. 26(4)).');
      }
    } else if (round === 2) {
      if (opt === 'A') {
        dp = -35; da = +5;
        fb = tri('Danger : vos parcelles sont exposées aux concurrents en aval.', 'Risk: exposes your sourcing zones to downstream competitors.', 'Peligro: expone sus parcelas de origen a competidores aguas abajo.');
      } else if (opt === 'B') {
        dp = +15; da = +5;
        fb = tri('Optimal : geoLocationConfidential = TRUE protège vos fournisseurs tout en respectant l’art. 5(6).', 'Optimal: geoLocationConfidential = TRUE protects trade secrets while complying with Art. 5(6).', 'Óptimo: geoLocationConfidential = TRUE protege secretos comerciales cumpliendo el art. 5(6).');
      } else {
        da = -40;
        fb = tri('Illégal : l’opérateur UE ne peut pas déposer de DDR sans coordonnées.', 'Illegal: EU Operator cannot file DDS without coordinates.', 'Ilegal: el Operador UE no puede presentar la DDD (DDS) sin coordenadas.');
      }
    } else if (round === 3) {
      if (opt === 'A') {
        dc = -30;
        fb = tri(
          `Exposition grave lors des suspensions de ${enf.customsSuspensionWorkingDays} jours ouvrés (${enf.customsSuspensionPerishableHours}h périssables).`,
          `Severe cash-flow exposure during ${enf.customsSuspensionWorkingDays}-working-day (${enf.customsSuspensionPerishableHours}h perishable) holds.`,
          `Grave exposición de liquidez en retenciones de ${enf.customsSuspensionWorkingDays} días hábiles (${enf.customsSuspensionPerishableHours}h perecederos).`
        );
      } else if (opt === 'B') {
        dc = +15; dp = +5; da = +5;
        fb = tri('Optimal : partage selon la faute (dossier acheteur manquant vs DDR tardive acheteur).', 'Optimal: fault-based split (missing dossier acheteur vs. late buyer DDS).', 'Óptimo: reparto según culpa (dossier acheteur ausente vs. DDS tardía del comprador).');
      } else {
        da = -35;
        fb = tri('L’acheteur rejette le contrat.', 'Buyer rejects contract.', 'El comprador rechaza el contrato.');
      }
    } else if (round === 4) {
      if (opt === 'A') {
        dc = -20; dp = -20;
        fb = tri('Risque élevé d’échec à l’audit GPS.', 'High GPS audit-failure risk.', 'Alto riesgo de suspender auditoría GPS.');
      } else if (opt === 'B') {
        dc = +15; da = +10;
        fb = tri(
          'Optimal : Art. 11(1) cofinancement acheteur + guichet Banque mondiale SCBFE.',
          'Optimal: Art. 11(1) buyer co-funding + World Bank SCBFE financing window.',
          'Óptimo: cofinanciación del comprador Art. 11(1) + ventanilla SCBFE del Banco Mundial.'
        );
      } else {
        da = -35;
        fb = tri('L’acheteur part : le marché ne garantit aucune prime de prix RDUE automatique (0–10 % historique).', 'Buyer walks away: market pays no automatic EUDR price premium (0–10% historical).', 'El comprador se retira: el mercado no paga prima automática EUDR (0–10 % histórico).');
      }
    }

    const nextC = Math.max(0, Math.min(100, cashScore + dc));
    const nextP = Math.max(0, Math.min(100, privacyScore + dp));
    const nextA = Math.max(0, Math.min(100, acceptanceScore + da));
    setCashScore(nextC);
    setPrivacyScore(nextP);
    setAcceptanceScore(nextA);
    setRoundFeedback(fb);

    const primaryInst = countryInstruments[0];
    const covPct =
      primaryInst?.type === 'CREDIT_GUARANTEE'
        ? womenOrYouth
          ? primaryInst.coverageWomenYouthPct ?? 70
          : primaryInst.coverageStandardPct ?? 60
        : primaryInst?.matchingRatioPct ?? null;

    setState((prev) => ({
      ...prev,
      shipmentProfile: {
        ...prev.shipmentProfile,
        ownerDemographics: { womenLed: womenOrYouth, youthLed: womenOrYouth }
      },
      module11: {
        completed: round === 4,
        stepCompleted: 3,
        brokenClausesFixed: fixedClauses,
        negotiationScores: {
          cashFlowProtection: nextC,
          dataPrivacyAndLiability: nextP,
          buyerDealAcceptance: nextA
        },
        selectedClauses: {
          dataPackLeadDays: 5,
          geoLocationConfidential: true,
          customsHoldLiability: 'fault_based_split',
          art11CoFundingRequested: true
        },
        matchedFinancingInstrument: {
          instrumentId: primaryInst?.id ?? null,
          coveragePct: covPct,
          preconditionsMet: primaryInst?.preconditions ?? []
        }
      }
    }));
    if (round === 4) {
      unlockModuleDrill(11, false);
    }
  };

  const exportContractAndFinanceBrief = () => {
    const inst = countryInstruments[0];
    generateBilingualPdf(
      `Contract Addendum & SCBFE Financing Brief — ${state.shipmentProfile.batchId}`,
      [
        {
          heading: '1. Balanced EUDR Clauses / Clauses Équilibrées',
          lines: [
            `Data Pack Lead Time: 5 days prior to vessel loading (Art. 4(2), Art. 26(4))`,
            `Confidentiality: geoLocationConfidential = TRUE (FAQ 3.6 & 3.6.1)`,
            `Customs Hold Liability: Fault-based split (${enf.customsSuspensionWorkingDays} working days / ${enf.customsSuspensionPerishableHours}h perishable)`,
            `Sanctions Note: Art. 25 sets >=${enf.minMaxFinePercentEuTurnoverFloor}% EU turnover as minimum FLOOR for maximum fines (not a cap).`,
            `Cost Sharing: Buyer capacity-building & audit co-funding under Art. 11(1).`
          ]
        },
        {
          heading: '2. World Bank SCBFE Phase 1 Financing Match',
          lines: inst
            ? [
                `Instrument: ${inst.name}`,
                inst.type === 'CREDIT_GUARANTEE'
                  ? `CAR NGIF PCG: ${womenOrYouth ? inst.coverageWomenYouthPct : inst.coverageStandardPct}% coverage | Fee: ${inst.riskFeeRangePct}% | Commitment fee: ${inst.commitmentFeePct}% | Stop-loss: ${inst.stopLossCapPct}%`
                  : `Matching Ratio: ${inst.matchingRatioPct ?? 'N/A'}% | Envelope: US$${inst.envelopeUsdMillions}M`,
                `ESF Safeguards: Geolocation data ownership, FPIC (ESS7), smallholder inclusion.`
              ]
            : ['Country scheduled for SCBFE Phase 2/3 (Gabon Phase 2, DRC Phase 3).']
        }
      ],
      `${state.shipmentProfile.batchId}_Contract_SCBFE_Brief_FR_EN.pdf`
    );
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <div>
          <h1 className="text-lg font-bold text-slate-900">
            {tri(
              'Module 11 — Négociateur de Contrats, Coûts & Financement SCBFE',
              'Module 11 — Contract Clause, Cost-Share & SCBFE Financing Negotiator',
              'Módulo 11 — Negociador de Contratos, Costes y Financiación SCBFE'
            )}
          </h1>
          <p className="mt-1 text-xs text-slate-600">
            {tri(
              `Plancher d'amende Art. 25 : >=${enf.minMaxFinePercentEuTurnoverFloor}% du CA UE. Prime de prix RDUE automatique : aucune (0–${scbfe.historicalCertificationPremiumPct.split('-')[1]} % historique).`,
              `Art. 25 fine floor: >=${enf.minMaxFinePercentEuTurnoverFloor}% EU turnover. No automatic EUDR price premium (0–10% historical).`,
              `Mínimo de multa Art. 25: >=${enf.minMaxFinePercentEuTurnoverFloor}% facturación UE. Sin prima automática EUDR (0–10 % histórico).`
            )}
          </p>
        </div>
        <button
          type="button"
          onClick={() =>
            generateBilingualPdf(
              `1-Page 4-Clause Negotiation Card — ${state.shipmentProfile.batchId}`,
              [
                {
                  heading: '4 Balanced Contract Clauses + SCBFE Guardrail',
                  lines: [
                    '1. Lead Time: Seller delivers Data Pack 5-7 days before loading (FOB/CIF); Buyer files DDS.',
                    '2. Privacy: Buyer sets geoLocationConfidential = TRUE (FAQ 3.6); no third-party plot sharing.',
                    '3. Fault-Based Demurrage Split: Seller pays if Data Pack defective; Buyer pays if late DDS or random 1%/3%/9% check.',
                    '4. Art. 11(1) Co-Funding: Buyer co-funds initial GPS mapping/audits; Seller archives records 5 years.',
                    'SCBFE Note: CAR 60%/70% NGIF PCG; CM/RoC 50% Matching Grants (never promise guaranteed bank rate cuts).'
                  ]
                }
              ],
              `${state.shipmentProfile.batchId}_M11_Contract_Negotiation_Card.pdf`
            )
          }
          className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-700 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-900 hover:bg-emerald-100"
        >
          <FileDown className="h-3.5 w-3.5" />
          <span>{tri('Fiche Négociation (PDF)', '1-Page Checklist (PDF)', 'Ficha Negociación (PDF)')}</span>
        </button>
      </div>

      <FadedStepBar
        activeStep={step}
        maxUnlockedStep={state.module11.completed ? 3 : fixedClauses.length === 2 ? 3 : 2}
        onSelectStep={setStep}
      />

      {step === 1 && (
        <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <ModuleVisualDiagram id="m11_contract_split" lang={lang} />
          <ConsequenceBanner
            variant="info"
            title={tri('Exemple résolu : Avenant type CEMAC FOB Douala → Anvers', 'Solved Example: CEMAC FOB Douala → Antwerp Addendum', 'Ejemplo resuelto: Adenda modelo CEMAC FOB Duala → Amberes')}
            body={tri(
              '1) dossier acheteur livré 7j avant embarquement ; 2) geoLocationConfidential = TRUE ; 3) Partage selon la faute sur les suspensions de 3 jours ouvrés ; 4) Cofinancement GPS/audit via Art. 11(1).',
              '1) Data Pack 7d pre-loading; 2) geoLocationConfidential = TRUE; 3) Fault-based split for 3-working-day holds; 4) Art. 11(1) GPS/audit cost-share.',
              '1) Data Pack 7d antes del embarque; 2) geoLocationConfidential = TRUE; 3) Reparto por culpa en retenciones de 3 días hábiles; 4) Cofinanciación GPS/auditoría Art. 11(1).'
            )}
            citation="Art. 11(1), Art. 17(3) & Art. 25"
          />
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => setStep(2)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-4 py-2 text-xs font-bold text-white"
            >
              <span>{tri('Étape 2 : Remplacer 2 clauses toxiques', 'Step 2: Fix 2 Toxic Clauses', 'Paso 2: Sustituir 2 cláusulas tóxicas')}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          {[
            {
              id: 'unlimited_demurrage',
              badFr: '« Le fournisseur paie 100 % des surestaries même si l’importateur UE dépose la DDR en retard. »',
              badEn: '"Supplier bears 100% of port demurrage even if EU Importer files the DDS late."',
              badEs: '«El proveedor paga el 100 % de las demoras incluso si el Importador UE presenta tarde la DDD (DDS).»',
              correct: 'b' as const,
              options: [
                {
                  id: 'a' as const,
                  fr: 'Accepter 100 % des surestaries contre une promesse verbale',
                  en: 'Accept 100% demurrage in exchange for a verbal promise',
                  es: 'Aceptar el 100 % de las demoras a cambio de una promesa verbal',
                  feedbackFr: 'Piège de trésorerie : un contrôle aléatoire (1%/3%/9%) ou retard acheteur peut ruiner la scierie.',
                  feedbackEn: 'Cash-flow trap: a random 1%/3%/9% check or buyer delay can wipe out your mill margin.',
                  feedbackEs: 'Trampa de liquidez: una inspección aleatoria o retraso del comprador arruina su margen.'
                },
                {
                  id: 'b' as const,
                  fr: 'Partage selon la faute : Vendeur si dossier acheteur défectueux ; Acheteur si DDR tardive ou contrôle aléatoire',
                  en: 'Fault-based split: Seller if Data Pack defective; Buyer if late DDS or routine check',
                  es: 'Reparto según culpa: Vendedor si paquete de datos defectuoso; Comprador si DDS tardía o control aleatorio',
                  feedbackFr: 'Équilibré : chaque partie assume sa propre responsabilité.',
                  feedbackEn: 'Balanced: each party covers only delays caused by its own failures.',
                  feedbackEs: 'Equilibrado: cada parte asume únicamente sus propios retrasos.'
                },
                {
                  id: 'c' as const,
                  fr: 'Exiger une prime de prix obligatoire de 25 % prévue par le RDUE',
                  en: 'Demand a mandatory 25% EUDR consumer price premium',
                  es: 'Exigir una prima obligatoria del 25 % prevista por el EUDR',
                  feedbackFr: 'Irréaliste : le RDUE ne prévoit aucune prime de prix automatique.',
                  feedbackEn: 'Unrealistic: EUDR creates zero automatic consumer price premium.',
                  feedbackEs: 'Irreal: el EUDR no establece ninguna prima automática de precio.'
                }
              ]
            },
            {
              id: 'public_geolocation',
              badFr: '« Le fournisseur renonce à la confidentialité (geoLocationConfidential = FALSE). »',
              badEn: '"Supplier waives geolocation confidentiality (geoLocationConfidential = FALSE)."',
              badEs: '«El proveedor renuncia a la confidencialidad (geoLocationConfidential = FALSE).»',
              correct: 'b' as const,
              options: [
                {
                  id: 'a' as const,
                  fr: 'Supprimer toutes les coordonnées GPS du dossier acheteur',
                  en: 'Remove all GPS coordinates from the Data Pack',
                  es: 'Eliminar todas las coordenadas GPS del paquete de datos',
                  feedbackFr: 'Illégal : l’importateur UE ne peut pas déposer de DDR sans GeoJSON.',
                  feedbackEn: 'Illegal: the EU importer cannot file a DDS without plot GeoJSON.',
                  feedbackEs: 'Ilegal: el importador UE no puede presentar la DDD (DDS) sin GeoJSON.'
                },
                {
                  id: 'b' as const,
                  fr: 'Exiger geoLocationConfidential = TRUE et interdire la divulgation aux concurrents (FAQ 3.6)',
                  en: 'Require geoLocationConfidential = TRUE and ban third-party plot sharing (FAQ 3.6)',
                  es: 'Exigir geoLocationConfidential = TRUE y prohibir divulgación a terceros (FAQ 3.6)',
                  feedbackFr: 'Optimal : protège vos sources tout en donnant aux douanes l’accès légal.',
                  feedbackEn: 'Optimal: protects your sourcing secrets while keeping full authority visibility.',
                  feedbackEs: 'Óptimo: protege sus orígenes manteniendo la visibilidad legal para aduanas.'
                },
                {
                  id: 'c' as const,
                  fr: 'Publier les parcelles et le N° de Vérification sur le site web',
                  en: 'Publish plots and Verification Number on your public website',
                  es: 'Publicar las parcelas y el N.º de Verificación en su web pública',
                  feedbackFr: 'Risque commercial : expose vos concessions et clients à tous vos concurrents.',
                  feedbackEn: 'Commercial risk: exposes your exact concessions and suppliers to competitors.',
                  feedbackEs: 'Riesgo comercial: expone sus concesiones y proveedores a la competencia.'
                }
              ]
            }
          ].map((c) => {
            const fixed = fixedClauses.includes(c.id);
            const picked = clausePicks[c.id];
            const pickedOpt = c.options.find((o) => o.id === picked);
            return (
              <div
                key={c.id}
                className={`space-y-2 rounded-lg border p-3 text-xs ${
                  fixed ? 'border-emerald-300 bg-emerald-50' : 'border-red-200 bg-red-50'
                }`}
              >
                <div className={fixed ? 'line-through text-slate-500' : 'font-semibold text-red-900'}>
                  {tri(c.badFr, c.badEn, c.badEs)}
                </div>
                <div className="grid gap-1.5 sm:grid-cols-3">
                  {c.options.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => chooseCounterClause(c.id, opt.id, c.correct)}
                      className={`rounded-md border p-2 text-left text-[11px] font-semibold transition ${
                        picked === opt.id
                          ? opt.id === c.correct
                            ? 'border-emerald-600 bg-emerald-700 text-white'
                            : 'border-red-600 bg-red-700 text-white'
                          : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-100'
                      }`}
                    >
                      {tri(opt.fr, opt.en, opt.es)}
                    </button>
                  ))}
                </div>
                {pickedOpt && picked !== c.correct && (
                  <div className="text-[11px] font-medium text-red-900">
                    {tri(pickedOpt.feedbackFr, pickedOpt.feedbackEn, pickedOpt.feedbackEs)}
                  </div>
                )}
              </div>
            );
          })}
          {fixedClauses.length === 2 && (
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setStep(3)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-4 py-2 text-xs font-bold text-white"
              >
                <span>{tri('Étape 3 : Négociation en 4 tours', 'Step 3: 4-Round Negotiation Sim', 'Paso 3: Simulación de negociación en 4 rondas')}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      )}

      {step === 3 && (
        <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          {/* 3 Live Gauges */}
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-lg bg-slate-50 p-3 text-xs">
              <div className="text-slate-500">{tri('Protection Trésorerie', 'Cash-Flow Protection', 'Protección de Liquidez')}</div>
              <div className={`mt-1 text-lg font-extrabold ${cashScore < 50 ? 'text-red-700' : 'text-emerald-700'}`}>
                {cashScore}/100
              </div>
            </div>
            <div className="rounded-lg bg-slate-50 p-3 text-xs">
              <div className="text-slate-500">{tri('Confidentialité & Responsabilité', 'Data Privacy & Liability', 'Privacidad y Responsabilidad')}</div>
              <div className="mt-1 text-lg font-extrabold text-sky-700">{privacyScore}/100</div>
            </div>
            <div className="rounded-lg bg-slate-50 p-3 text-xs">
              <div className="text-slate-500">{tri('Acceptation Acheteur', 'Buyer Deal Acceptance', 'Aceptación del Comprador')}</div>
              <div className={`mt-1 text-lg font-extrabold ${acceptanceScore < 40 ? 'text-red-700' : 'text-amber-700'}`}>
                {acceptanceScore}/100
              </div>
            </div>
          </div>

          {acceptanceScore < 40 && (
            <ConsequenceBanner
              variant="danger"
              title={tri('Alerte Rupture : L’acheteur menace de quitter la négociation', 'Deal-Break Alert: Buyer Threatens to Walk Away', 'Alerta de Ruptura: El comprador amenaza con retirarse')}
              body={tri(
                'Votre refus de fournir les données avant dédouanement ou votre exigence de prime bloque l’accord commercial.',
                'Your refusal to supply pre-clearance data or demand for an automatic premium breaks buyer deal acceptance.',
                'Su negativa a entregar datos preaduana o exigir una prima automática rompe el acuerdo comercial.'
              )}
            />
          )}

          {cashScore < 50 && (
            <ConsequenceBanner
              variant="danger"
              title={tri('Alerte Trésorerie : Risque d’insolvabilité sur blocage portuaire', 'Cash-Flow Alert: Port-Hold Insolvency Exposure', 'Alerta de Caja: Riesgo por retención portuaria')}
              body={tri(
                'Accepter 100 % des surestaries ou absorber seul les coûts d’audit expose la PME lors d’un gel douanier de 3 jours ouvrés.',
                'Accepting strict demurrage liability or absorbing 100% of audit costs exposes the SME during 3-working-day holds.',
                'Aceptar demoras estrictas o absorber el 100 % de los costes de auditoría expone a la PYME en retenciones de 3 días hábiles.'
              )}
            />
          )}

          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-bold text-emerald-900">
              {tri(`Tour ${round} / 4`, `Round ${round} / 4`, `Ronda ${round} / 4`)}
            </span>
            <label className="flex items-center gap-2 text-slate-700">
              <input
                type="checkbox"
                checked={womenOrYouth}
                onChange={(e) => setWomenOrYouth(e.target.checked)}
              />
              <span>{tri('PME dirigée par femme/jeune (RCA 70 % PCG)', 'Women/youth-led SME (CAR 70% PCG)', 'PYME liderada por mujeres/jóvenes (RCA 70 % PCG)')}</span>
            </label>
          </div>

          <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 text-xs">
            {round === 1 &&
              tri(
                'Tour 1 (Délai & Rôle) : « Envoyez le GeoJSON 21j avant récolte et ouvrez un compte TRACES-NT. »',
                'Round 1 (Lead Time & Role): "Send GeoJSON 21 days pre-harvest and open a TRACES-NT account."',
                'Ronda 1 (Plazo y Rol): «Envíen el GeoJSON 21 días antes de cortar y abran una cuenta TRACES-NT.»'
              )}
            {round === 2 &&
              tri(
                'Tour 2 (Confidentialité) : « Mettez geoLocationConfidential à FALSE pour nos clients finaux. »',
                'Round 2 (Privacy): "Set geoLocationConfidential to FALSE so retail clients see every plot."',
                'Ronda 2 (Privacidad): «Pongan geoLocationConfidential en FALSE para nuestros clientes finales.»'
              )}
            {round === 3 &&
              tri(
                'Tour 3 (Blocage Douanier) : « En cas de contrôle douanier Art. 17, le vendeur paie toutes les surestaries. »',
                'Round 3 (Customs Hold): "If customs holds the container under Art. 17, seller pays all demurrage."',
                'Ronda 3 (Retención Aduanera): «Si la aduana retiene bajo el Art. 17, el vendedor paga todas las demoras.»'
              )}
            {round === 4 &&
              tri(
                'Tour 4 (Coûts & Financement) : « Pas de prime de prix : absorbez 100 % des coûts GPS et d’audit. »',
                'Round 4 (Cost-Share & Finance): "No price premium: absorb 100% of GPS and audit costs."',
                'Ronda 4 (Costes y Financiación): «Sin prima de precio: absorban el 100 % de los costes GPS y de auditoría.»'
              )}
          </div>

          <div className="grid gap-2 sm:grid-cols-3">
            {(['A', 'B', 'C'] as const).map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => chooseRoundOption(opt)}
                className="rounded-lg border border-slate-300 bg-white p-3 text-left text-xs font-medium hover:bg-emerald-50"
              >
                <strong>{opt}) </strong>
                {round === 1 &&
                  (opt === 'A'
                    ? tri('Tout accepter', 'Accept all demands', 'Aceptar todo')
                    : opt === 'B'
                      ? tri('Refuser TRACES (si FOB) + Data Pack 5j avant chargement', 'Decline TRACES (FOB) + Data Pack 5d pre-loading', 'Rechazar TRACES (FOB) + Data Pack 5d antes')
                      : tri('Envoyer à l’arrivée à Anvers', 'Send upon Antwerp arrival', 'Enviar al llegar a Amberes'))}
                {round === 2 &&
                  (opt === 'A'
                    ? tri('Accepter FALSE', 'Agree to FALSE', 'Aceptar FALSE')
                    : opt === 'B'
                      ? tri('Exiger geoLocationConfidential = TRUE (FAQ 3.6.1)', 'Require geoLocationConfidential = TRUE (FAQ 3.6.1)', 'Exigir geoLocationConfidential = TRUE (FAQ 3.6.1)')
                      : tri('Refuser tout envoi GPS', 'Refuse sharing coordinates', 'Rechazar enviar coordenadas'))}
                {round === 3 &&
                  (opt === 'A'
                    ? tri('Accepter responsabilité stricte', 'Accept strict liability', 'Aceptar responsabilidad estricta')
                    : opt === 'B'
                      ? tri('Partage selon la faute (3j ouvrés / 72h)', 'Fault-based split (3 working days / 72h)', 'Reparto según culpa (3 días hábiles / 72h)')
                      : tri('Tout faire payer à l’acheteur', 'Buyer pays all holds', 'Todo a cargo del comprador'))}
                {round === 4 &&
                  (opt === 'A'
                    ? tri('Tout absorber en réduisant le GPS', 'Absorb 100% and cut corners', 'Absorber 100 % recortando en GPS')
                    : opt === 'B'
                      ? tri('Invoquer Art. 11(1) + Financement SCBFE', 'Invoke Art. 11(1) + SCBFE Financing', 'Invocar Art. 11(1) + Financiación SCBFE')
                      : tri('Exiger +25 % de prime de prix', 'Demand 25% price premium', 'Exigir +25 % de prima'))}
              </button>
            ))}
          </div>

          {roundFeedback && (
            <ConsequenceBanner variant="info" title={tri('Retour de négociation', 'Negotiation Feedback', 'Resultado de negociación')} body={roundFeedback} />
          )}

          {/* SCBFE Match Box */}
          <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-3.5 text-xs">
            <div className="flex items-center gap-2 font-bold text-emerald-950">
              <Landmark className="h-4 w-4" />
              <span>
                {tri('Guichets Banque mondiale SCBFE (Phase 1)', 'World Bank SCBFE Phase 1 Instruments', 'Ventanillas Banco Mundial SCBFE (Fase 1)')}{' '}
                <LegalTooltip citation="World Bank PAD P505923 (31 Mar 2026)" />
              </span>
            </div>
            {countryInstruments.length > 0 ? (
              <ul className="mt-2 space-y-1 text-emerald-900">
                {countryInstruments.map((inst) => (
                  <li key={inst.id}>
                    • <strong>{tri(inst.nameFr, inst.name, inst.nameEs ?? inst.name)}</strong> (US${inst.envelopeUsdMillions}M)
                    {inst.type === 'CREDIT_GUARANTEE' &&
                      tri(
                        ` — couverture ${womenOrYouth ? inst.coverageWomenYouthPct : inst.coverageStandardPct} %, commission ${inst.riskFeeRangePct} %, 0 % engagement`,
                        ` — ${womenOrYouth ? inst.coverageWomenYouthPct : inst.coverageStandardPct}% coverage, ${inst.riskFeeRangePct}% fee, 0% commitment`,
                        ` — cobertura ${womenOrYouth ? inst.coverageWomenYouthPct : inst.coverageStandardPct} %, comisión ${inst.riskFeeRangePct} %, 0 % compromiso`
                      )}
                    {inst.matchingRatioPct &&
                      tri(
                        ` — subvention à coûts partagés ${inst.matchingRatioPct} %`,
                        ` — ${inst.matchingRatioPct}% matching grant`,
                        ` — subvención compartida del ${inst.matchingRatioPct} %`
                      )}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-1 text-emerald-900">
                {tri('Pays prévu en Phase 2 (Gabon) ou Phase 3 (RDC).', 'Planned for Phase 2 (Gabon) or Phase 3 (DRC).', 'Previsto en Fase 2 (Gabón) o Fase 3 (RDC).')}
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
            <button
              type="button"
              onClick={exportContractAndFinanceBrief}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-800"
            >
              <FileDown className="h-4 w-4" />
              <span>{tri('Exporter Avenant & Note SCBFE (PDF)', 'Export Addendum & SCBFE Brief (PDF)', 'Exportar Adenda y Nota SCBFE (PDF)')}</span>
            </button>

            <div className="flex gap-2">
              {round < 4 ? (
                <button
                  type="button"
                  onClick={() => {
                    setRound((r) => (r + 1) as 1 | 2 | 3 | 4);
                    setRoundFeedback(null);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-4 py-2 text-xs font-bold text-white"
                >
                  <span>{tri('Tour suivant', 'Next Round', 'Siguiente ronda')}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => navigate('module_12')}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-4 py-2 text-xs font-bold text-white"
                >
                  <CheckCircle2 className="h-4 w-4" />
                  <span>{tri('Continuer vers Module 12 (Tableau final)', 'Continue to Module 12 (Readiness)', 'Continuar al Módulo 12 (Panel final)')}</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

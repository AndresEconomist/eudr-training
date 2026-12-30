import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, FileDown, ShieldAlert } from 'lucide-react';
import { useAppState } from '../../state/AppStateContext';
import { useI18n } from '../../i18n/i18n';
import { eudrRules, getCountryRule } from '../../rules/rulesLoader';
import { generateBilingualPdf } from '../../exports/exportHelpers';
import {
  ConfidenceSelector,
  ConsequenceBanner,
  FadedStepBar,
  LegalTooltip
} from '../../components/common/CommonUi';
import { ModuleVisualDiagram } from '../../components/visuals/ModuleDiagrams';
import type { ConfidenceLevel } from '../../state/appStateTypes';

export const Module7View: React.FC = () => {
  const { state, setState, navigate, unlockModuleDrill } = useAppState();
  const { tri, lang } = useI18n();
  const [step, setStep] = useState<1 | 2 | 3>(1);

  // Step 2 Substantiated Concern Drill
  const [selectedProofs, setSelectedProofs] = useState<string[]>([]);
  const [confidence, setConfidence] = useState<ConfidenceLevel | null>(null);
  const [drillSubmitted, setDrillSubmitted] = useState(false);

  // Step 3 Live Mitigation Builder
  const [liveMeasures, setLiveMeasures] = useState<string[]>(
    state.module7.art11MeasuresSelected.length > 0
      ? state.module7.art11MeasuresSelected
      : ['volumetric_conversion_reconciliation', 'pre_post_2020_satellite_overlay']
  );
  const [archiveReady, setArchiveReady] = useState<boolean>(state.module7.fiveYearArchiveReady);

  const country = getCountryRule(state.shipmentProfile.countryIso2 ?? 'CM')!;
  const isLowRisk = country.riskTier === 'LOW_RISK';
  const nvwa = eudrRules.enforcementAndMitigation.nvwaDryRunBenchmark;
  const enf = eudrRules.enforcementAndMitigation;

  const proofOptions = [
    {
      id: 'cemac_transit_seal_log',
      fr: 'Journal des scellés & postes de transit CEMAC (Arrêté 00135)',
      en: 'CEMAC transit checkpoint & container seal log (Order 00135)',
      es: 'Registro de precintos y puestos de tránsito CEMAC (Orden 00135)',
      targeted: true
    },
    {
      id: 'volumetric_conversion_reconciliation',
      fr: 'Réconciliation volumétrique grumes → sciages (bilan de rendement)',
      en: 'Roundwood-to-sawnwood volumetric conversion reconciliation',
      es: 'Conciliación volumétrica trozas → madera aserrada (rendimiento)',
      targeted: true
    },
    {
      id: 'unindexed_dump',
      fr: 'Joindre 150 PDF non indexés et une brochure commerciale (envoi en vrac)',
      en: 'Attach 150 unindexed PDFs and a marketing brochure (File-Dump)',
      es: 'Adjuntar 150 PDF sin indexar y un folleto comercial (envío masivo sin clasificar)',
      targeted: false
    },
    {
      id: 'fsc_logo_only',
      fr: 'Envoyer uniquement le logo FSC sans aucune preuve parcellaire',
      en: 'Send only the FSC logo with no plot-level proof',
      es: 'Enviar solo el logotipo FSC sin ninguna prueba por parcela',
      targeted: false
    }
  ];

  const toggleProof = (id: string) => {
    setSelectedProofs((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const hasFileDump = selectedProofs.includes('unindexed_dump') || selectedProofs.includes('fsc_logo_only');
  const drillCorrect =
    !hasFileDump &&
    selectedProofs.includes('cemac_transit_seal_log') &&
    selectedProofs.includes('volumetric_conversion_reconciliation');

  const submitDrill = () => {
    setDrillSubmitted(true);
    setState((prev) => ({
      ...prev,
      module7: {
        ...prev.module7,
        highScrutinyMode: isLowRisk,
        drillConfidence: confidence,
        drillPassed: drillCorrect
      }
    }));
  };

  const toggleLiveMeasure = (id: string) => {
    setLiveMeasures((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const exportMitigationSummary = () => {
    generateBilingualPdf(
      `Art. 11 Mitigation Summary — ${state.shipmentProfile.batchId}`,
      [
        {
          heading: '1. Country Risk & Scrutiny Regime',
          lines: [
            `Country: ${country.name} (${country.riskTier})`,
            `High-Scrutiny Low-Risk Mode (Art. 13(2)/Art. 31): ${isLowRisk ? 'ACTIVE' : 'N/A (Full Art. 10-11)'}`,
            `Retention: ${enf.mandatoryRetentionYears} years (Art. 12(5))`
          ]
        },
        {
          heading: '2. Targeted Art. 11 Mitigation Measures Selected',
          lines: liveMeasures.map((m) => `- ${m}`)
        }
      ],
      `${state.shipmentProfile.batchId}_Art11_Mitigation_Summary.pdf`
    );
  };

  const saveAndContinue = () => {
    setState((prev) => ({
      ...prev,
      module7: {
        completed: true,
        stepCompleted: 3,
        highScrutinyMode: isLowRisk,
        art10Triggers: isLowRisk
          ? ['transit_circumvention_art13_1', 'paper_only_regime_art10_2g']
          : ['standard_risk_art10_2a', 'corruption_doc_reliability_art10_2g'],
        art11MeasuresSelected: liveMeasures,
        residualRiskStatus: liveMeasures.length >= 2 && archiveReady ? 'negligible' : 'non_negligible',
        fiveYearArchiveReady: archiveReady,
        drillConfidence: confidence,
        drillPassed: drillCorrect
      }
    }));
    unlockModuleDrill(7, false);
    navigate('module_8');
  };

  return (
    <div className="space-y-5">
      <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <h1 className="text-lg font-bold text-slate-900">
          {tri(
            'Module 7 — Atténuation des risques (Art. 11) & Préoccupation étayée (Art. 31)',
            'Module 7 — Art. 11 Risk Mitigation & "Substantiated Concern" Drill',
            'Módulo 7 — Mitigación de Riesgos (Art. 11) y Alerta Fundada (Art. 31)'
          )}
        </h1>
        <p className="mt-1 text-xs text-slate-600">
          {tri(
            `Audit à blanc NVWA : seuls ${nvwa.fullyCompliant}/${nvwa.totalAudited} opérateurs étaient pleinement conformes (${nvwa.sufficientArt11}/${nvwa.totalAudited} en atténuation Art. 11).`,
            `NVWA dry-run benchmark: only ${nvwa.fullyCompliant}/${nvwa.totalAudited} operators were fully compliant (${nvwa.sufficientArt11}/${nvwa.totalAudited} sufficient on Art. 11 mitigation).`,
            `Auditoría piloto NVWA: solo ${nvwa.fullyCompliant}/${nvwa.totalAudited} operadores cumplieron plenamente (${nvwa.sufficientArt11}/${nvwa.totalAudited} suficientes en Art. 11).`
          )}
        </p>
      </div>

      <FadedStepBar
        activeStep={step}
        maxUnlockedStep={state.module7.completed ? 3 : drillSubmitted && drillCorrect ? 3 : 2}
        onSelectStep={setStep}
      />

      {step === 1 && (
        <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <ModuleVisualDiagram id="m7_hold_timeline" lang={lang} />
          <ConsequenceBanner
            variant="info"
            title={tri(
              'Exemple résolu : Dossier Sapelli UFA Cameroun (Risque Standard — 3 % contrôles)',
              'Solved Example: Cameroon UFA Sapelli Dossier (Standard Risk — 3% checks)',
              'Ejemplo resuelto: Expediente Sapelli UFA Camerún (Riesgo Estándar — 3 % controles)'
            )}
            body={tri(
              'Au lieu d’un envoi massif de fichiers, l’opérateur associe 3 preuves ciblées aux drapeaux Art. 10(2) : (1) superposition satellite pré/post-2020, (2) réconciliation de rendement 42 %, (3) rapport d’audit indépendant Art. 11(1)(b). Résultat : Risque négligeable atteint.',
              'Instead of a file dump, the operator matches 3 targeted proofs to Art. 10(2) flags: (1) pre/post-2020 satellite overlay, (2) 42% conversion reconciliation, (3) independent audit report (Art. 11(1)(b)). Result: Negligible Risk Achieved.',
              'En lugar de volcar archivos, el operador vincula 3 pruebas específicas a las alertas Art. 10(2): (1) superposición satelital pre/post-2020, (2) conciliación de rendimiento 42 %, (3) auditoría independiente Art. 11(1)(b). Resultado: Riesgo despreciable.'
            )}
            citation="Art. 10(2), Art. 11(1) & Art. 2(26)"
          />
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => setStep(2)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-4 py-2 text-xs font-bold text-white"
            >
              <span>{tri('Étape 2 : Alerte ONG Art. 31 (Préoccupation étayée)', 'Step 2: Art. 31 NGO Substantiated Concern Drill', 'Paso 2: Alerta ONG Art. 31 (Preocupación fundada)')}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="rounded-lg border-2 border-red-300 bg-red-50 p-3.5 text-xs text-red-950">
            <div className="flex items-center gap-2 font-bold">
              <ShieldAlert className="h-4 w-4" />
              <span>
                {tri(
                  `Alerte Art. 31 / Art. 13(2) : Une ONG signale un pic de volume suspect sur le corridor RCA → Douala`,
                  `Art. 31 / Art. 13(2) Alert: NGO flags unexplained volume spike on CAR → Douala corridor`,
                  `Alerta Art. 31 / Art. 13(2): Una ONG señala un pico sospechoso de volumen en el corredor RCA → Duala`
                )}
              </span>
            </div>
            <p className="mt-1">
              {tri(
                `La diligence simplifiée est immédiatement suspendue. Sans réponse ciblée, la douane peut suspendre la mainlevée pendant ${enf.customsSuspensionWorkingDays} jours ouvrés (${enf.customsSuspensionPerishableHours}h périssables).`,
                `Simplified Due Diligence collapses immediately. Without targeted mitigation, customs may suspend release for ${enf.customsSuspensionWorkingDays} working days (${enf.customsSuspensionPerishableHours}h perishables).`,
                `La diligencia simplificada decae al instante. Sin respuesta dirigida, la aduana puede suspender el levante ${enf.customsSuspensionWorkingDays} días hábiles (${enf.customsSuspensionPerishableHours}h perecederos).`
              )}
            </p>
          </div>

          <div className="space-y-2">
            {proofOptions.map((opt) => (
              <label
                key={opt.id}
                className={`flex cursor-pointer items-center gap-2.5 rounded-lg border p-3 text-xs ${
                  selectedProofs.includes(opt.id)
                    ? 'border-emerald-700 bg-emerald-50 font-semibold'
                    : 'border-slate-200 bg-white'
                }`}
              >
                <input
                  type="checkbox"
                  checked={selectedProofs.includes(opt.id)}
                  onChange={() => toggleProof(opt.id)}
                />
                <span>{tri(opt.fr, opt.en, opt.es)}</span>
              </label>
            ))}
          </div>

          <ConfidenceSelector value={confidence} onChange={setConfidence} />

          <div className="flex justify-end">
            <button
              type="button"
              disabled={selectedProofs.length === 0 || !confidence}
              onClick={submitDrill}
              className="rounded-lg bg-emerald-700 px-4 py-2 text-xs font-bold text-white disabled:opacity-40"
            >
              {tri('Soumettre la réponse à l’audit', 'Submit Audit Response', 'Enviar respuesta a auditoría')}
            </button>
          </div>

          {drillSubmitted && (
            <div className="space-y-3">
              <ConsequenceBanner
                variant={drillCorrect ? 'success' : 'danger'}
                title={
                  drillCorrect
                    ? tri('Risque ramené à négligeable !', 'Risk Reduced to Negligible!', '¡Riesgo reducido a despreciable!')
                    : hasFileDump
                      ? tri('Pénalité envoi en vrac / couloir vert : lot bloqué 3 jours ouvrés', 'File-Dump / Green-Lane Penalty: 3-Working-Day Customs Hold', 'Penalización por envío masivo / vía verde: retención de 3 días hábiles')
                      : tri('Preuves insuffisantes : Risque non négligeable', 'Insufficient Evidence: Non-Negligible Risk', 'Pruebas insuficientes: Riesgo no despreciable')
                }
                body={
                  drillCorrect
                    ? tri(
                        'Vous avez ciblé exactement le journal des scellés CEMAC et la réconciliation volumétrique sans noyer l’auditeur.',
                        'You targeted the exact CEMAC seal log and volumetric reconciliation without overloading the reviewer.',
                        'Ha aportado exactamente el registro de precintos CEMAC y la conciliación volumétrica sin saturar al auditor.'
                      )
                    : tri(
                        'Évitez les dépôts en vrac ou les logos de certification seuls : sélectionnez uniquement les 2 preuves répondant à la cause racine.',
                        'Avoid file dumps or certification logos alone: select only the 2 root-cause proofs.',
                        'Evite volcados masivos o logotipos solos: seleccione únicamente las 2 pruebas de causa raíz.'
                      )
                }
                citation="Art. 11(1), Art. 17(3) & Art. 31"
              />
              {drillCorrect && (
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => setStep(3)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-4 py-2 text-xs font-bold text-white"
                  >
                    <span>{tri('Étape 3 : Plan d’atténuation en direct', 'Step 3: Live Mitigation Builder', 'Paso 3: Plan de mitigación en vivo')}</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {step === 3 && (
        <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="text-xs font-bold text-slate-700">
            {tri('Mesures d’atténuation Art. 11 sélectionnées pour votre lot :', 'Selected Art. 11 Mitigation Measures for Your Batch:', 'Medidas de mitigación Art. 11 seleccionadas para su lote:')}{' '}
            <LegalTooltip citation="Art. 11(1)(a)-(b) & Art. 12(5)" />
          </div>
          <div className="space-y-2 text-xs">
            {[
              { id: 'pre_post_2020_satellite_overlay', fr: 'Superposition satellite pré/post-31 déc. 2020', en: 'Pre/post-31 Dec 2020 satellite overlay', es: 'Superposición satelital pre/post-31 dic. 2020' },
              { id: 'volumetric_conversion_reconciliation', fr: 'Réconciliation volumétrique grumes → sciages', en: 'Volumetric conversion reconciliation', es: 'Conciliación volumétrica trozas → madera aserrada' },
              { id: 'cemac_transit_seal_log', fr: 'Journal scellés & postes transit CEMAC', en: 'CEMAC transit seal & checkpoint log', es: 'Registro de precintos y puestos CEMAC' },
              { id: 'independent_third_party_audit', fr: 'Rapport d’audit indépendant / vérification tierce partie', en: 'Independent third-party audit report', es: 'Informe de auditoría independiente de terceros' }
            ].map((m) => (
              <label key={m.id} className="flex items-center gap-2 rounded-lg border border-slate-200 p-2.5">
                <input
                  type="checkbox"
                  checked={liveMeasures.includes(m.id)}
                  onChange={() => toggleLiveMeasure(m.id)}
                />
                <span>{tri(m.fr, m.en, m.es)}</span>
              </label>
            ))}
          </div>

          <label className="flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-xs font-semibold text-emerald-950">
            <input
              type="checkbox"
              checked={archiveReady}
              onChange={(e) => setArchiveReady(e.target.checked)}
            />
            <span>
              {tri(
                `Je confirme l’archivage des preuves et revues annuelles pendant ${enf.mandatoryRetentionYears} ans (Art. 12(5)).`,
                `I confirm ${enf.mandatoryRetentionYears}-year archive retention for all evidence and annual reviews (Art. 12(5)).`,
                `Confirmo el archivo de pruebas y revisiones anuales durante ${enf.mandatoryRetentionYears} años (Art. 12(5)).`
              )}
            </span>
          </label>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
            <button
              type="button"
              onClick={exportMitigationSummary}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50"
            >
              <FileDown className="h-4 w-4" />
              <span>{tri('Exporter Résumé Art. 11 (PDF)', 'Export Art. 11 Summary (PDF)', 'Exportar Resumen Art. 11 (PDF)')}</span>
            </button>
            <button
              type="button"
              onClick={saveAndContinue}
              className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-4 py-2 text-xs font-bold text-white"
            >
              <CheckCircle2 className="h-4 w-4" />
              <span>{tri('Valider & Continuer vers Module 8', 'Save & Continue to Module 8', 'Guardar y Continuar al Módulo 8')}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

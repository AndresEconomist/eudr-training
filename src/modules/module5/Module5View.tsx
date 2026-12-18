import React, { useState } from 'react';
import { ArrowRight, Clock, FileDown, Factory, Truck } from 'lucide-react';
import { useAppState } from '../../state/AppStateContext';
import { useI18n } from '../../i18n/i18n';
import { evaluateChainOfCustody } from '../../rules/validators/cocEngine';
import { generateBilingualPdf } from '../../exports/exportHelpers';
import { ConsequenceBanner, FadedStepBar, LegalTooltip } from '../../components/common/CommonUi';
import { ModuleVisualDiagram } from '../../components/visuals/ModuleDiagrams';

export const Module5View: React.FC = () => {
  const { state, setState, navigate, unlockModuleDrill } = useAppState();
  const { tri, lang } = useI18n();
  const [step, setStep] = useState<1 | 2 | 3>(1);

  // Stage 2 Simulation State
  const [truck3Quarantined, setTruck3Quarantined] = useState<boolean>(false);
  const [simDecisionMade, setSimDecisionMade] = useState<boolean>(false);
  const [cemacLogged, setCemacLogged] = useState<boolean>(
    state.module5.transitCorridorProofs.cemacTransitPostLogged
  );
  const [sealVerified, setSealVerified] = useState<boolean>(
    state.module5.transitCorridorProofs.sealIntegrityVerified
  );
  const [sealNumber, setSealNumber] = useState<string>(
    state.module5.transitCorridorProofs.sealNumber || 'CEMAC-SL-88412'
  );

  // Stage 3 Live Yard & Volumetric Configurator
  const [inputM3, setInputM3] = useState<number>(state.module5.inputRoundwoodM3);
  const [outputM3, setOutputM3] = useState<number>(state.module5.outputProcessedM3);
  const [mixedPct, setMixedPct] = useState<number>(0);

  const isCar = state.shipmentProfile.countryIso2 === 'CF';
  const simResult = evaluateChainOfCustody({
    countryIso2: state.shipmentProfile.countryIso2,
    speciesQuery: state.shipmentProfile.speciesScientific ?? state.shipmentProfile.speciesCommon,
    inputRoundwoodM3: 100,
    outputProcessedM3: 42,
    mixedUnknownPercent: simDecisionMade && !truck3Quarantined ? 20 : 0,
    thirdCountryHub: state.shipmentProfile.thirdCountryHub,
    cemacTransitLogged: isCar ? cemacLogged : true,
    sealIntegrityVerified: isCar ? sealVerified : true
  });

  const liveResult = evaluateChainOfCustody({
    countryIso2: state.shipmentProfile.countryIso2,
    speciesQuery: state.shipmentProfile.speciesScientific ?? state.shipmentProfile.speciesCommon,
    inputRoundwoodM3: inputM3,
    outputProcessedM3: outputM3,
    mixedUnknownPercent: mixedPct,
    thirdCountryHub: state.shipmentProfile.thirdCountryHub,
    cemacTransitLogged: isCar ? cemacLogged : true,
    sealIntegrityVerified: isCar ? sealVerified : true
  });

  const exportProofSheet = () => {
    generateBilingualPdf(
      `EUDR Segregation & Transit Proof Sheet — ${state.shipmentProfile.batchId}`,
      [
        {
          heading: '1. Batch & Origin / Lot & Origine',
          lines: [
            `Company: ${state.shipmentProfile.companyName}`,
            `Country of Production: ${liveResult.effectiveOriginCountry ?? 'CM'} (Third-country hub: ${state.shipmentProfile.thirdCountryHub ?? 'None'})`,
            `Species: ${state.shipmentProfile.speciesCommon ?? 'Sapelli'} (${state.shipmentProfile.speciesScientific ?? 'Entandrophragma cylindricum'})`
          ]
        },
        {
          heading: '2. Volumetric & Net Mass / Bilan Volumétrique & Masse Nette',
          lines: [
            `Input Roundwood: ${inputM3} m3 | Output Processed: ${outputM3} m3`,
            `Conversion Yield: ${(liveResult.yieldRatio * 100).toFixed(1)}% (${liveResult.yieldStatus})`,
            `TRACES-NT netWeight (kg): ${liveResult.estimatedNetWeightKg} kg | supplementaryUnit: ${outputM3} MTQ`
          ]
        },
        {
          heading: '3. Segregation & Transit / Ségrégation & Transit',
          lines: [
            `Physical Segregation: ${mixedPct === 0 ? 'YES (0% mass balance)' : 'FAILED'}`,
            `Transit Corridor: ${isCar ? `CAR -> Cameroon -> Douala | CEMAC Post Logged: ${cemacLogged} | Seal: ${sealNumber}` : 'Direct Port Export'}`
          ]
        }
      ],
      `${state.shipmentProfile.batchId}_Segregation_Transit_Proof.pdf`
    );
  };

  const saveAndContinue = () => {
    setState((prev) => ({
      ...prev,
      module5: {
        completed: true,
        stepCompleted: 3,
        segregationProtocol: mixedPct === 0 ? 'PHYSICAL_YARD_SEGREGATION' : 'UNSEGREGATED',
        declarationInExcessUsed: true,
        contributingPlotIds: ['PLOT_01', 'PLOT_02'],
        inputRoundwoodM3: inputM3,
        yieldFactor: liveResult.yieldRatio,
        outputProcessedM3: outputM3,
        netWeightKg: liveResult.estimatedNetWeightKg,
        volumetricCheckPassed: liveResult.yieldStatus === 'NORMAL',
        transitCorridorProofs: {
          corridor: isCar ? 'CAR_TO_DOUALA' : null,
          cemacTransitPostLogged: cemacLogged,
          sealIntegrityVerified: sealVerified,
          sealNumber
        },
        batchEligibilityStatus: liveResult.eligible ? 'EU_ELIGIBLE' : 'DISQUALIFIED',
        simScore: liveResult.eligible ? 100 : 0
      }
    }));
    unlockModuleDrill(5, false);
    navigate('module_6');
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <div>
          <h1 className="text-lg font-bold text-slate-900">
            {tri(
              'Module 5 — Simulateur « Scierie & Transit » sous pression',
              'Module 5 — Time-Pressured "Mill & Transit" Simulation Engine',
              'Módulo 5 — Simulador bajo presión «Aserradero y Tránsito»'
            )}
          </h1>
          <p className="mt-1 text-xs text-slate-600">
            {tri(
              'Zéro bilan massique, réconciliation des rendements (grumes → sciages) et corridor RCA → Cameroun → Douala.',
              'Zero mass balance, roundwood-to-sawnwood conversion coherence, and CAR → Cameroon → Douala corridor controls.',
              'Cero balance de masas, coherencia de rendimientos (trozas → madera aserrada) y corredor RCA → Camerún → Duala.'
            )}
          </p>
        </div>
        <button
          type="button"
          onClick={() =>
            generateBilingualPdf(
              `1-Page Mill Segregation Gate Checklist — ${state.shipmentProfile.batchId}`,
              [
                {
                  heading: 'Sawmill & Transit Physical Segregation Gate (EUDR Art. 9 & CEMAC)',
                  lines: [
                    '1. Zero Mass Balance / Percentage Mixing: 100% of EU-bound logs must have validated plot GeoJSON.',
                    '2. Separate EU Yard (Parc A) physically from Domestic/Unmapped Yard (Quarantine Parc B).',
                    '3. Check volumetric yield ratio against species norm (e.g., ~42% sawnwood, ~50% veneer, ~32% moulding).',
                    '4. For CAR -> Douala transit: attach CAR waybill, CEMAC border post stamps (Order 00135), and continuous container seal log.'
                  ]
                }
              ],
              `${state.shipmentProfile.batchId}_M5_Mill_Segregation_Checklist.pdf`
            )
          }
          className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-700 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-900 hover:bg-emerald-100"
        >
          <FileDown className="h-3.5 w-3.5" />
          <span>{tri('Checklist Scierie (PDF)', '1-Page Checklist (PDF)', 'Lista Aserradero (PDF)')}</span>
        </button>
      </div>

      <FadedStepBar
        activeStep={step}
        maxUnlockedStep={state.module5.completed ? 3 : simDecisionMade && simResult.eligible ? 3 : 2}
        onSelectStep={setStep}
      />

      {step === 1 && (
        <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <ModuleVisualDiagram id="m5_yard_and_douala" lang={lang} />
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-lg border border-emerald-300 bg-emerald-50 p-4 text-xs">
              <div className="font-bold text-emerald-950">
                {tri('Parc A — Bois Vérifié RDUE (100 % GeoJSON)', 'Yard A — EUDR-Verified Logs (100% GeoJSON)', 'Patio A — Madera Verificada EUDR (100 % GeoJSON)')}
              </div>
              <p className="mt-1 text-emerald-900">
                {tri(
                  '100 m³ de grumes de Sapelli → 42 m³ de sciages (rendement 42 %, ~27 300 kg net). Ligne de sciage nettoyée avant passage.',
                  '100 m³ verified Sapelli logs → 42 m³ sawnwood (42% yield, ~27,300 kg netWeight). Saw line cleared before batch.',
                  '100 m³ de trozas de Sapelli → 42 m³ de madera aserrada (42 % rendimiento, ~27.300 kg netWeight). Línea limpia antes del corte.'
                )}
              </p>
            </div>
            <div className="rounded-lg border border-slate-300 bg-slate-100 p-4 text-xs">
              <div className="font-bold text-slate-900">
                {tri('Parc B — Bois Marché Local / Sans GPS', 'Yard B — Domestic / Un-geolocated Logs', 'Patio B — Madera Local / Sin GPS')}
              </div>
              <p className="mt-1 text-slate-700">
                {tri(
                  'Séparé physiquement du Parc A. Même un certificat FSC Mix Credit ne permet JAMAIS de mélanger du bois du Parc B dans un lot UE.',
                  'Physically separated from Yard A. Even an FSC Mix Credit certificate NEVER allows blending Yard B logs into an EU lot.',
                  'Separado físicamente del Patio A. Incluso un certificado FSC Mix Credit NUNCA permite mezclar madera del Patio B en un lote UE.'
                )}
              </p>
            </div>
          </div>
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => setStep(2)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-4 py-2 text-xs font-bold text-white"
            >
              <span>{tri('Lancer la simulation sous pression', 'Launch Time-Pressured Sim', 'Iniciar simulación bajo presión')}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          {/* 3 Live Meters */}
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs">
              <div className="flex items-center gap-1.5 text-slate-500">
                <Clock className="h-3.5 w-3.5" />
                <span>{tri('Horloge Navire', 'Shipment Clock', 'Reloj del Buque')}</span>
              </div>
              <div className="mt-1 text-base font-extrabold text-amber-700">72h {tri('avant clôture', 'to vessel cutoff', 'antes del cierre')}</div>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs">
              <div className="flex items-center gap-1.5 text-slate-500">
                <Factory className="h-3.5 w-3.5" />
                <span>{tri('Rendement Scierie', 'Conversion-Ratio Meter', 'Rendimiento Aserradero')}</span>
              </div>
              <div className="mt-1 text-base font-extrabold text-emerald-700">42.0% (OK)</div>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs">
              <div className="flex items-center gap-1.5 text-slate-500">
                <Truck className="h-3.5 w-3.5" />
                <span>{tri('Marge Éligible UE', 'EU-Eligible Margin', 'Margen Apto UE')}</span>
              </div>
              <div
                className={`mt-1 text-base font-extrabold ${
                  simDecisionMade && !simResult.eligible ? 'text-red-700' : 'text-emerald-700'
                }`}
              >
                {simDecisionMade && !simResult.eligible ? tri('0% (DISQUALIFIÉ)', '0% (DISQUALIFIED)', '0% (DESCALIFICADO)') : '100%'}
              </div>
            </div>
          </div>

          <ConsequenceBanner
            variant="warning"
            title={tri(
              'Urgence Quai : Le Camion #3 arrive avec 80 % de grumes GPS et 20 % sans GPS',
              'Yard Crisis: Truck #3 arrives with 80% GPS-verified logs and 20% un-geolocated logs',
              'Urgencia en Patio: El Camión #3 llega con 80 % de trozas GPS y 20 % sin GPS'
            )}
            body={tri(
              'L’acheteur UE presse pour charger le conteneur sous 72h. Que décidez-vous ?',
              'Your EU buyer pressures you to load the container within 72h. What do you do?',
              'Su comprador UE presiona para cargar el contenedor en 72h. ¿Qué decide?'
            )}
            citation="FAQ 1.5 & Text Box 8"
          />

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                setTruck3Quarantined(false);
                setSimDecisionMade(true);
              }}
              className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold hover:bg-red-50"
            >
              {tri('Mélanger le Camion #3 (seulement 20 % sans GPS)', 'Mix Truck #3 (only 20% unverified)', 'Mezclar el Camión #3 (solo 20 % sin GPS)')}
            </button>
            <button
              type="button"
              onClick={() => {
                setTruck3Quarantined(true);
                setSimDecisionMade(true);
              }}
              className="rounded-lg border border-emerald-600 bg-emerald-50 px-3 py-2 text-xs font-bold text-emerald-950 hover:bg-emerald-100"
            >
              {tri('Mettre en quarantaine les 20 % (Parc B)', 'Quarantine the 20% (Yard B)', 'Poner en cuarentena el 20 % (Patio B)')}
            </button>
          </div>

          {isCar && (
            <div className="rounded-lg border border-amber-300 bg-amber-50 p-3.5 text-xs">
              <div className="font-bold text-amber-950">
                {tri(
                  'Corridor RCA → Cameroun → Douala (Art. 13(1) & Arrêté 00135)',
                  'CAR → Cameroon → Douala Transit (Art. 13(1) & Order 00135)',
                  'Corredor RCA → Camerún → Duala (Art. 13(1) y Orden 00135)'
                )}
              </div>
              <div className="mt-2 flex flex-wrap gap-4">
                <label className="flex items-center gap-1.5">
                  <input
                    type="checkbox"
                    checked={cemacLogged}
                    onChange={(e) => setCemacLogged(e.target.checked)}
                  />
                  <span>{tri('5 postes transit CEMAC enregistrés', '5 CEMAC transit posts logged', '5 puestos de tránsito CEMAC registrados')}</span>
                </label>
                <label className="flex items-center gap-1.5">
                  <input
                    type="checkbox"
                    checked={sealVerified}
                    onChange={(e) => setSealVerified(e.target.checked)}
                  />
                  <span>{tri('Scellés conteneur intacts vérifiés', 'Container seal integrity verified', 'Precintos del contenedor verificados intactos')}</span>
                </label>
              </div>
            </div>
          )}

          {simDecisionMade && (
            <ConsequenceBanner
              variant={simResult.eligible ? 'success' : 'danger'}
              title={
                simResult.eligible
                  ? tri('Lot 100 % éligible UE !', 'Batch 100% EU-Eligible!', '¡Lote 100 % apto para la UE!')
                  : tri('Lot rejeté à la douane UE !', 'Batch Rejected at EU Customs!', '¡Lote rechazado en aduana UE!')
              }
              body={
                simResult.eligible
                  ? tri(
                      'La quarantaine du Camion #3 et les preuves de transit protègent l’ensemble du conteneur.',
                      'Quarantining Truck #3 and logging transit seals preserves full batch compliance.',
                      'Aislar el Camión #3 y registrar los precintos de tránsito preserva el cumplimiento de todo el envío.'
                    )
                  : tri(
                      simResult.failureReasonsFr.join(' '),
                      simResult.failureReasonsEn.join(' '),
                      simResult.failureReasonsEs.join(' ')
                    )
              }
            />
          )}

          {simDecisionMade && simResult.eligible && (
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setStep(3)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-4 py-2 text-xs font-bold text-white"
              >
                <span>{tri('Étape 3 : Configurateur de votre scierie', 'Step 3: Live Mill Configurator', 'Paso 3: Configurador en vivo del aserradero')}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      )}

      {step === 3 && (
        <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label className="block text-xs font-bold text-slate-700">
                {tri('Volume grumes vérifiées (m³)', 'Verified Input Logs (m³)', 'Volumen trozas verificadas (m³)')}
              </label>
              <input
                type="number"
                min={1}
                value={inputM3}
                onChange={(e) => setInputM3(Number(e.target.value) || 0)}
                className="mt-1 w-full rounded-lg border border-slate-300 p-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700">
                {tri('Volume sciages exportés (m³)', 'Exported Sawnwood (m³)', 'Madera aserrada exportada (m³)')}
              </label>
              <input
                type="number"
                min={0}
                value={outputM3}
                onChange={(e) => setOutputM3(Number(e.target.value) || 0)}
                className="mt-1 w-full rounded-lg border border-slate-300 p-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700">
                {tri('% Bois sans GPS mélangé', '% Unverified Wood Mixed', '% Madera sin GPS mezclada')}
              </label>
              <input
                type="number"
                min={0}
                max={100}
                value={mixedPct}
                onChange={(e) => setMixedPct(Number(e.target.value) || 0)}
                className="mt-1 w-full rounded-lg border border-slate-300 p-2 text-sm"
              />
            </div>
          </div>

          {isCar && (
            <div>
              <label className="block text-xs font-bold text-slate-700">
                {tri('N° de scellé corridor Douala', 'Douala Corridor Seal Number', 'N.º de precinto corredor Duala')}
              </label>
              <input
                type="text"
                value={sealNumber}
                onChange={(e) => setSealNumber(e.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-300 p-2 text-sm sm:w-64"
              />
            </div>
          )}

          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-lg bg-slate-50 p-3 text-xs">
              <div className="text-slate-500">{tri('Rendement calculé', 'Calculated Yield', 'Rendimiento calculado')}</div>
              <div className="mt-1 font-bold">{(liveResult.yieldRatio * 100).toFixed(1)}%</div>
            </div>
            <div className="rounded-lg bg-slate-50 p-3 text-xs">
              <div className="text-slate-500">
                TRACES-NT netWeight <LegalTooltip citation="API Ref v1.2 (volume deprecated)" />
              </div>
              <div className="mt-1 font-bold">{liveResult.estimatedNetWeightKg.toLocaleString()} kg</div>
            </div>
            <div className="rounded-lg bg-slate-50 p-3 text-xs">
              <div className="text-slate-500">{tri('Origine évaluée', 'Benchmarked Origin', 'Origen evaluado')}</div>
              <div className="mt-1 font-bold">{liveResult.effectiveOriginCountry ?? 'CM'}</div>
            </div>
          </div>

          {!liveResult.eligible && (
            <ConsequenceBanner
              variant="danger"
              title={tri('Alerte Chaîne de Contrôle', 'Chain-of-Custody Alert', 'Alerta de Cadena de Custodia')}
              body={tri(liveResult.failureReasonsFr.join(' '), liveResult.failureReasonsEn.join(' '), liveResult.failureReasonsEs.join(' '))}
            />
          )}

          <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
            <button
              type="button"
              onClick={exportProofSheet}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50"
            >
              <FileDown className="h-4 w-4" />
              <span>{tri('Exporter Fiche Preuve FR/EN (PDF)', 'Export FR/EN Proof Sheet (PDF)', 'Exportar Hoja de Pruebas (PDF)')}</span>
            </button>
            <button
              type="button"
              onClick={saveAndContinue}
              className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-4 py-2 text-xs font-bold text-white"
            >
              <span>{tri('Enregistrer & Continuer vers Module 6', 'Save & Continue to Module 6', 'Guardar y Continuar al Módulo 6')}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

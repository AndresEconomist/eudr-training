import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Lock } from 'lucide-react';
import { useAppState } from '../../state/AppStateContext';
import { useI18n } from '../../i18n/i18n';
import { eudrRules } from '../../rules/rulesLoader';
import { ConsequenceBanner, FadedStepBar, LegalTooltip } from '../../components/common/CommonUi';
import { ModuleVisualDiagram } from '../../components/visuals/ModuleDiagrams';

export const Module9View: React.FC = () => {
  const { state, setState, navigate, unlockModuleDrill } = useAppState();
  const { tri, lang } = useI18n();
  const [step, setStep] = useState<1 | 2 | 3>(1);

  // Step 2: 3 Diagnostic DDS Decisions
  const [step2Choices, setStep2Choices] = useState<Record<string, 'a' | 'b'>>({});
  const [fastTrackMode, setFastTrackMode] = useState<boolean>(
    !state.module3.obligations.requiresTracesAccount
  );
  const [handoffChecks, setHandoffChecks] = useState<string[]>([]);
  // Step 3: Live Sandbox
  const [strategy, setStrategy] = useState<'SINGLE' | 'MULTI_BATCH_ANNUAL' | 'GROUPED_HEAD'>(
    state.module9.filingStrategy ?? 'MULTI_BATCH_ANNUAL'
  );
  const [hoursElapsed, setHoursElapsed] = useState<number>(18);
  const [customsLocked, setCustomsLocked] = useState<boolean>(false);
  const [amendOutcome, setAmendOutcome] = useState<string | null>(null);

  const tr = eudrRules.tracesNtRules;

  const diagnosticItems = [
    {
      id: 'group_head_totals',
      promptFr: 'Votre déclaration mère (Group Head) relie 3 DDR membres totalisant 60 000 kg. Que fait TRACES-NT ?',
      promptEn: 'Your Group Head links 3 member DDSs totaling 60,000 kg. What does TRACES-NT do?',
      promptEs: 'Su declaración principal (Group Head) vincula 3 DDS miembro que suman 60.000 kg. ¿Qué hace TRACES-NT?',
      optAFr: 'Il additionne automatiquement 60 000 kg sur le déclaration mère (Group Head)',
      optAEn: 'It auto-sums 60,000 kg onto the Group Head',
      optAEs: 'Suma automáticamente 60.000 kg en el declaración principal (Group Head)',
      optBFr: 'Vous devez saisir manuellement 60 000 kg sur le déclaration mère (Group Head)',
      optBEn: 'You must type 60,000 kg manually on the Group Head',
      optBEs: 'Debe escribir 60.000 kg manualmente en el declaración principal (Group Head)',
      correct: 'b' as const,
      wrongFeedbackFr: 'Faux : TRACES-NT n’additionne jamais automatiquement les masses nettes des membres d’un déclaration mère (Group Head).',
      wrongFeedbackEn: 'Incorrect: TRACES-NT never auto-sums member netWeights onto a Group Head.',
      wrongFeedbackEs: 'Incorrecto: TRACES-NT nunca suma automáticamente los pesos de los miembros.'
    },
    {
      id: 'amend_grouped_80h',
      promptFr: 'Une DDR membre (statut GROUPED) a une faute de frappe 80h après soumission. Que faites-vous ?',
      promptEn: 'A member DDS (status GROUPED) has a weight typo 80h after filing. What happens?',
      promptEs: 'Una DDS miembro (estado GROUPED) tiene un error 80h tras enviarse. ¿Qué ocurre?',
      optAFr: 'Modifier la DDR membre en place en gardant le N° de Référence',
      optAEn: 'Amend the member DDS in place keeping the Reference Number',
      optAEs: 'Enmendar la DDD (DDS) miembro conservando el N.º de Referencia',
      optBFr: 'Impossible : verrou GROUPED + fenêtre de 72 h expirée',
      optBEn: 'Blocked: GROUPED immutability + 72h window expired',
      optBEs: 'Bloqueado: inmutabilidad GROUPED + ventana de 72 h vencida',
      correct: 'b' as const,
      wrongFeedbackFr: 'Bloqué par EUDR-GROUPING-NOT-ALLOWED-ON-AMEND et dépassement du plafond de 72 h.',
      wrongFeedbackEn: 'Blocked by EUDR-GROUPING-NOT-ALLOWED-ON-AMEND and the 72h edit cap.',
      wrongFeedbackEs: 'Bloqueado por EUDR-GROUPING-NOT-ALLOWED-ON-AMEND y el límite de 72 h.'
    },
    {
      id: 'vietnam_downstream',
      promptFr: 'Un importateur UE achète des meubles du Vietnam (hors UE). Est-il « opérateur en aval » ?',
      promptEn: 'An EU importer buys furniture from Vietnam (non-EU). Is it a "downstream operator"?',
      promptEs: 'Un importador UE compra muebles de Vietnam (fuera de UE). ¿Es «operador aguas abajo»?',
      optAFr: 'Non : Opérateur Amont (aucune DDR UE préalable n’existe)',
      optAEn: 'No: Upstream Operator (no prior EU DDS exists)',
      optAEs: 'No: Operador Aguas Arriba (no existe DDS previa en la UE)',
      optBFr: 'Oui : simple opérateur en aval dispensé de GeoJSON',
      optBEn: 'Yes: downstream operator exempt from plot GeoJSON',
      optBEs: 'Sí: operador aguas abajo exento de GeoJSON por parcela',
      correct: 'a' as const,
      wrongFeedbackFr: 'Faux : l’importateur qui met le produit sur le marché UE pour la première fois est Opérateur Amont.',
      wrongFeedbackEn: 'Incorrect: first placement on the EU market always makes the importer an Upstream Operator.',
      wrongFeedbackEs: 'Incorrecto: la primera introducción en la UE siempre lo convierte en Operador Aguas Arriba.'
    }
  ];

  const allStep2Solved = diagnosticItems.every((d) => step2Choices[d.id] === d.correct);

  const testAmendDecision = () => {
    if (strategy === 'GROUPED_HEAD') {
      setAmendOutcome(
        tri(
          `BLOQUÉ (${tr.groupingAmendErrorCode}) : Les déclarations membres sont au statut GROUPED et ne peuvent être modifiées individuellement.`,
          `BLOCKED (${tr.groupingAmendErrorCode}): Member statements are locked in GROUPED status and cannot be amended individually.`,
          `BLOQUEADO (${tr.groupingAmendErrorCode}): Las declaraciones miembro están en estado GROUPED y no pueden enmendarse por separado.`
        )
      );
    } else if (customsLocked) {
      setAmendOutcome(
        tri(
          'BLOQUÉ (Verrou douanier) : La DDR a déjà été utilisée dans une déclaration en douane.',
          'BLOCKED (Customs Lock): Reference Number already used in an EU customs declaration.',
          'BLOQUEADO (Bloqueo aduanero): El N.º de Referencia ya se usó en una declaración aduanera UE.'
        )
      );
    } else if (hoursElapsed > tr.editOrWithdrawWindowHours) {
      setAmendOutcome(
        tri(
          `BLOQUÉ (> ${tr.editOrWithdrawWindowHours}h) : La fenêtre d'amendement de ${tr.editOrWithdrawWindowHours}h est expirée. Une nouvelle DDR est requise.`,
          `BLOCKED (> ${tr.editOrWithdrawWindowHours}h): The ${tr.editOrWithdrawWindowHours}h amendment window expired. Submit a new DDS.`,
          `BLOQUEADO (> ${tr.editOrWithdrawWindowHours}h): Expiró la ventana de ${tr.editOrWithdrawWindowHours}h. Debe presentar una nueva DDS.`
        )
      );
    } else {
      setAmendOutcome(
        tri(
          `AUTORISÉ (${hoursElapsed}h <= ${tr.editOrWithdrawWindowHours}h, hors douane) : Modification acceptée en conservant le même N° de référence.`,
          `ALLOWED (${hoursElapsed}h <= ${tr.editOrWithdrawWindowHours}h, pre-customs): Amendment succeeds keeping the same Reference Number.`,
          `PERMITIDO (${hoursElapsed}h <= ${tr.editOrWithdrawWindowHours}h, preaduana): Enmienda aceptada conservando el mismo N.º de Referencia.`
        )
      );
    }
  };

  const saveAndContinue = () => {
    setState((prev) => ({
      ...prev,
      module9: {
        completed: true,
        stepCompleted: 3,
        filingStrategy: strategy,
        activityType: 'IMPORT',
        lifecycleStatus: strategy === 'GROUPED_HEAD' ? 'GROUPED' : 'AVAILABLE',
        customsLocked,
        hoursSinceAvailable: hoursElapsed,
        fixItErrorsResolved: diagnosticItems.filter((d) => step2Choices[d.id] === d.correct).length
      }
    }));
    unlockModuleDrill(9, false);
    navigate('module_10');
  };

  return (
    <div className="space-y-5">
      {!state.module3.obligations.requiresTracesAccount && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-emerald-300 bg-emerald-50 px-4 py-3 text-xs text-emerald-950">
          <div>
            <strong>{tri('Mode Exportateur FOB / CIF :', 'FOB / CIF Exporter Mode:', 'Modo Exportador FOB / CIF:')}</strong>{' '}
            {tri(
              'Vous ne déposez pas de DDR dans TRACES-NT. Utilisez le parcours rapide de 3 min ou explorez le simulateur complet.',
              'You do not file a DDS in TRACES-NT. Use the 3-min Buyer Handoff Fast-Track or explore the full EU Importer simulator.',
              'Tú no presenta la DDD (DDS). Use la vía rápida de 3 min o explore el simulador completo de Importador UE.'
            )}
          </div>
          <div className="flex gap-1.5">
            <button
              type="button"
              onClick={() => setFastTrackMode(true)}
              className={`rounded-lg px-2.5 py-1 font-bold ${
                fastTrackMode ? 'bg-[#0C291E] text-white' : 'border border-emerald-400 bg-white text-emerald-900'
              }`}
            >
              {tri('Parcours rapide FOB/CIF (3 min)', 'FOB/CIF Fast-Track (3-Min)', 'Vía rápida FOB/CIF (3 min)')}
            </button>
            <button
              type="button"
              onClick={() => setFastTrackMode(false)}
              className={`rounded-lg px-2.5 py-1 font-bold ${
                !fastTrackMode ? 'bg-[#0C291E] text-white' : 'border border-emerald-400 bg-white text-emerald-900'
              }`}
            >
              {tri('Simulateur complet Importateur UE', 'Full EU Importer Simulator', 'Simulador completo Importador UE')}
            </button>
          </div>
        </div>
      )}

      {fastTrackMode && !state.module3.obligations.requiresTracesAccount ? (
        <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <ConsequenceBanner
            variant="success"
            title={tri(
              'Vérification rapide FOB/CIF : 3 actions pour votre acheteur UE',
              'FOB/CIF Buyer Handoff Check: 3 Actions for Your Mill',
              'Control rápido FOB/CIF: 3 acciones para tu comprador UE'
            )}
            body={tri(
              'Cochez les 3 vérifications de remise à l’importateur européen (aucun dépôt TRACES-NT requis de votre part).',
              'Confirm these 3 handoff checks for your EU buyer (zero TRACES-NT filing required from your mill).',
              'Confirme estos 3 puntos de entrega a tu comprador UE (sin trámite en TRACES-NT).'
            )}
          />
          {[
            {
              id: 'handoff_pack',
              fr: 'Envoyer le dossier acheteur < 8 Mo 5–7 jours avant chargement pour que l’acheteur génère le N° de Référence avant la douane.',
              en: 'Send the < 8 MB Data Pack 5–7 days before loading so your EU buyer generates the Reference Number pre-customs.',
              es: 'Enviar el paquete de datos < 8 MB 5–7 días antes de cargar para que el comprador genere el N.º de Referencia.'
            },
            {
              id: 'handoff_weight',
              fr: 'Confirmer le netWeight exact (hors palettes) avant le dépôt en douane afin d’éviter un verrou douanier (Customs Lock).',
              en: 'Confirm exact netWeight (excluding pallets) before customs entry so your buyer is not hit by a Customs Lock.',
              es: 'Confirmar el netWeight exacto (sin palés) antes de aduana para evitar un bloqueo aduanero.'
            },
            {
              id: 'handoff_ref',
              fr: 'Archiver le N° de Référence DDR reçu de l’acheteur pendant 5 ans et garder geoLocationConfidential = TRUE.',
              en: 'Archive the buyer’s DDS Reference Number for 5 years and require geoLocationConfidential = TRUE.',
              es: 'Archivar 5 años el N.º de Referencia DDS recibido del comprador y exigir geoLocationConfidential = TRUE.'
            }
          ].map((chk) => {
            const checked = handoffChecks.includes(chk.id);
            return (
              <label
                key={chk.id}
                className={`flex cursor-pointer items-start gap-2.5 rounded-lg border p-3 text-xs ${
                  checked ? 'border-emerald-400 bg-emerald-50 font-semibold' : 'border-slate-200 bg-slate-50'
                }`}
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() =>
                    setHandoffChecks((p) => (p.includes(chk.id) ? p.filter((x) => x !== chk.id) : [...p, chk.id]))
                  }
                  className="mt-0.5"
                />
                <span>{tri(chk.fr, chk.en, chk.es)}</span>
              </label>
            );
          })}
          {handoffChecks.length === 3 && (
            <div className="flex justify-end">
              <button
                type="button"
                onClick={saveAndContinue}
                className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-4 py-2 text-xs font-bold text-white"
              >
                <CheckCircle2 className="h-4 w-4" />
                <span>{tri('Valider le parcours rapide & passer au Module 10', 'Complete Fast-Track & Continue to Module 10', 'Completar vía rápida e ir al Módulo 10')}</span>
              </button>
            </div>
          )}
        </div>
      ) : (
      <>

      <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <h1 className="text-lg font-bold text-slate-900">
          {tri(
            'Module 9 — Bac à sable Décision DDR & Groupage',
            'Module 9 — DDS Decision & Grouping Sandbox',
            'Módulo 9 — Entorno de Decisión DDS y Agrupación'
          )}
        </h1>
        <p className="mt-1 text-xs text-slate-600">
          {tri(
            `Promesse légale Art. 4(3), DDR multi-lots (${tr.multiBatchMaxDurationMonths} mois max), Group Head (>25 Mo, jusqu'à ${tr.maxGroupedDeclarationsUi} membres UI / ${tr.maxGroupedDeclarationsApiV3} API V3) et fenêtre de ${tr.editOrWithdrawWindowHours}h.`,
            `Binding Art. 4(3) promise, multi-batch DDS (up to ${tr.multiBatchMaxDurationMonths} months), Group Head (>25 MB, up to ${tr.maxGroupedDeclarationsUi} UI / ${tr.maxGroupedDeclarationsApiV3} API V3), and ${tr.editOrWithdrawWindowHours}h edit window.`,
            `Promesa legal Art. 4(3), DDD multilote (hasta ${tr.multiBatchMaxDurationMonths} meses), declaración principal (Group Head) (>25 MB, hasta ${tr.maxGroupedDeclarationsUi} UI / ${tr.maxGroupedDeclarationsApiV3} API V3) y ventana de ${tr.editOrWithdrawWindowHours}h.`
          )}
        </p>
      </div>

      <FadedStepBar
        activeStep={step}
        maxUnlockedStep={state.module9.completed ? 3 : allStep2Solved ? 3 : 2}
        onSelectStep={setStep}
      />

      {step === 1 && (
        <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <ModuleVisualDiagram id="m9_dds_tree" lang={lang} />
          <ConsequenceBanner
            variant="info"
            title={tri(
              'Exemple résolu : Importateur français (3 conteneurs/mois de Sapelli RCA via Douala)',
              'Solved Example: French Importer (3 monthly containers of CAR Sapelli via Douala)',
              'Ejemplo resuelto: Importador francés (3 contenedores/mes de Sapelli RCA vía Duala)'
            )}
            body={tri(
              'L’importateur français dépose une DDR multi-lots (12 mois, 68 000 kg netWeight, Entandrophragma cylindricum, geoLocationConfidential = true). La scierie RCA ne dépose rien dans TRACES-NT. Le N° de référence va en douane ; le N° de vérification reste contrôlé.',
              'The French importer files a 1-year multi-batch DDS (68,000 kg netWeight, Entandrophragma cylindricum, geoLocationConfidential = true). The CAR mill does not log into TRACES-NT. Reference Number goes to customs; Verification Number stays controlled.',
              'El importador francés presenta una DDD (DDS) multilote anual (68.000 kg netWeight, Entandrophragma cylindricum, geoLocationConfidential = true). El aserradero de RCA no entra en TRACES-NT.'
            )}
            citation="Art. 4(3), FAQ 3.6 & 5.19"
          />
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => setStep(2)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-4 py-2 text-xs font-bold text-white"
            >
              <span>{tri('Étape 2 : Réparer le dossier DDR cassé', 'Step 2: Fix Broken DDS Dossier', 'Paso 2: Reparar expediente DDD roto')}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="space-y-3">
            {diagnosticItems.map((b) => {
              const pick = step2Choices[b.id];
              const isOk = pick === b.correct;
              const isWrong = pick !== undefined && !isOk;
              return (
                <div
                  key={b.id}
                  className={`rounded-lg border p-3 text-xs ${
                    isOk ? 'border-emerald-300 bg-emerald-50' : isWrong ? 'border-red-300 bg-red-50' : 'border-slate-200 bg-slate-50'
                  }`}
                >
                  <div className="font-semibold text-slate-900">{tri(b.promptFr, b.promptEn, b.promptEs)}</div>
                  <div className="mt-2 grid gap-2 sm:grid-cols-2">
                    {(['a', 'b'] as const).map((opt) => {
                      const label = opt === 'a' ? tri(b.optAFr, b.optAEn, b.optAEs) : tri(b.optBFr, b.optBEn, b.optBEs);
                      const chosen = pick === opt;
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setStep2Choices((p) => ({ ...p, [b.id]: opt }))}
                          className={`rounded-md border p-2 text-left font-semibold transition ${
                            chosen
                              ? opt === b.correct
                                ? 'border-emerald-600 bg-emerald-700 text-white'
                                : 'border-red-600 bg-red-700 text-white'
                              : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-100'
                          }`}
                        >
                          {label}
                        </button>
                      );
                    })}
                  </div>
                  {isWrong && (
                    <div className="mt-2 text-[11px] font-medium text-red-900">
                      {tri(b.wrongFeedbackFr, b.wrongFeedbackEn, b.wrongFeedbackEs)}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
          {allStep2Solved && (
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setStep(3)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-4 py-2 text-xs font-bold text-white"
              >
                <span>{tri('Étape 3 : Bac à sable cycle de vie DDR', 'Step 3: Live DDS Lifecycle Sandbox', 'Paso 3: Simulador ciclo de vida DDD')}</span>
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
                {tri('Stratégie de dépôt', 'Filing Strategy', 'Estrategia de presentación')} <LegalTooltip citation="FAQ 5.19 & UserGuide Sec. 7" />
              </label>
              <select
                value={strategy}
                onChange={(e) => setStrategy(e.target.value as typeof strategy)}
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white p-2 text-xs"
              >
                <option value="SINGLE">{tri('DDR par expédition', 'Single Shipment DDS', 'DDD por envío')}</option>
                <option value="MULTI_BATCH_ANNUAL">{tri('DDR Multi-lots (max 12 mois)', 'Multi-Batch Annual DDS (max 12 mo)', 'DDD multilote anual (máx. 12 meses)')}</option>
                <option value="GROUPED_HEAD">{tri('Group Head (>25 Mo — verrouille membres)', 'Group Head (>25 MB — locks members)', 'Group Head (>25 MB — bloquea miembros)')}</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700">
                {tri('Heures depuis statut AVAILABLE', 'Hours Since AVAILABLE', 'Horas desde estado AVAILABLE')}
              </label>
              <input
                type="number"
                min={0}
                max={120}
                value={hoursElapsed}
                onChange={(e) => setHoursElapsed(Number(e.target.value) || 0)}
                className="mt-1 w-full rounded-lg border border-slate-300 p-2 text-xs"
              />
            </div>
            <div className="flex items-end">
              <label className="flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 p-2 text-xs font-semibold">
                <input
                  type="checkbox"
                  checked={customsLocked}
                  onChange={(e) => setCustomsLocked(e.target.checked)}
                />
                <Lock className="h-3.5 w-3.5 text-amber-700" />
                <span>{tri('Déjà utilisé en douane', 'Already lodged in customs', 'Ya usado en aduana')}</span>
              </label>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={testAmendDecision}
              className="rounded-lg bg-amber-500 px-3.5 py-2 text-xs font-bold text-slate-950 hover:bg-amber-400"
            >
              {tri('Tester l’amendement / retrait (72h)', 'Test 72h Amend / Withdraw Gate', 'Probar enmienda / retiro (72h)')}
            </button>
          </div>

          {amendOutcome && (
            <ConsequenceBanner
              variant={
                amendOutcome.startsWith('ALLOWED') ||
                amendOutcome.startsWith('AUTORISÉ') ||
                amendOutcome.startsWith('PERMITIDO')
                  ? 'success'
                  : 'danger'
              }
              title={tri('Résultat du moteur de cycle de vie DDR', 'DDS Lifecycle Engine Result', 'Resultado del motor de ciclo de vida DDD')}
              body={amendOutcome}
              citation="API Ref v1.2 §4.1.3"
            />
          )}

          <div className="flex justify-end pt-2">
            <button
              type="button"
              onClick={saveAndContinue}
              className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-4 py-2 text-xs font-bold text-white"
            >
              <CheckCircle2 className="h-4 w-4" />
              <span>{tri('Synchroniser avec Simulateur TRACES-NT (Module 10)', 'Sync to TRACES-NT Simulator (Module 10)', 'Sincronizar con Simulador TRACES-NT (Módulo 10)')}</span>
            </button>
          </div>
        </div>
      )}
      </>
      )}
    </div>
  );
};

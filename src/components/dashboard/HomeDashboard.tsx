import React, { useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  FileCheck2,
  FlaskConical,
  Globe,
  Play,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  Trees,
  Truck,
  WifiOff,
  Zap
} from 'lucide-react';
import { useAppState } from '../../state/AppStateContext';
import { useI18n } from '../../i18n/i18n';
import { eudrRules, getCountryRule } from '../../rules/rulesLoader';
import { formatBlockerLabel } from '../../rules/blockerLabels';
import { MODULE_EDITORIAL_META } from '../../rules/moduleMeta';
import { getNextPrioritizedDrill } from '../../rules/validators/drillScheduler';
import { computeCapstoneReadiness } from '../../rules/validators/readinessEngine';
import { ModuleVisualDiagram } from '../visuals/ModuleDiagrams';
import type { ActiveView } from '../../state/appStateTypes';

export const HomeDashboard: React.FC = () => {
  const { state, navigate, resetAll } = useAppState();
  const { lang, t, tri, moduleTitle } = useI18n();
  const nextDrill = getNextPrioritizedDrill(state.tool7.drillQueue);
  const country = getCountryRule(state.shipmentProfile.countryIso2);
  const readiness = computeCapstoneReadiness(state);

  const moduleIds = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
  const completedIds = moduleIds.filter((id) => {
    const slice = state[`module${id}` as keyof typeof state] as { completed?: boolean } | undefined;
    return Boolean(slice?.completed);
  });
  const nextUnfinishedId = moduleIds.find((id) => !completedIds.includes(id)) ?? 12;

  const blocks = [
    {
      num: '01',
      title: t('block1'),
      durationMin: 15,
      objectiveFr:
        'Comprendre si vos bois sont concernés, éviter les pièges de l’ancien règlement et savoir qui dépose la déclaration.',
      objectiveEn:
        'Check if your timber is in scope, retire outdated EUTR habits, and clarify who files the EU statement.',
      objectiveEs:
        'Verifica si tu madera está cubierta, evita errores del antiguo EUTR y aclara quién presenta la declaración UE.',
      ids: [1, 2, 3]
    },
    {
      num: '02',
      title: t('block2'),
      durationMin: 12,
      objectiveFr:
        'Préparer des cartes GPS parcellaires valides hors ligne et empêcher tout mélange en scierie ou en transit.',
      objectiveEn:
        'Validate plot-level GPS boundaries offline and prevent mixing in the sawmill yard or transit corridor.',
      objectiveEs:
        'Valida mapas GPS por parcela sin conexión y evita cualquier mezcla en el aserradero o en tránsito.',
      ids: [4, 5]
    },
    {
      num: '03',
      title: t('block3'),
      durationMin: 18,
      objectiveFr:
        'Rassembler vos 8 preuves légales et permis CITES, répondre aux alertes douanières et exporter le dossier acheteur .ZIP.',
      objectiveEn:
        'Gather all 8 legal proofs and CITES permits, answer border holds, and bundle the 5-folder buyer .ZIP pack.',
      objectiveEs:
        'Reúne las 8 pruebas legales y permisos CITES, responde a retenciones aduaneras y exporta el paquete .ZIP.',
      ids: [6, 7, 8]
    },
    {
      num: '04',
      title: t('block4'),
      durationMin: 20,
      objectiveFr:
        'Comprendre le portail TRACES-NT, protéger votre trésorerie par contrat, accéder aux financements SCBFE et valider votre score.',
      objectiveEn:
        'Understand TRACES-NT, protect mill cash flow in buyer contracts, match SCBFE financing, and verify readiness.',
      objectiveEs:
        'Domina TRACES-NT, protege tu liquidez mediante contratos, accede a fondos SCBFE y valida tu puntaje.',
      ids: [9, 10, 11, 12]
    }
  ];

  const activeBlockNum = blocks.find((b) => b.ids.includes(nextUnfinishedId))?.num ?? '01';
  const [expandedBlocks, setExpandedBlocks] = useState<Record<string, boolean>>({
    [activeBlockNum]: true
  });

  const allExpanded = blocks.every((b) => Boolean(expandedBlocks[b.num]));

  const toggleBlock = (num: string) => {
    setExpandedBlocks((prev) => ({ ...prev, [num]: !prev[num] }));
  };

  const toggleAllBlocks = () => {
    const nextState = !allExpanded;
    const map: Record<string, boolean> = {};
    for (const b of blocks) map[b.num] = nextState;
    setExpandedBlocks(map);
  };

  const isFobExporter = !state.module3.obligations.requiresTracesAccount;

  const impactAreas = [
    {
      icon: Trees,
      tagFr: 'En forêt · Bloc 2 (M4)',
      tagEn: 'In the Forest · Block 2 (M4)',
      tagEs: 'En el bosque · Bloque 2 (M4)',
      titleFr: 'Des cartes parcellaires GPS à la place du nom de concession',
      titleEn: 'Plot-Level GPS Boundaries Replace Concession Names',
      titleEs: 'Mapas GPS por parcela en lugar del nombre de la concesión',
      impactFr:
        'Vos acheteurs doivent prouver que le bois vient de parcelles sans déforestation ni dégradation après le {{cutoff}} (polygone fermé dès 4 ha).',
      impactEn:
        'Buyers must prove timber comes from plots with zero post-{{cutoff}} deforestation or degradation (closed polygons from 4 ha).',
      impactEs:
        'Tus compradores deben demostrar que la madera procede de parcelas sin deforestación ni degradación tras el {{cutoff}} (polígono desde 4 ha).',
      helpFr:
        'Comment la formation aide : vérifiez et réparez vos fichiers GPS en 1 clic sans géomètre ni connexion internet.',
      helpEn:
        'How this training helps: inspect and repair plot GPS files client-side with zero surveyors or internet.',
      helpEs:
        'Cómo te ayuda este curso: revisa y repara tus archivos GPS en 1 clic sin topógrafo ni conexión.',
      targetModule: 'module_4' as ActiveView
    },
    {
      icon: Truck,
      tagFr: 'En scierie & transit · Bloc 2 (M5)',
      tagEn: 'Mill & Transit · Block 2 (M5)',
      tagEs: 'Aserradero y tránsito · Bloque 2 (M5)',
      titleFr: 'Séparation stricte des lots et suivi des scellés jusqu’au port',
      titleEn: 'Strict Batch Segregation & Seal Tracking to Port',
      titleEs: 'Separación estricta de lotes y control de precintos hasta el puerto',
      impactFr:
        'Mélanger même 20 % de grumes sans GPS disqualifie 100 % du conteneur. En RCA, la route vers Douala exige un registre continu des scellés.',
      impactEn:
        'Blending even 20% un-geolocated logs disqualifies 100% of the container. CAR-to-Douala transit requires continuous seal logs.',
      impactEs:
        'Mezclar incluso un 20 % de trozas sin GPS descalifica el 100 % del contenedor. Los tránsitos fronterizos exigen trazabilidad continua.',
      helpFr:
        'Comment la formation aide : simulez la séparation Parc A / Parc B, le rendement Sapelli (42 %) et le transit CEMAC.',
      helpEn:
        'How this training helps: simulate Yard A/B segregation, conversion yields (42%), and CEMAC transit checks.',
      helpEs:
        'Cómo te ayuda este curso: simula la separación Patio A/B, rendimientos (42 %) y controles de tránsito CEMAC.',
      targetModule: 'module_5' as ActiveView
    },
    {
      icon: ShieldCheck,
      tagFr: 'Papiers & CITES · Bloc 3 (M6–M8)',
      tagEn: 'Legal Docs & CITES · Block 3 (M6–M8)',
      tagEs: 'Documentos y CITES · Bloque 3 (M6–M8)',
      titleFr: '8 domaines légaux complets — même en pays « Faible Risque »',
      titleEn: 'All 8 Legal Domains — Even in "Low-Risk" Countries',
      titleEs: '8 ámbitos legales completos — incluso en países de «Riesgo Bajo»',
      impactFr:
        'RCA, Gabon et Congo (Faible Risque) ne dispensent jamais des 8 piliers légaux (CLIP, régénération, taxes) ni des permis CITES avant chargement.',
      impactEn:
        'Low-Risk status (CAR, Gabon, RoC) never waives the 8 Art. 2(40) legality pillars (FPIC, regeneration, taxes) or CITES permits.',
      impactEs:
        'El Riesgo Bajo nunca exime de los 8 pilares legales (CLPI, regeneración, tasas) ni de los permisos CITES antes de embarcar en Bata o Malabo.',
      helpFr:
        'Comment la formation aide : listez les pièces exactes de votre pays et assemblez un dossier .ZIP propre en 5 dossiers.',
      helpEn:
        'How this training helps: map your country’s exact documents and export a clean 5-folder buyer .ZIP pack.',
      helpEs:
        'Cómo te ayuda este curso: identifica los documentos exactos de tu país y genera un paquete .ZIP en 5 carpetas.',
      targetModule: 'module_6' as ActiveView
    },
    {
      icon: FileCheck2,
      tagFr: 'Acheteurs & Contrats · Blocs 1 & 4',
      tagEn: 'Buyers & Contracts · Blocks 1 & 4',
      tagEs: 'Compradores y Contratos · Bloques 1 y 4',
      titleFr: 'Clarifier votre rôle FOB/DDP et protéger votre trésorerie',
      titleEn: 'Clarify FOB/DDP Duties & Protect Mill Cash Flow',
      titleEs: 'Aclara tu rol FOB/DDP y protege la liquidez del aserradero',
      impactFr:
        'En vente FOB/CIF, vous n’ouvrez pas de compte TRACES-NT. Mais sans prime de prix automatique, des contrats déséquilibrés menacent vos marges.',
      impactEn:
        'Under FOB/CIF, you never open a TRACES-NT account. Yet with zero price premium, one-sided buyer clauses threaten cash flow.',
      impactEs:
        'En ventas FOB/CIF no abres cuenta en TRACES-NT. Pero sin prima automática de precio, las cláusulas abusivas amenazan tus márgenes.',
      helpFr:
        'Comment la formation aide : négociez 4 clauses équilibrées et identifiez les garanties & subventions Banque mondiale SCBFE.',
      helpEn:
        'How this training helps: negotiate 4 balanced clauses and match to World Bank SCBFE grants & guarantees.',
      helpEs:
        'Cómo te ayuda este curso: negocia 4 cláusulas equilibradas y ubica apoyos y garantías del Banco Mundial SCBFE.',
      targetModule: 'module_11' as ActiveView
    }
  ];

  const replaceCutoff = (s: string) =>
    s.replace(/\{\{cutoff\}\}/g, eudrRules.deadlines.deforestationAndDegradationCutoff);

  return (
    <div className="mx-auto max-w-6xl space-y-10">
      {/* PRIORITY RESUME RAIL (Returning learners only) */}
      {(state.shipmentProfile.initialized || nextDrill) && (
        <section className="flex flex-col justify-between gap-3 rounded-2xl border border-amber-300 bg-amber-50 px-5 py-3.5 shadow-xs sm:flex-row sm:items-center">
          <div className="flex items-center gap-3 text-xs text-amber-950">
            <Zap className="h-4 w-4 shrink-0 text-amber-600" />
            <div>
              {nextDrill ? (
                <span>
                  <strong>{t('quickDrillTitle')}</strong> —{' '}
                  {tri(
                    `Module ${nextDrill.moduleId} (Rappel Jour ${nextDrill.intervalDays})`,
                    `Module ${nextDrill.moduleId} (Day ${nextDrill.intervalDays} Check)`,
                    `Módulo ${nextDrill.moduleId} (Repaso Día ${nextDrill.intervalDays})`
                  )}
                </span>
              ) : (
                <span>
                  <strong>{tri('Reprise rapide :', 'Quick Resume:', 'Reanudar rápido:')}</strong>{' '}
                  {tri(
                    `${completedIds.length}/12 modules terminés · Score actuel ${readiness.scorePct}%`,
                    `${completedIds.length}/12 modules done · Current readiness ${readiness.scorePct}%`,
                    `${completedIds.length}/12 módulos completados · Puntaje actual ${readiness.scorePct}%`
                  )}
                </span>
              )}
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            {nextDrill && (
              <button
                type="button"
                onClick={() => navigate('drills')}
                className="inline-flex items-center gap-1.5 rounded-lg bg-amber-500 px-3.5 py-2 text-xs font-bold text-slate-950 hover:bg-amber-400"
              >
                <span>{t('quickDrillCta')}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            )}
            <button
              type="button"
              onClick={() => navigate(`module_${nextUnfinishedId}` as ActiveView)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#0C291E] px-3.5 py-2 text-xs font-bold text-white hover:bg-emerald-900"
            >
              <span>
                {tri(
                  `Continuer Module ${nextUnfinishedId}`,
                  `Continue Module ${nextUnfinishedId}`,
                  `Continúa: Módulo ${nextUnfinishedId}`
                )}
              </span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </section>
      )}

      {/* STAGE 1: PURPOSE & ORIENTATION */}
      <section className="grid items-stretch gap-6 lg:grid-cols-12">
        <div className="flex flex-col justify-between rounded-2xl border border-[#E2DFD7] bg-white p-6 shadow-xs sm:p-8 lg:col-span-7">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-widest text-emerald-800">
              {tri(
                'Formation Opérationnelle Gratuite · Bassin du Congo',
                'Free Operational Training · Congo Basin Timber SMEs',
                'Formación Operativa Gratuita · Cuenca del Congo y Guinea Ecuatorial'
              )}
            </div>
            <h1 className="font-editorial mt-3 text-3xl font-bold leading-tight tracking-tight text-[#0C291E] sm:text-[36px]">
              {tri(
                'Comprendre le RDUE de zéro et préparer votre entreprise bois à exporter vers l’Europe.',
                'Master EUDR from zero and prepare your timber business to export to Europe.',
                'Comprende el EUDR desde cero y prepara tu empresa maderera para exportar a Europa.'
              )}
            </h1>
            <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-slate-600">
              {tri(
                'Cette formation accompagne les dirigeants de scieries, exportateurs et responsables conformité (Cameroun, RCA, Congo, Gabon, RDC, Guinée équatoriale). Elle transforme une loi européenne complexe en gestes concrets pour votre parc à bois, vos papiers légaux et vos contrats acheteurs.',
                'Built for sawmill managers, exporters, and compliance teams across Cameroon, CAR, RoC, Gabon, DRC, and Equatorial Guinea. It turns a complex EU law into clear step-by-step actions for your log yard, legal dossiers, and buyer contracts.',
                'Diseñada para gerentes de aserraderos, exportadores y equipos de cumplimiento (Guinea Ecuatorial, Camerún, RCA, Congo, Gabón y RDC). Convierte la normativa europea en pasos concretos para tu patio de trozas, expedientes legales y contratos.'
              )}
            </p>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() =>
                state.shipmentProfile.initialized
                  ? navigate(`module_${nextUnfinishedId}` as ActiveView)
                  : navigate('module_1', 'learn')
              }
              className="inline-flex items-center gap-2 rounded-xl bg-[#0C291E] px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-emerald-900"
            >
              <Play className="h-4 w-4 fill-current" />
              <span>
                {state.shipmentProfile.initialized
                  ? tri(
                      `Continuer : Module ${nextUnfinishedId}`,
                      `Continue: Module ${nextUnfinishedId}`,
                      `Continúa: Módulo ${nextUnfinishedId}`
                    )
                  : tri(
                      'Commencer la Leçon 1 : Qu’est-ce que le RDUE ?',
                      'Start Lesson 1: What Is EUDR?',
                      'Comienza la lección 1: ¿Qué es el EUDR?'
                    )}
              </span>
              <ArrowRight className="h-4 w-4" />
            </button>

            <a
              href="#how-it-works"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#D8D3C8] bg-[#FBF9F5] px-4 py-3 text-xs font-bold text-slate-800 transition hover:bg-[#EDEAE2]"
            >
              <span>
                {tri(
                  'Comment est organisée la formation',
                  'How the training works',
                  'Cómo se organiza la formación'
                )}
              </span>
              <ArrowDown className="h-3.5 w-3.5 text-emerald-800" />
            </a>
          </div>
        </div>

        {/* Right 5 Cols: Training Snapshot OR Active Shipment Cockpit */}
        <div className="flex flex-col justify-between rounded-2xl bg-[#0C291E] p-6 text-white shadow-sm sm:p-7 lg:col-span-5">
          {!state.shipmentProfile.initialized ? (
            <>
              <div>
                <div className="text-[11px] font-bold uppercase tracking-widest text-emerald-300">
                  {tri('Votre Parcours en Bref', 'Training At a Glance', 'Tu recorrido en resumen')}
                </div>
                <h2 className="font-editorial mt-2 text-xl font-bold text-white">
                  {tri(
                    'Ce que vous allez acquérir ici',
                    'What you will gain from this course',
                    'Lo que obtendrás con este curso'
                  )}
                </h2>
                <ul className="mt-4 space-y-3 text-[13px] leading-snug text-emerald-100/95">
                  <li className="flex items-start gap-2.5 border-b border-emerald-800/70 pb-2.5">
                    <span className="font-bold text-amber-300">01</span>
                    <span>
                      {tri(
                        '12 modules progressifs (~5 min chacun).',
                        '12 progressive modules (~5 min each).',
                        '12 módulos progresivos (~5 min cada uno).'
                      )}
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5 border-b border-emerald-800/70 pb-2.5">
                    <span className="font-bold text-amber-300">02</span>
                    <span>
                      {tri(
                        'Un atelier interactif par module pour tester vos décisions sans aucun risque réel.',
                        'An interactive lab in every module to test your decisions at zero real-world risk.',
                        'Un taller interactivo en cada módulo para probar tus decisiones sin riesgo real.'
                      )}
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5 border-b border-emerald-800/70 pb-2.5">
                    <span className="font-bold text-amber-300">03</span>
                    <span>
                      {tri(
                        'Des fiches techniques PDF téléchargeables et des outils prêts pour vos acheteurs UE.',
                        'Downloadable PDF technical notes and practical tools ready for your EU buyers.',
                        'Notas técnicas en PDF descargables y herramientas listas para tus compradores de la UE.'
                      )}
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="font-bold text-amber-300">04</span>
                    <span>
                      {tri(
                        'Fonctionne 100 % hors ligne, en français, anglais et espagnol, avec lexique intégré.',
                        'Works 100% offline in French, English, and Spanish, with a built-in Glossary.',
                        'Funciona 100 % sin conexión en español, francés e inglés, con Glosario integrado.'
                      )}
                    </span>
                  </li>
                </ul>
              </div>
              <div className="mt-4 rounded-xl bg-emerald-900/60 px-3.5 py-2.5 text-xs text-emerald-200">
                {tri(
                  'Aucun prérequis : commencez par le Module 1 pour adapter tout le parcours à votre pays et votre essence.',
                  'No prerequisites: start with Module 1 to tailor the whole course to your country and species.',
                  'Sin requisitos previos: comienza con el Módulo 1 para adaptar todo el curso a tu país y especie.'
                )}
              </div>
            </>
          ) : (
            <>
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold uppercase tracking-widest text-emerald-300">
                    {tri('Votre Lot Actif', 'Active Shipment Dossier', 'Tu lote activo')}
                  </span>
                  <span className="rounded-full bg-emerald-800 px-2.5 py-0.5 text-[11px] font-bold text-emerald-100">
                    {completedIds.length}/12 {tri('modules', 'modules', 'módulos')}
                  </span>
                </div>

                <div className="mt-3 flex items-baseline gap-3">
                  <span className="font-editorial text-4xl font-bold text-white">
                    {readiness.scorePct}%
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                      readiness.status === 'GREEN'
                        ? 'bg-emerald-500 text-slate-950'
                        : 'bg-amber-400 text-slate-950'
                    }`}
                  >
                    {readiness.status === 'GREEN'
                      ? tri('PRÊT EXPORT UE', 'EU EXPORT READY', 'LISTO EXPORT UE')
                      : tri('EN PRÉPARATION', 'IN PROGRESS', 'EN PREPARACIÓN')}
                  </span>
                </div>

                <div className="mt-4 space-y-1.5 text-xs text-emerald-100">
                  <div>
                    <span className="text-emerald-300">{tri('Origine :', 'Origin:', 'Origen:')}</span>{' '}
                    <strong>
                      {country
                        ? lang === 'fr'
                          ? country.nameFr
                          : lang === 'es'
                            ? (country.nameEs ?? country.name)
                            : country.name
                        : '—'}
                    </strong>{' '}
                    ({country?.traceabilitySystem})
                  </div>
                  <div>
                    <span className="text-emerald-300">{tri('Essence / SH :', 'Species / HS:', 'Especie / SA:')}</span>{' '}
                    <strong>{state.shipmentProfile.speciesCommon}</strong> · {tri('SH', 'HS', 'SA')}{' '}
                    {state.shipmentProfile.hsCode}
                  </div>
                </div>
              </div>

              {readiness.hardLocks.length > 0 && (
                <div className="mt-4 rounded-xl border border-amber-400/30 bg-amber-400/10 p-3 text-xs text-amber-100">
                  <div className="flex items-center gap-1.5 font-bold text-amber-300">
                    <ShieldAlert className="h-3.5 w-3.5" />
                    <span>{tri('Prochaine action requise :', 'Next Required Action:', 'Próxima acción requerida:')}</span>
                  </div>
                  <p className="mt-1 leading-snug">
                    {formatBlockerLabel(readiness.hardLocks[0], lang)}
                  </p>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* STAGE 2: WHY EUDR MATTERS NOW */}
      <section className="space-y-3">
        <div>
          <div className="text-[11px] font-bold uppercase tracking-widest text-emerald-800">
            {tri(
              '1 · Pourquoi le RDUE est vital aujourd’hui',
              '1 · Why EUDR Matters Right Now',
              '1 · Por qué el EUDR es vital hoy'
            )}
          </div>
          <h2 className="font-editorial mt-1 text-2xl font-bold text-[#0C291E]">
            {tri(
              'Une nouvelle règle d’accès au marché européen — sans report possible pour le bois',
              'A new rule for entering the European market—with zero delay for timber',
              'Una nueva regla para entrar al mercado europeo — sin prórroga para la madera'
            )}
          </h2>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <div className="rounded-2xl border border-[#E2DFD7] bg-white p-5 shadow-xs">
            <div className="font-editorial text-3xl font-bold text-[#0C291E]">US$772.6M</div>
            <div className="mt-1.5 text-sm font-bold text-[#0C291E]">
              {tri(
                'D’exports bois régionaux vers l’UE',
                'Regional wood exports to the EU',
                'En exportaciones regionales hacia la UE'
              )}
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
              {tri(
                'Chaque année, les 6 pays du Bassin du Congo dépendent du débouché européen (jusqu’à 63,5 % des exports UE en RCA). Sans dossier conforme, le conteneur est bloqué à l’arrivée.',
                'Each year, the six Congo Basin countries rely on EU demand (up to 63.5% of all CAR exports to the EU). Without a valid file, containers stall at EU ports.',
                'Cada año, los 6 países de la Cuenca del Congo dependen de la demanda europea. Sin un expediente conforme, el contenedor queda retenido en puerto.'
              )}
            </p>
          </div>

          <div className="rounded-2xl bg-[#0C291E] p-5 text-white shadow-xs">
            <div className="font-editorial text-3xl font-bold text-amber-300">
              {eudrRules.deadlines.applicationDateLargeMediumAndEutrTimber}
            </div>
            <div className="mt-1.5 text-sm font-bold">
              {tri(
                'Échéance ferme (aucun report PME)',
                'Binding deadline (no SME delay)',
                'Fecha límite firme (sin prórroga PYME)'
              )}
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-emerald-100/90">
              {tri(
                `Contrairement à la rumeur d’un report en ${eudrRules.deadlines.applicationDateMicroSmallNonEutr.slice(0, 4)}, les grumes, sciages, placages et contreplaqués n’ont aucun délai supplémentaire.`,
                `Despite rumors of a ${eudrRules.deadlines.applicationDateMicroSmallNonEutr.slice(0, 4)} postponement, logs, sawnwood, veneer, and plywood receive zero SME grace period.`,
                `Pese a los rumores de aplazamiento a ${eudrRules.deadlines.applicationDateMicroSmallNonEutr.slice(0, 4)}, trozas, madera aserrada, chapas y contrachapados no tienen prórroga PYME.`
              )}
            </p>
          </div>

          <div className="rounded-2xl border border-[#E2DFD7] bg-white p-5 shadow-xs">
            <div className="font-editorial text-3xl font-bold text-emerald-800">
              {tri('3 preuves', '3 proofs', '3 pruebas')}
            </div>
            <div className="mt-1.5 text-sm font-bold text-[#0C291E]">
              {tri(
                'Cumulatives et obligatoires',
                'Mandatory together on every lot',
                'Acumulativas y obligatorias en cada lote'
              )}
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
              {tri(
                'Un bois légal ne suffit plus : il faut prouver (1) zéro déforestation/dégradation après 2020, (2) 8 piliers légaux et (3) des coordonnées GPS parcellaires.',
                'Local legality alone is no longer enough: buyers must prove (1) zero post-2020 forest loss/degradation, (2) 8 legal domains, and (3) plot GPS boundaries.',
                'La legalidad local ya no basta: debes demostrar (1) cero deforestación/degradación post-2020, (2) 8 pilares legales y (3) coordenadas GPS por parcela.'
              )}
            </p>
          </div>
        </div>
      </section>

      {/* STAGE 3: HOW EUDR AFFECTS YOU & HOW THE TRAINING HELPS */}
      <section className="space-y-5">
        <div>
          <div className="text-[11px] font-bold uppercase tracking-widest text-emerald-800">
            {tri(
              '2 · Ce qui change pour vous — et comment les modules vous y préparent',
              '2 · How EUDR Affects Your Operations — & How Each Block Helps',
              '2 · Qué cambia para ti — y cómo te preparan los módulos'
            )}
          </div>
          <h2 className="font-editorial mt-1 text-2xl font-bold text-[#0C291E]">
            {tri(
              'De la parcelle forestière jusqu’au contrat acheteur : 4 impacts concrets',
              'From forest plot to buyer contract: 4 concrete changes mastered step by step',
              'Desde la parcela forestal hasta el contrato comprador: 4 cambios concretos'
            )}
          </h2>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {impactAreas.map((area) => {
            const Icon = area.icon;
            return (
              <div
                key={area.titleEn}
                className="flex flex-col justify-between rounded-2xl border border-[#E2DFD7] bg-white p-5 shadow-xs"
              >
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-900">
                    <Icon className="h-3.5 w-3.5 text-emerald-700" />
                    <span>{tri(area.tagFr, area.tagEn, area.tagEs)}</span>
                  </span>
                  <h3 className="mt-3 text-base font-bold text-[#0C291E]">
                    {tri(area.titleFr, area.titleEn, area.titleEs)}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                    {replaceCutoff(tri(area.impactFr, area.impactEn, area.impactEs))}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between gap-3 rounded-xl bg-[#FBF9F5] px-3.5 py-2.5 text-xs">
                  <span className="font-medium text-[#0C291E]">
                    {tri(area.helpFr, area.helpEn, area.helpEs)}
                  </span>
                  <button
                    type="button"
                    onClick={() => navigate(area.targetModule, 'learn')}
                    className="shrink-0 font-bold text-emerald-800 hover:underline"
                  >
                    {tri('Voir →', 'Open →', 'Abrir →')}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <ModuleVisualDiagram id="congo_basin_route" lang={lang} />
      </section>

      {/* STAGE 4: ORGANIZATION & LEARNING MODALITY */}
      <section
        id="how-it-works"
        className="scroll-mt-20 space-y-4 rounded-2xl border border-[#E2DFD7] bg-white p-6 shadow-xs sm:p-7"
      >
        <div>
          <div className="text-[11px] font-bold uppercase tracking-widest text-emerald-800">
            {tri(
              '3 · Organisation & Modalité Pédagogique',
              '3 · How This Training Is Organized',
              '3 · Organización y Modalidad del Curso'
            )}
          </div>
          <h2 className="font-editorial mt-1 text-2xl font-bold text-[#0C291E]">
            {tri(
              'Une méthode simple en 3 temps pour apprendre sans être submergé',
              'A calm 3-step learning rhythm designed for busy managers',
              'Un método claro en 3 pasos para aprender sin saturarse'
            )}
          </h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          <div className="grid divide-y divide-[#E2DFD7] rounded-xl border border-[#E2DFD7] bg-[#FBF9F5] sm:grid-cols-3 sm:divide-x sm:divide-y-0 lg:col-span-8">
            {[
              {
                icon: BookOpen,
                stepFr: 'Étape 1 · Comprendre',
                stepEn: 'Step 1 · Learn',
                stepEs: 'Paso 1 · Comprende',
                titleFr: 'Leçon illustrée (3–5 min)',
                titleEn: 'Illustrated Lesson (3–5 min)',
                titleEs: 'Lección ilustrada (3–5 min)',
                descFr:
                  'Schémas visuels, cas du Bassin du Congo et encadrés « Approfondissement » optionnels.',
                descEn:
                  'Visual diagrams, Congo Basin examples, and optional deep-dive drawers.',
                descEs:
                  'Diagramas visuales, casos reales de la región y apartados técnicos opcionales.'
              },
              {
                icon: FlaskConical,
                stepFr: 'Étape 2 · Pratiquer',
                stepEn: 'Step 2 · Practice',
                stepEs: 'Paso 2 · Practica',
                titleFr: 'Atelier simulé sans risque',
                titleEn: 'Risk-Free Interactive Lab',
                titleEs: 'Taller simulado sin riesgo',
                descFr:
                  'Observez un dossier modèle, corrigez les erreurs fréquentes puis appliquez à votre lot.',
                descEn:
                  'Observe a solved case, fix common defects, then apply to your own shipment.',
                descEs:
                  'Observa un caso resuelto, corrige errores frecuentes y aplícalo a tu propio lote.'
              },
              {
                icon: Zap,
                stepFr: 'Étape 3 · Retenir',
                stepEn: 'Step 3 · Retain',
                stepEs: 'Paso 3 · Retén',
                titleFr: 'Fiches PDF & Rappels 60s',
                titleEn: 'PDF Briefs & 60s Drills',
                titleEs: 'Fichas PDF y Repasos 60s',
                descFr:
                  'Téléchargez la note technique de chaque module et ancrez vos réflexes en 60 secondes.',
                descEn:
                  'Download each module’s technical note PDF and lock in habits via 60s drills.',
                descEs:
                  'Descarga la nota técnica en PDF de cada módulo y fija conceptos en 60 segundos.'
              }
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.stepEn} className="p-4">
                  <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-emerald-800">
                    <Icon className="h-3.5 w-3.5" />
                    <span>{tri(item.stepFr, item.stepEn, item.stepEs)}</span>
                  </div>
                  <div className="mt-1.5 text-sm font-bold text-[#0C291E]">
                    {tri(item.titleFr, item.titleEn, item.titleEs)}
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    {tri(item.descFr, item.descEn, item.descEs)}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="space-y-2.5 lg:col-span-4">
            {[
              {
                icon: Clock,
                titleFr: 'À votre rythme (~65 min au total)',
                titleEn: 'Self-paced (~65 min total)',
                titleEs: 'A tu ritmo (~65 min en total)',
                descFr: 'Sauvegarde locale automatique : reprenez exactement où vous vous êtes arrêté.',
                descEn: 'Auto-saves locally on your device so you can pause and resume anytime.',
                descEs: 'Guardado local automático: continúa exactamente donde lo dejaste.'
              },
              {
                icon: WifiOff,
                titleFr: '100 % hors ligne et bas débit',
                titleEn: '100% offline & low-bandwidth',
                titleEs: '100 % sin conexión y bajo consumo',
                descFr: 'Aucune carte lourde : fonctionne même avec une connexion 3G intermittente.',
                descEn: 'Zero heavy map tiles: works smoothly on intermittent 3G or offline.',
                descEs: 'Sin mapas pesados: funciona con conexión 3G intermitente o sin internet.'
              },
              {
                icon: Globe,
                titleFr: 'Trilingue FR/EN/ES & Lexique intégré',
                titleEn: 'FR/EN/ES + Built-In Glossary',
                titleEs: 'Trilingüe ES/FR/EN + Glosario',
                descFr: 'Basculez entre français, anglais et espagnol et consultez le Lexique en haut.',
                descEn: 'Switch FR/EN/ES anytime and open the plain-language Glossary in the header.',
                descEs: 'Cambia de idioma en cualquier momento y abre el Glosario en la barra superior.'
              }
            ].map((m) => {
              const Icon = m.icon;
              return (
                <div
                  key={m.titleEn}
                  className="flex items-start gap-2.5 rounded-xl border border-[#E2DFD7] bg-white p-3 text-xs"
                >
                  <Icon className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
                  <div>
                    <div className="font-bold text-[#0C291E]">
                      {tri(m.titleFr, m.titleEn, m.titleEs)}
                    </div>
                    <div className="mt-0.5 text-[11px] text-slate-600">
                      {tri(m.descFr, m.descEn, m.descEs)}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* STAGE 5: PROGRESSIVE 4-BLOCK CURRICULUM ACCORDION */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[#DDD8CC] pb-3">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-widest text-emerald-800">
              {tri(
                '4 · Programme en 4 Blocs · 12 Modules',
                '4 · 4-Block Curriculum · 12 Modules',
                '4 · Programa en 4 Bloques · 12 Módulos'
              )}
            </div>
            <h2 className="font-editorial mt-1 text-2xl font-bold text-[#0C291E]">
              {tri(
                'Avancez bloc par bloc, du triage initial au dossier acheteur',
                'Progress block by block, from initial triage to buyer readiness',
                'Avanza bloque a bloque, desde el triaje inicial hasta el expediente final'
              )}
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs font-semibold text-slate-600">
              {completedIds.length}/12 {tri('complétés', 'completed', 'completados')}
            </span>
            <button
              type="button"
              onClick={toggleAllBlocks}
              className="rounded-lg border border-[#D8D3C8] bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-[#EDEAE2]"
            >
              {allExpanded
                ? tri('Tout replier', 'Collapse all', 'Contraer todo')
                : tri('Tout déplier (12 modules)', 'Expand all 12 modules', 'Desplegar los 12 módulos')}
            </button>
          </div>
        </div>

        <div className="space-y-3">
          {blocks.map((blk) => {
            const blkDone = blk.ids.filter((id) => completedIds.includes(id)).length;
            const isOpen = Boolean(expandedBlocks[blk.num]);
            return (
              <div
                key={blk.num}
                className="overflow-hidden rounded-2xl border border-[#E2DFD7] bg-white shadow-xs"
              >
                <button
                  type="button"
                  onClick={() => toggleBlock(blk.num)}
                  aria-expanded={isOpen}
                  className="flex w-full flex-wrap items-center justify-between gap-4 px-5 py-4 text-left transition hover:bg-[#FBF9F5]"
                >
                  <div className="flex items-start gap-3.5">
                    <span className="font-editorial text-2xl font-bold text-emerald-800/45">
                      {blk.num}
                    </span>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-base font-bold text-[#0C291E]">{blk.title}</span>
                        <span className="rounded-full bg-[#F6F4EF] px-2.5 py-0.5 text-[11px] font-semibold text-slate-600">
                          {blk.ids.length} {tri('modules', 'modules', 'módulos')} · ~{blk.durationMin} min
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-slate-600">
                        {tri(blk.objectiveFr, blk.objectiveEn, blk.objectiveEs)}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-2">
                      <div className="h-1.5 w-20 overflow-hidden rounded-full bg-[#DDD8CC]">
                        <div
                          className="h-full bg-emerald-700 transition-all"
                          style={{ width: `${(blkDone / blk.ids.length) * 100}%` }}
                        />
                      </div>
                      <span className="text-xs font-bold text-slate-600">
                        {blkDone}/{blk.ids.length}
                      </span>
                    </div>
                    {isOpen ? (
                      <ChevronUp className="h-4 w-4 text-slate-500" />
                    ) : (
                      <ChevronDown className="h-4 w-4 text-slate-500" />
                    )}
                  </div>
                </button>

                {isOpen && (
                  <div
                    className={`grid gap-3 border-t border-slate-100 bg-[#FBF9F5]/60 p-5 ${
                      blk.ids.length === 3 ? 'sm:grid-cols-2 xl:grid-cols-3' : 'sm:grid-cols-2'
                    }`}
                  >
                    {blk.ids.map((id) => {
                      const meta = MODULE_EDITORIAL_META[id];
                      const done = completedIds.includes(id);
                      const lessonRead = Boolean(state.lessonsRead?.[id]);
                      return (
                        <button
                          key={id}
                          type="button"
                          onClick={() =>
                            navigate(`module_${id}` as ActiveView, lessonRead ? undefined : 'learn')
                          }
                          className="group flex flex-col justify-between rounded-xl border border-[#E2DFD7] bg-white p-4 text-left transition hover:border-emerald-700 hover:shadow-sm"
                        >
                          <div>
                            <div className="flex items-center justify-between gap-2">
                              <span className="rounded-md bg-[#F6F4EF] px-2 py-0.5 text-[11px] font-bold text-[#0C291E]">
                                M{String(id).padStart(2, '0')} · ~{meta.durationMin} min
                              </span>
                              <div className="flex items-center gap-1.5">
                                {lessonRead && !done && (
                                  <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-800">
                                    {tri('Leçon lue', 'Lesson Read', 'Lección leída')}
                                  </span>
                                )}
                                {id === 10 && isFobExporter && state.shipmentProfile.initialized && (
                                  <span className="rounded-full bg-sky-100 px-2 py-0.5 text-[10px] font-semibold text-sky-900">
                                    {tri('Aperçu acheteur', 'Buyer Preview', 'Vista comprador')}
                                  </span>
                                )}
                                {done ? (
                                  <CheckCircle2 className="h-4 w-4 text-emerald-700" />
                                ) : (
                                  <ArrowRight className="h-4 w-4 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-emerald-800" />
                                )}
                              </div>
                            </div>

                            <div className="mt-2.5 text-[15px] font-bold leading-snug text-[#0C291E]">
                              {moduleTitle(id)}
                            </div>
                            <p className="mt-1 text-xs leading-relaxed text-slate-600">
                              {tri(meta.summaryFr, meta.summaryEn, meta.summaryEs)}
                            </p>
                          </div>

                          <div className="mt-3 flex items-center gap-1.5 border-t border-slate-100 pt-2.5 text-[11px] font-semibold text-emerald-800">
                            <FileCheck2 className="h-3.5 w-3.5 shrink-0" />
                            <span>{tri(meta.deliverableFr, meta.deliverableEn, meta.deliverableEs)}</span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* STAGE 6: QUICK UTILITY ACTIONS */}
      <div className="flex flex-wrap items-center justify-end gap-3 border-t border-[#DDD8CC] pt-6 text-xs text-slate-600">
        <button
          type="button"
          onClick={() => navigate('drills')}
          className="inline-flex items-center gap-1.5 rounded-lg border border-[#D8D3C8] bg-white px-3 py-2 font-semibold text-slate-800 hover:bg-[#EDEAE2]"
        >
          <Zap className="h-3.5 w-3.5 text-amber-600" />
          <span>
            {tri('Banque des 12 exercices 60s', '12-Drill Retention Bank', 'Banco de 12 ejercicios 60s')}
          </span>
        </button>
        <button
          type="button"
          onClick={resetAll}
          className="inline-flex items-center gap-1.5 rounded-lg border border-[#D8D3C8] bg-white px-3 py-2 font-semibold text-slate-600 hover:bg-red-50 hover:text-red-700"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>{t('resetProgress')}</span>
        </button>
      </div>
    </div>
  );
};

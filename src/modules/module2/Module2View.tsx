import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Layers } from 'lucide-react';
import { useAppState } from '../../state/AppStateContext';
import { useI18n } from '../../i18n/i18n';
import { eudrRules, getCountryRule } from '../../rules/rulesLoader';
import {
  ConfidenceSelector,
  ConsequenceBanner,
  FadedStepBar,
  LegalTooltip
} from '../../components/common/CommonUi';
import { ModuleVisualDiagram } from '../../components/visuals/ModuleDiagrams';
import type { ConfidenceLevel } from '../../state/appStateTypes';

interface TrapCard {
  id: string;
  tag: string;
  titleFr: string;
  titleEn: string;
  titleEs: string;
  scenarioFr: string;
  scenarioEn: string;
  scenarioEs: string;
  options: Array<{ id: string; fr: string; en: string; es: string; isCorrect: boolean }>;
  feedbackFr: string;
  feedbackEn: string;
  feedbackEs: string;
  citation: string;
}

export const Module2View: React.FC = () => {
  const { state, setState, navigate, unlockModuleDrill } = useAppState();
  const { tri, lang } = useI18n();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [cardIdx, setCardIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<string | null>(null);
  const [confidence, setConfidence] = useState<ConfidenceLevel | null>(null);
  const [revealed, setRevealed] = useState(false);

  // Transitional Stock Helper state
  const [harvestBeforeJune2023, setHarvestBeforeJune2023] = useState(true);
  const [placedPeriod, setPlacedPeriod] = useState<'before_dec2026' | '2026_2029' | 'after_2029'>('2026_2029');

  const country = getCountryRule(state.shipmentProfile.countryIso2);
  const countryLabel = country
    ? tri(country.nameFr, country.name, country.nameEs ?? country.name)
    : 'Cameroon';

  const cards: TrapCard[] = [
    {
      id: 'M2-C1',
      tag: 'eutr_sme_grace_period',
      titleFr: 'M2-C1 : Le piège du délai de grâce PME',
      titleEn: 'M2-C1: The SME Grace-Period Trap',
      titleEs: 'M2-C1: La trampa de la prórroga PYME',
      scenarioFr: `Une scierie de 12 employés (${countryLabel}) exportant du bois scié (SH 4407) déclare à son acheteur d’Anvers : « Nous sommes une petite entreprise, le RDUE ne s’applique qu’au ${eudrRules.deadlines.applicationDateMicroSmallNonEutr}. »`,
      scenarioEn: `A 12-person sawmill (${countryLabel}) exporting sawnwood (HS 4407) tells its Antwerp buyer: "We are a small enterprise, so EUDR only hits us on ${eudrRules.deadlines.applicationDateMicroSmallNonEutr}."`,
      scenarioEs: `Un aserradero de 12 empleados (${countryLabel}) que exporta madera aserrada (SA 4407) dice a su comprador de Amberes: «Somos una pequeña empresa, el EUDR solo nos aplica el ${eudrRules.deadlines.applicationDateMicroSmallNonEutr}.»`,
      options: [
        { id: 'A', fr: 'Valide — toutes les PME ont un report jusqu’en juin 2027.', en: 'Valid — all SMEs get the June 2027 deferral.', es: 'Válido — todas las PYME tienen prórroga hasta junio de 2027.', isCorrect: false },
        { id: 'B', fr: `Faux — le bois scié (SH 4407) était couvert par le RBUE : l’échéance est le ${eudrRules.deadlines.applicationDateLargeMediumAndEutrTimber}.`, en: `Breaks — HS 4407 sawnwood was EUTR-covered, so ${eudrRules.deadlines.applicationDateLargeMediumAndEutrTimber} applies with no SME grace period.`, es: `Falso — la madera aserrada (SA 4407) estaba cubierta por el EUTR: rige el ${eudrRules.deadlines.applicationDateLargeMediumAndEutrTimber} sin prórroga PYME.`, isCorrect: true }
      ],
      feedbackFr: `Sous le Règlement (UE) 2025/2650 (art. 38(3)), les produits déjà couverts par le RBUE n'ont AUCUN délai supplémentaire au-delà du ${eudrRules.deadlines.applicationDateLargeMediumAndEutrTimber}. Conséquence : l'acheteur UE rejette la cargaison.`,
      feedbackEn: `Under Reg. (EU) 2025/2650 (Art. 38(3)), EUTR-covered timber gets NO extra grace period beyond ${eudrRules.deadlines.applicationDateLargeMediumAndEutrTimber}. Consequence: EU buyer drops supplier or container is blocked.`,
      feedbackEs: `Bajo el Reg. (UE) 2025/2650 (art. 38(3)), la madera ya cubierta por el EUTR no tiene prórroga adicional tras el ${eudrRules.deadlines.applicationDateLargeMediumAndEutrTimber}. Consecuencia: el comprador UE rechaza la carga.`,
      citation: 'Reg. (EU) 2025/2650 Art. 38(3) & FAQ 8.1'
    },
    {
      id: 'M2-C2',
      tag: 'fsc_concession_trap',
      titleFr: 'M2-C2 : Le piège FSC / Carte de concession',
      titleEn: 'M2-C2: The FSC / Concession-Level Trap',
      titleEs: 'M2-C2: La trampa FSC / Mapa de concesión',
      scenarioFr: 'Un exportateur envoie son certificat FSC valide, le nom du fournisseur et la carte complète de sa concession CFAD — affirmant que cela passait sous le RBUE depuis 10 ans.',
      scenarioEn: 'An exporter sends an EU buyer its valid FSC certificate, supplier name, and full CFAD concession map—arguing this passed EUTR checks for 10 years.',
      scenarioEs: 'Un exportador envía su certificado FSC válido, nombre de proveedor y el mapa completo de su concesión CFAD — alegando que eso bastaba bajo el EUTR durante 10 años.',
      options: [
        { id: 'A', fr: 'Valide — le FSC et la carte CFAD suffisent.', en: 'Valid — FSC and the CFAD map are sufficient.', es: 'Válido — el FSC y el mapa CFAD bastan.', isCorrect: false },
        { id: 'B', fr: 'Faux — pas de couloir vert FSC, et la carte CFAD globale échoue (GeoJSON parcellaire à 6 décimales requis).', en: 'Breaks — certification is not a green lane, and concession-wide maps fail (plot-level 6-decimal GeoJSON required).', es: 'Falso — no hay vía verde FSC y el mapa global CFAD falla (se exige GeoJSON por parcela de 6 decimales).', isCorrect: true }
      ],
      feedbackFr: 'La certification est un outil de soutien uniquement (pas de couloir vert), et déclarer toute la concession crée un risque de « déclaration en excès ». Le GeoJSON parcellaire + seuil 31 déc. 2020 sont obligatoires.',
      feedbackEn: 'Certification is supporting evidence only (no green lane), and concession-wide maps trigger declaration-in-excess risk. Plot-level GeoJSON + 31 Dec 2020 verification are mandatory.',
      feedbackEs: 'La certificación es solo apoyo (sin vía verde), y los mapas de toda la concesión generan riesgo de declaración en exceso. El GeoJSON por parcela y el corte 31 dic. 2020 son obligatorios.',
      citation: 'Art. 3, Art. 9 & Guidance C(2026) 3896'
    },
    {
      id: 'M2-C3',
      tag: 'product_scope_shift',
      titleFr: 'M2-C3 : Le piège de l’extension du champ Annexe I',
      titleEn: 'M2-C3: The Product Scope Shift Trap',
      titleEs: 'M2-C3: La trampa del cambio de alcance Anexo I',
      scenarioFr: 'Un atelier exporte des chaises en bois (NC 9401) et du charbon de bois (SH 4402), plus des catalogues imprimés (SH 49) et des palettes en bois recyclé.',
      scenarioEn: 'A workshop exports wooden chairs (CN 9401) and wood charcoal (HS 4402), alongside printed brochures (Ch. 49) and recycled-wood pallets.',
      scenarioEs: 'Un taller exporta sillas de madera (NC 9401) y carbón vegetal (SA 4402), además de folletos impresos (Cap. 49) y palés de madera reciclada.',
      options: [
        { id: 'A', fr: 'Les chaises (9401) et le charbon (4402) sont exemptés comme sous le RBUE.', en: 'Chairs (9401) and charcoal (4402) remain exempt like under EUTR.', es: 'Las sillas (9401) y el carbón (4402) siguen exentos como en el EUTR.', isCorrect: false },
        { id: 'B', fr: 'Le RDUE inclut chaises (9401), charbon (4402), pâte/papier (47-48) ; le SH 49 et le bois recyclé sont exclus.', en: 'EUDR adds chairs (9401), charcoal (4402), pulp/paper (47-48); Ch. 49 printed books and recycled wood are excluded.', es: 'El EUDR incluye sillas (9401), carbón (4402) y pasta/papel (47-48); el Cap. 49 y la madera reciclada están excluidos.', isCorrect: true }
      ],
      feedbackFr: 'Le RDUE élargit la couverture à ~93 % (ajout de 4402, ex 9401, 9406 10 ; ch. 47-48 distincts du ch. 44). Le Règlement 2025/2650 a retiré le chapitre 49, et les emballages ex 4415 utilisés exclusivement pour transporter d’autres marchandises ainsi que le bois 100 % recyclé sont exclus.',
      feedbackEn: 'EUDR expands coverage to ~93% (adding 4402, ex 9401, 9406 10; Ch. 47-48 kept separate from Ch. 44). Reg. 2025/2650 removed Ch. 49; packaging used solely to carry other goods (ex 4415) and 100% recycled wood are excluded.',
      feedbackEs: 'El EUDR amplía la cobertura al ~93 % (añade 4402, ex 9401, 9406 10; Cap. 47-48 separados del Cap. 44). El Reg. 2025/2650 retiró el Cap. 49; los envases ex 4415 usados solo para transportar otras mercancías y la madera 100 % reciclada quedan excluidos.',
      citation: 'Annex I, Reg. 2025/2650 & Recital 40'
    },
    {
      id: 'M2-C4',
      tag: 'narrow_legality',
      titleFr: 'M2-C4 : Le piège de la légalité restreinte',
      titleEn: 'M2-C4: The Narrow Legality Trap',
      titleEs: 'M2-C4: La trampa de la legalidad limitada',
      scenarioFr: 'Le dossier d’un fournisseur ne contient que le permis d’abattage et les quittances de taxes forestières — le pack classique du RBUE.',
      scenarioEn: 'A supplier’s legality dossier contains only a felling permit and forest tax receipt—the standard EUTR forestry-law package.',
      scenarioEs: 'El expediente legal de un proveedor solo contiene el permiso de corta y recibos de tasas forestales — el paquete clásico del EUTR.',
      options: [
        { id: 'A', fr: 'Suffisant — le permis d’abattage et les taxes prouvent la légalité RDUE.', en: 'Sufficient — felling permit and taxes prove EUDR legality.', es: 'Suficiente — el permiso de corta y las tasas prueban la legalidad EUDR.', isCorrect: false },
        { id: 'B', fr: 'Incomplet — l’art. 2(40) exige 8 piliers : foncier, environnement, forêt, tiers, travail, droits humains, CLIP/FPIC et douanes/fiscalité.', en: 'Incomplete — Art. 2(40) expands legality to 8 pillars including FPIC (UNDRIP), labor, human rights, and trade/customs.', es: 'Incompleto — el art. 2(40) exige 8 pilares: tierra, ambiente, bosque, terceros, trabajo, derechos humanos, CLPI/FPIC y aduanas/fiscalidad.', isCorrect: true }
      ],
      feedbackFr: 'Le RDUE élargit la légalité à 8 domaines exacts (art. 2(40)), incluant le CLIP/FPIC (DNUDPA), les droits humains et les règles commerciales/douanières (CITES).',
      feedbackEn: 'EUDR expands legality to 8 statutory pillars (Art. 2(40)), adding FPIC (UNDRIP), labor, international human rights, and trade/customs compliance.',
      feedbackEs: 'El EUDR amplía la legalidad a 8 pilares exactos (art. 2(40)), sumando CLPI/FPIC (DNUDPI), trabajo, derechos humanos y reglas comerciales/aduaneras.',
      citation: 'EUDR Art. 2(40)(a)-(h)'
    },
    {
      id: 'M2-C5',
      tag: 'customs_transitional_trap',
      titleFr: 'M2-C5 : Le piège douanier & des stocks transitoires',
      titleEn: 'M2-C5: The Customs & Transitional Trap',
      titleEs: 'M2-C5: La trampa aduanera y de stock transitorio',
      scenarioFr: 'Un importateur suppose que les grumes récoltées avant 2023 passent sans preuve via un « couloir vert » ou la « case 44 du DAU », et que la mainlevée clôt les contrôles.',
      scenarioEn: 'An importer assumes pre-2023 logs ship without proof via a "green channel" or "SAD Box 44", and believes customs release ends Competent Authority checks.',
      scenarioEs: 'Un importador supone que las trozas cortadas antes de 2023 pasan sin pruebas por «vía verde» o «casilla 44 del DUA», y cree que el levante cierra los controles.',
      options: [
        { id: 'A', fr: 'Vrai — les anciens codes DAU et le couloir vert s’appliquent.', en: 'True — legacy SAD Box 44 and green channel apply.', es: 'Cierto — aplican la casilla 44 del DUA y la vía verde.', isCorrect: false },
        { id: 'B', fr: `Faux — preuve de date pré-29 juin 2023 + code TARIC ${eudrRules.deadlines.conventionalTransitionalDdsRefNumber} (art. 26(4)), éléments CDU (pas case 44), aucun couloir vert et contrôles post-mainlevée possibles.`, en: `Breaks — pre-29 June 2023 proof + TARIC code ${eudrRules.deadlines.conventionalTransitionalDdsRefNumber} (Art. 26(4)), UCC data elements replace SAD Box 44, no green channel exists, and post-release checks apply.`, es: `Falso — exige prueba pre-29 jun 2023 + código TARIC ${eudrRules.deadlines.conventionalTransitionalDdsRefNumber} (art. 26(4)), datos CAU (no casilla 44), cero vía verde y controles post-levante.`, isCorrect: true }
      ],
      feedbackFr: `Le Code des Douanes de l’Union (CDU) remplace la case 44 du DAU (le N° de vérification n’est jamais exigé en douane) ; aucun couloir vert n’existe ; les stocks pré-29 juin 2023 exigent des preuves datées (et TARIC ${eudrRules.deadlines.conventionalTransitionalDdsRefNumber} en réexport).`,
      feedbackEn: `Union Customs Code (UCC) data elements replace SAD Box 44 (the DDS Verification No. is never required at customs); no green channel exists; pre-29 June 2023 stock requires dated evidence (and TARIC ${eudrRules.deadlines.conventionalTransitionalDdsRefNumber} on re-export).`,
      feedbackEs: `Los datos del Código Aduanero de la Unión (CAU) sustituyen a la casilla 44 (el n.º de verificación nunca se exige en aduana); no hay vía verde; el stock pre-29 jun 2023 exige pruebas fechadas (y TARIC ${eudrRules.deadlines.conventionalTransitionalDdsRefNumber} al reexportar).`,
      citation: 'Art. 37, FAQ 9.2 & UCC'
    }
  ];

  const activeCard = cards[cardIdx];

  const handleReveal = () => {
    if (!selectedOpt || !confidence) return;
    setRevealed(true);
    const chosen = activeCard.options.find((o) => o.id === selectedOpt);
    const isCorrect = Boolean(chosen?.isCorrect);

    setState((prev) => {
      const completed = Array.from(new Set([...prev.module2.cardsCompleted, activeCard.id]));
      const errs =
        !isCorrect && confidence === 'CERTAIN'
          ? [
              ...prev.module2.highConfidenceErrors,
              {
                cardId: activeCard.id,
                misconceptionTag: activeCard.tag,
                timestamp: new Date().toISOString()
              }
            ]
          : prev.module2.highConfidenceErrors;

      const score = Math.round(((completed.length - errs.length * 0.5) / cards.length) * 100);
      return {
        ...prev,
        module2: {
          ...prev.module2,
          workedExampleViewed: true,
          cardsCompleted: completed,
          highConfidenceErrors: errs,
          legacyReadinessScore: Math.max(0, Math.min(100, score))
        }
      };
    });
  };

  const handleNextCard = () => {
    setSelectedOpt(null);
    setConfidence(null);
    setRevealed(false);
    if (cardIdx < cards.length - 1) {
      setCardIdx((i) => i + 1);
    } else {
      setState((prev) => ({
        ...prev,
        module2: { ...prev.module2, completed: true }
      }));
      unlockModuleDrill(2, false);
      setStep(3);
    }
  };

  const transitionalVerdict =
    placedPeriod === 'before_dec2026'
      ? 'EUTR'
      : placedPeriod === 'after_2029'
        ? 'EUDR'
        : harvestBeforeJune2023
          ? 'EUTR'
          : 'EUDR';

  return (
    <div className="space-y-5">
      <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <h1 className="text-lg font-bold text-slate-900">
          {tri(
            'Module 2 — RBUE vs RDUE : Démasquer les pièges hérités',
            'Module 2 — EUTR vs. EUDR: "Spot the Legacy Trap" Deck',
            'Módulo 2 — RBUE vs. EUDR: Descubrir las trampas heredadas'
          )}
        </h1>
        <p className="mt-1 text-xs text-slate-600">
          {tri(
            'Environ la moitié du travail RBUE est réutilisable, mais 7 ruptures structurelles bloquent les exportateurs négligents.',
            'Roughly half of EUTR work carries forward, but 7 structural shifts block exporters who rely on legacy habits.',
            'Aproximadamente la mitad del trabajo RBUE se reutiliza, pero 7 cambios estructurales bloquean a exportadores confiados.'
          )}
        </p>
      </div>

      <FadedStepBar
        activeStep={step}
        maxUnlockedStep={state.module2.completed ? 3 : 2}
        onSelectStep={setStep}
      />

      {step === 1 && (
        <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <ModuleVisualDiagram id="m2_eutr_vs_eudr" lang={lang} />
          <div className="text-xs font-bold uppercase tracking-wider text-emerald-800">
            {tri('Exemple résolu annoté', 'Annotated Solved Legacy Trap', 'Ejemplo resuelto anotado')}
          </div>
          <ConsequenceBanner
            variant="warning"
            title={tri(
              'Habitude RBUE : « Nous nommons nos fournisseurs directs et joignons un permis d’abattage »',
              'EUTR Habit: "We list direct suppliers and attach a felling permit"',
              'Hábito RBUE: «Nombramos a nuestros proveedores directos y adjuntamos un permiso de corta»'
            )}
            body={tri(
              'Pourquoi cela casse sous le RDUE : 1) Il manque les coordonnées GPS GeoJSON à 6 décimales ; 2) Il manque le contrôle de non-déforestation/dégradation post-31 déc. 2020 ; 3) Il manque les 8 piliers (dont CLIP/FPIC et douanes) et la DDR dans TRACES-NT.',
              'Why it breaks under EUDR: 1) Missing 6-decimal plot GeoJSON; 2) Missing post-31 Dec 2020 deforestation/degradation verification; 3) Missing 8 Art. 2(40) pillars (incl. FPIC & customs) and pre-border TRACES-NT DDS.',
              'Por qué falla bajo el EUDR: 1) Falta GeoJSON por parcela con 6 decimales; 2) Falta verificación de cero deforestación/degradación post-31 dic. 2020; 3) Faltan 8 pilares Art. 2(40) (incl. CLPI y aduanas) y DDS previa en TRACES-NT.'
            )}
            citation="Art. 3, Art. 9 & Art. 2(40)"
          />
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => setStep(2)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-800"
            >
              <span>{tri('Passer aux 5 cartes pièges', 'Start 5 Trap Discrimination Cards', 'Ir a las 5 tarjetas trampa')}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
            <span>
              {tri('Carte', 'Card', 'Tarjeta')} {cardIdx + 1} / {cards.length}
            </span>
            <span>{tri(activeCard.titleFr, activeCard.titleEn, activeCard.titleEs)}</span>
          </div>

          <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 text-sm text-slate-800">
            {tri(activeCard.scenarioFr, activeCard.scenarioEn, activeCard.scenarioEs)}
          </div>

          <div className="space-y-2">
            {activeCard.options.map((opt) => (
              <button
                key={opt.id}
                type="button"
                disabled={revealed}
                onClick={() => setSelectedOpt(opt.id)}
                className={`w-full rounded-lg border p-3 text-left text-xs font-medium transition ${
                  selectedOpt === opt.id
                    ? 'border-emerald-700 bg-emerald-50 text-emerald-950'
                    : 'border-slate-200 bg-white hover:bg-slate-50'
                }`}
              >
                <span className="font-bold">{opt.id}. </span>
                {tri(opt.fr, opt.en, opt.es)}
              </button>
            ))}
          </div>

          {!revealed && <ConfidenceSelector value={confidence} onChange={setConfidence} />}

          {!revealed ? (
            <div className="flex justify-end">
              <button
                type="button"
                disabled={!selectedOpt || !confidence}
                onClick={handleReveal}
                className="rounded-lg bg-emerald-700 px-4 py-2 text-xs font-bold text-white disabled:opacity-40"
              >
                {tri('Vérifier la conséquence', 'Check Consequence', 'Verificar consecuencia')}
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              <ConsequenceBanner
                variant={
                  activeCard.options.find((o) => o.id === selectedOpt)?.isCorrect
                    ? 'success'
                    : 'danger'
                }
                title={
                  activeCard.options.find((o) => o.id === selectedOpt)?.isCorrect
                    ? tri('Diagnostic exact !', 'Correct Diagnosis!', '¡Diagnóstico exacto!')
                    : tri('Piège déclenché — Risque douanier', 'Trap Triggered — Customs Risk', 'Trampa activada — Riesgo aduanero')
                }
                body={tri(activeCard.feedbackFr, activeCard.feedbackEn, activeCard.feedbackEs)}
                citation={activeCard.citation}
              />
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={handleNextCard}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-4 py-2 text-xs font-bold text-white"
                >
                  <span>
                    {cardIdx < cards.length - 1
                      ? tri('Carte suivante', 'Next Card', 'Siguiente tarjeta')
                      : tri('Voir le calculateur transitoire', 'Open Transitional Stock Helper', 'Abrir asistente de stock transitorio')}
                  </span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {step === 3 && (
        <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
            <Layers className="h-4 w-4 text-emerald-700" />
            <span>
              {tri(
                'Assistant Stocks Transitoires (Art. 37 & 38)',
                'Transitional Timber Stock Helper (Art. 37 & 38)',
                'Asistente de Stock Transitorio (Art. 37 y 38)'
              )}{' '}
              <LegalTooltip citation="FAQ 9.2 & Guidance §3" />
            </span>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-lg border border-slate-200 p-3">
              <div className="text-xs font-bold text-slate-700">
                {tri('Date de récolte du bois (ex-EUTR)', 'Timber Harvest Date (EUTR-listed)', 'Fecha de aprovechamiento (ex-EUTR)')}
              </div>
              <div className="mt-2 flex gap-2">
                <button
                  type="button"
                  onClick={() => setHarvestBeforeJune2023(true)}
                  className={`rounded-md border px-2.5 py-1.5 text-xs font-semibold ${
                    harvestBeforeJune2023 ? 'border-emerald-700 bg-emerald-50 text-emerald-900' : 'border-slate-300'
                  }`}
                >
                  {tri('Avant 29 juin 2023', 'Before 29 June 2023', 'Antes del 29 jun 2023')}
                </button>
                <button
                  type="button"
                  onClick={() => setHarvestBeforeJune2023(false)}
                  className={`rounded-md border px-2.5 py-1.5 text-xs font-semibold ${
                    !harvestBeforeJune2023 ? 'border-emerald-700 bg-emerald-50 text-emerald-900' : 'border-slate-300'
                  }`}
                >
                  {tri('À partir du 29 juin 2023', 'From 29 June 2023', 'Desde el 29 jun 2023')}
                </button>
              </div>
            </div>

            <div className="rounded-lg border border-slate-200 p-3">
              <div className="text-xs font-bold text-slate-700">
                {tri('Date de mise sur le marché UE', 'EU Market Placement Date', 'Fecha de entrada en el mercado UE')}
              </div>
              <select
                value={placedPeriod}
                onChange={(e) => setPlacedPeriod(e.target.value as typeof placedPeriod)}
                className="mt-2 w-full rounded-md border border-slate-300 p-1.5 text-xs"
              >
                <option value="before_dec2026">{tri('Avant 30 déc. 2026', 'Before 30 Dec 2026', 'Antes del 30 dic 2026')}</option>
                <option value="2026_2029">30 Dec 2026 – {eudrRules.deadlines.eutrTransitionalStockEndDate}</option>
                <option value="after_2029">{tri('À partir du 31 déc. 2029', 'From 31 Dec 2029 onwards', 'Desde el 31 dic 2029')}</option>
              </select>
            </div>
          </div>

          <ConsequenceBanner
            variant={transitionalVerdict === 'EUTR' ? 'info' : 'warning'}
            title={
              transitionalVerdict === 'EUTR'
                ? tri('Régime applicable : RBUE (EUTR) jusqu’au 30 déc. 2029', 'Applicable Regime: EUTR (until 30 Dec 2029)', 'Régimen aplicable: RBUE (EUTR) hasta el 30 dic. 2029')
                : tri('Régime applicable : RDUE complet (EUDR)', 'Applicable Regime: Full EUDR', 'Régimen aplicable: EUDR completo')
            }
            body={
              transitionalVerdict === 'EUTR'
                ? tri(
                    `Conservez les preuves datées (tickets d'abattage, connaissement, DAU). Pour réexportation : référence conventionnelle ${eudrRules.deadlines.conventionalTransitionalDdsRefNumber}.`,
                    `Retain dated proof (felling tickets, bill of lading, customs docs). On re-export, use conventional reference ${eudrRules.deadlines.conventionalTransitionalDdsRefNumber}.`,
                    `Conserve pruebas fechadas (partes de corta, B/L, aduana). Al reexportar, use la referencia convencional ${eudrRules.deadlines.conventionalTransitionalDdsRefNumber}.`
                  )
                : tri(
                    'Une DDR électronique complète dans TRACES-NT avec GeoJSON parcellaire est obligatoire.',
                    'A full electronic DDS in TRACES-NT with plot-level GeoJSON is mandatory.',
                    'Es obligatoria una DDD (DDS) electrónica completa en TRACES-NT con GeoJSON por parcela.'
                  )
            }
          />

          <div className="flex items-center justify-between pt-2">
            <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-800">
              <CheckCircle2 className="h-4 w-4" />
              <span>
                {tri('Score Module 2 :', 'Module 2 Score:', 'Puntuación Módulo 2:')} {state.module2.legacyReadinessScore}%
              </span>
            </div>
            <button
              type="button"
              onClick={() => navigate('module_3')}
              className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-4 py-2 text-xs font-bold text-white"
            >
              <span>{tri('Continuer vers Module 3', 'Continue to Module 3', 'Continuar al Módulo 3')}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

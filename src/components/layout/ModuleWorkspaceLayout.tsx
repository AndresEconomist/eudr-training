import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  FileCheck2,
  FileDown,
  FlaskConical,
  ShieldCheck
} from 'lucide-react';
import { useAppState } from '../../state/AppStateContext';
import { useI18n } from '../../i18n/i18n';
import { MODULE_EDITORIAL_META } from '../../rules/moduleMeta';
import { getCountryRule, findSpeciesRule } from '../../rules/rulesLoader';
import { getLocalizedLesson } from '../../content/lessons';
import { LessonReader } from '../learning/LessonReader';
import { LabIntroBanner } from '../learning/LabIntroBanner';
import { generateModuleTechnicalNotePdf } from '../../exports/exportHelpers';
import type { ActiveView } from '../../state/appStateTypes';

interface ModuleWorkspaceLayoutProps {
  moduleId: number;
  children: React.ReactNode;
}

const MODULE_AUDIENCE: Record<number, { fr: string; en: string; es: string }> = {
  1: { fr: 'Tous rôles (Export & UE)', en: 'All Roles (Export & EU)', es: 'Todos los roles (Exportación y UE)' },
  2: { fr: 'Direction & Conformité', en: 'Directors & Compliance', es: 'Dirección y Cumplimiento' },
  3: { fr: 'Direction & Export FOB/DDP', en: 'Directors & FOB/DDP Sales', es: 'Dirección y Ventas FOB/DDP' },
  4: { fr: 'Équipes SIG & Forêt', en: 'GIS & Forestry Teams', es: 'Equipos SIG y Forestales' },
  5: { fr: 'Chefs de scierie & Transit', en: 'Mill & Transit Managers', es: 'Jefes de aserradero y Tránsito' },
  6: { fr: 'Conformité & Export CITES', en: 'Compliance & CITES Export', es: 'Cumplimiento y Exportación CITES' },
  7: { fr: 'Responsables Audit & Risque', en: 'Audit & Risk Leads', es: 'Responsables de Auditoría y Riesgo' },
  8: { fr: 'Coordinateurs Export', en: 'Export Coordinators', es: 'Coordinadores de Exportación' },
  9: { fr: 'Importateurs UE & Vendeurs DDP', en: 'EU Importers & DDP Sellers', es: 'Importadores UE y Vendedores DDP' },
  10: { fr: 'Déclarants TRACES-NT', en: 'TRACES-NT Filers', es: 'Declarantes TRACES-NT' },
  11: { fr: 'Direction & Finance', en: 'Owners & Finance Leads', es: 'Dirección y Finanzas' },
  12: { fr: 'Direction & Certification', en: 'Owners & Certification Leads', es: 'Dirección y Certificación' }
};

export const ModuleWorkspaceLayout: React.FC<ModuleWorkspaceLayoutProps> = ({
  moduleId,
  children
}) => {
  const { state, setState, navigate, preferredModuleMode, clearPreferredModuleMode } = useAppState();
  const { tri, lang, moduleTitle } = useI18n();
  const meta = MODULE_EDITORIAL_META[moduleId];
  const lesson = getLocalizedLesson(moduleId, lang);
  const lessonRead = Boolean(state.lessonsRead?.[moduleId]);
  const [mode, setMode] = useState<'learn' | 'lab'>(
    preferredModuleMode ?? (lessonRead ? 'lab' : 'learn')
  );

  useEffect(() => {
    if (preferredModuleMode) {
      setMode(preferredModuleMode);
      clearPreferredModuleMode();
    } else {
      setMode(state.lessonsRead?.[moduleId] ? 'lab' : 'learn');
    }
  }, [moduleId, preferredModuleMode, clearPreferredModuleMode, state.lessonsRead]);

  const markLessonReadAndOpenLab = () => {
    setState((prev) => ({
      ...prev,
      lessonsRead: { ...prev.lessonsRead, [moduleId]: true }
    }));
    setMode('lab');
  };
  const country = getCountryRule(state.shipmentProfile.countryIso2);
  const species = findSpeciesRule(
    state.shipmentProfile.speciesScientific ?? state.shipmentProfile.speciesCommon
  );

  const slice = state[`module${moduleId}` as keyof typeof state] as
    | { completed?: boolean }
    | undefined;
  const isCompleted = Boolean(slice?.completed);

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      {/* Zone 1: Compact Editorial Module Header Band */}
      <div className={`rounded-2xl border border-[#E2DFD7] bg-white shadow-xs ${mode === 'learn' ? 'p-4 sm:p-5' : 'p-5 sm:p-6'}`}>
        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-bold uppercase tracking-widest text-slate-500">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => navigate('dashboard')}
              className="text-emerald-800 hover:underline"
            >
              {tri('Tableau de bord', 'Dashboard', 'Panel principal')}
            </button>
            <span>/</span>
            <span>
              {tri(
                `Bloc ${meta.block} · Module ${moduleId} sur 12`,
                `Block ${meta.block} · Module ${moduleId} of 12`,
                `Bloque ${meta.block} · Módulo ${moduleId} de 12`
              )}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold normal-case tracking-normal text-emerald-900">
              {tri(
                `Idéal pour : ${MODULE_AUDIENCE[moduleId]?.fr ?? ''}`,
                `Best for: ${MODULE_AUDIENCE[moduleId]?.en ?? ''}`,
                `Ideal para: ${MODULE_AUDIENCE[moduleId]?.es ?? ''}`
              )}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#F6F4EF] px-2.5 py-0.5 text-[11px] font-semibold normal-case tracking-normal text-slate-700">
              <Clock className="h-3 w-3 text-emerald-800" />
              ~{meta.durationMin} min
            </span>
            {isCompleted && (
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-bold normal-case tracking-normal text-emerald-900">
                <CheckCircle2 className="h-3 w-3" />
                {tri('Complété', 'Completed', 'Completado')}
              </span>
            )}
          </div>
        </div>

        <div className="mt-3 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <h1 className="font-editorial text-2xl font-bold tracking-tight text-[#0C291E] sm:text-[28px]">
              {moduleTitle(moduleId)}
            </h1>
            <p className="mt-1.5 text-[15px] leading-relaxed text-slate-600">
              {tri(meta.summaryFr, meta.summaryEn, meta.summaryEs)}
            </p>
          </div>
          <div className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50/70 px-3.5 py-2 text-xs font-semibold text-emerald-950">
            <FileCheck2 className="h-4 w-4 text-emerald-700" />
            <div>
              <div className="text-[10px] font-bold uppercase tracking-wider text-emerald-800">
                {tri('Livrable', 'Deliverable', 'Entregable')}
              </div>
              <div>{tri(meta.deliverableFr, meta.deliverableEn, meta.deliverableEs)}</div>
            </div>
          </div>
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-4">
          <button
            type="button"
            onClick={() => setMode('learn')}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition ${
              mode === 'learn'
                ? 'bg-[#0C291E] text-white shadow-xs'
                : 'border border-[#D8D3C8] bg-[#FBF9F5] text-slate-700 hover:bg-[#EDEAE2]'
            }`}
          >
            <BookOpen className="h-3.5 w-3.5" />
            <span>
              {tri(
                '1. Comprendre (Leçon guidée)',
                '1. Learn (Guided Lesson)',
                '1. Comprende (Lección guiada)'
              )}
            </span>
            {lessonRead && <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />}
          </button>

          <button
            type="button"
            onClick={() => setMode('lab')}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition ${
              mode === 'lab'
                ? 'bg-[#0C291E] text-white shadow-xs'
                : 'border border-[#D8D3C8] bg-[#FBF9F5] text-slate-700 hover:bg-[#EDEAE2]'
            }`}
          >
            <FlaskConical className="h-3.5 w-3.5" />
            <span>
              {tri(
                '2. Pratiquer & Appliquer (Atelier)',
                '2. Practice & Apply (Interactive Lab)',
                '2. Practica y aplica (Taller)'
              )}
            </span>
            {isCompleted && <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />}
          </button>

          <button
            type="button"
            onClick={() => generateModuleTechnicalNotePdf(moduleTitle(moduleId), lesson, lang)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-800/25 bg-emerald-50/70 px-3.5 py-2 text-xs font-bold text-[#0C291E] transition hover:bg-emerald-100 sm:ml-auto"
          >
            <FileDown className="h-3.5 w-3.5 text-emerald-800" />
            <span>{tri('Note technique (PDF)', 'Technical Note (PDF)', 'Nota técnica (PDF)')}</span>
          </button>
        </div>
      </div>

      {/* Zone 3: Asymmetric 8 / 4 Workspace (or full 12 only when in wide Lab mode) */}
      <div className={meta.wideLayout && mode === 'lab' ? 'space-y-6' : 'grid gap-6 lg:grid-cols-12'}>
        <div className={meta.wideLayout && mode === 'lab' ? '' : 'min-w-0 lg:col-span-8'}>
          {mode === 'learn' ? (
            <LessonReader
              key={moduleId}
              lesson={lesson}
              onCompleteLessonAndGoToLab={markLessonReadAndOpenLab}
            />
          ) : (
            <div className="space-y-4">
              <LabIntroBanner key={moduleId} moduleId={moduleId} />
              {children}
            </div>
          )}
        </div>

        {/* Sticky Context Side Rail */}
        <aside
          className={
            meta.wideLayout && mode === 'lab'
              ? 'grid gap-4 sm:grid-cols-2'
              : 'space-y-4 lg:col-span-4 lg:self-start lg:sticky lg:top-20'
          }
        >
          {/* Active Shipment Dossier Card */}
          <div className="rounded-2xl border border-[#E2DFD7] bg-white p-4 shadow-xs">
            <div className="text-[11px] font-bold uppercase tracking-widest text-slate-500">
              {tri('Dossier Lot Actif', 'Active Shipment Context', 'Expediente de Lote Activo')}
            </div>
            {state.shipmentProfile.initialized && country ? (
              <dl className="mt-3 space-y-2 text-xs">
                <div className="flex justify-between gap-2 border-b border-slate-100 pb-1.5">
                  <dt className="text-slate-500">{tri('Pays / Risque', 'Origin / Tier', 'País / Riesgo')}</dt>
                  <dd className="font-bold text-slate-900">
                    {lang === 'fr' ? country.nameFr : lang === 'es' ? (country.nameEs ?? country.name) : country.name} ·{' '}
                    <span
                      className={
                        country.riskTier === 'LOW_RISK' ? 'text-emerald-700' : 'text-amber-700'
                      }
                    >
                      {country.riskTier === 'LOW_RISK'
                        ? tri('Faible', 'Low', 'Bajo')
                        : tri('Standard', 'Standard', 'Estándar')}
                    </span>
                  </dd>
                </div>
                <div className="flex justify-between gap-2 border-b border-slate-100 pb-1.5">
                  <dt className="text-slate-500">{tri('Essence', 'Species', 'Especie')}</dt>
                  <dd className="font-semibold text-slate-900">
                    {state.shipmentProfile.speciesCommon ?? '—'}
                    {species?.status === 'LISTED' && (
                      <span className="ml-1.5 rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-bold text-amber-900">
                        CITES II
                      </span>
                    )}
                  </dd>
                </div>
                <div className="flex justify-between gap-2 border-b border-slate-100 pb-1.5">
                  <dt className="text-slate-500">{tri('Produit SH', 'HS Code', 'Código SA')}</dt>
                  <dd className="font-semibold text-slate-900">
                    {tri('SH', 'HS', 'SA')} {state.shipmentProfile.hsCode ?? '—'}
                  </dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-slate-500">{tri('Rôle RDUE', 'EUDR Role', 'Rol EUDR')}</dt>
                  <dd className="font-semibold text-slate-900">
                    {state.module3.obligations.requiresTracesAccount
                      ? tri('Déposant DDR', 'DDS Filer', 'Declarante DDD (DDS)')
                      : tri('Fournisseur de dossier acheteur', 'Data Pack Supplier', 'Proveedor de paquete de datos')}
                  </dd>
                </div>
              </dl>
            ) : (
              <div className="mt-2.5 text-xs text-slate-600">
                <p>
                  {tri(
                    'Complétez le Module 1 (< 60 s) pour préremplir automatiquement tous les modules.',
                    'Complete Module 1 (<60s) to auto-fill your origin, species, and role across all modules.',
                    'Complete el Módulo 1 (< 60 s) para rellenar automáticamente su país, especie y rol en todos los módulos.'
                  )}
                </p>
                {moduleId !== 1 && (
                  <button
                    type="button"
                    onClick={() => navigate('module_1')}
                    className="mt-2.5 font-bold text-emerald-800 hover:underline"
                  >
                    {tri('Initialiser Module 1 →', 'Initialize Module 1 →', 'Iniciar Módulo 1 →')}
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Non-Negotiable Module Guardrail */}
          <div className="rounded-2xl border border-[#0C291E]/15 bg-[#0C291E] p-4 text-white shadow-xs">
            <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-emerald-300">
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>
                {tri('Règle Clé à Retenir', 'Key Regulatory Guardrail', 'Regla Clave a Recordar')}
              </span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-emerald-50">
              {tri(meta.guardrailFr, meta.guardrailEn, meta.guardrailEs)}
            </p>
          </div>
        </aside>
      </div>

      {/* Zone 4: Seamless Module-to-Module Footer Navigation */}
      <div className="flex items-center justify-between border-t border-[#E2DFD7] pt-4">
        <button
          type="button"
          onClick={() =>
            navigate(moduleId > 1 ? (`module_${moduleId - 1}` as ActiveView) : 'dashboard')
          }
          className="inline-flex items-center gap-1.5 rounded-lg border border-[#D8D3C8] bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-[#EDEAE2]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>
            {moduleId > 1
              ? tri(`Module ${moduleId - 1}`, `Module ${moduleId - 1}`, `Módulo ${moduleId - 1}`)
              : tri('Tableau de bord', 'Dashboard', 'Panel principal')}
          </span>
        </button>

        <button
          type="button"
          onClick={() =>
            navigate(moduleId < 12 ? (`module_${moduleId + 1}` as ActiveView) : 'drills')
          }
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#0C291E] px-4 py-2 text-xs font-bold text-white hover:bg-emerald-900"
        >
          <span>
            {moduleId < 12
              ? tri(`Module ${moduleId + 1}`, `Module ${moduleId + 1}`, `Módulo ${moduleId + 1}`)
              : tri('Exercices 60s', '60s Drills', 'Ejercicios 60s')}
          </span>
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
};

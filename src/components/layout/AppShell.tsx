import React, { useEffect, useState } from 'react';
import {
  BookOpen,
  BookOpenCheck,
  CheckCircle2,
  Compass,
  Globe,
  LayoutDashboard,
  Menu,
  RotateCcw,
  Trees,
  Wifi,
  WifiOff,
  X,
  Zap
} from 'lucide-react';
import { useAppState } from '../../state/AppStateContext';
import { useI18n } from '../../i18n/i18n';
import { eudrRules, getCountryRule } from '../../rules/rulesLoader';
import { getNextPrioritizedDrill } from '../../rules/validators/drillScheduler';
import { GlossaryDrawer } from '../common/GlossaryDrawer';
import { LegalDisclaimerModal } from '../legal/LegalDisclaimerModal';
import type { ActiveView } from '../../state/appStateTypes';

export const AppShell: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { state, navigate, setLanguage, toggleLowBandwidth, resetAll } = useAppState();
  const { lang, t, moduleTitle, tri } = useI18n();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [glossaryOpen, setGlossaryOpen] = useState(false);
  const [disclaimerOpen, setDisclaimerOpen] = useState(false);
  const [glossaryQuery, setGlossaryQuery] = useState('');
  const [isOnline, setIsOnline] = useState(
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );

  useEffect(() => {
    const on = () => setIsOnline(true);
    const off = () => setIsOnline(false);
    const onOpenGlossary = (e: Event) => {
      const detail = (e as CustomEvent<{ term?: string }>).detail;
      setGlossaryQuery(detail?.term ?? '');
      setGlossaryOpen(true);
    };
    window.addEventListener('online', on);
    window.addEventListener('offline', off);
    window.addEventListener('eudr:open-glossary', onOpenGlossary);
    return () => {
      window.removeEventListener('online', on);
      window.removeEventListener('offline', off);
      window.removeEventListener('eudr:open-glossary', onOpenGlossary);
    };
  }, []);

  const country = getCountryRule(state.shipmentProfile.countryIso2);
  const nextDrill = getNextPrioritizedDrill(state.tool7.drillQueue);
  const isDashboard = state.preferences.activeView === 'dashboard';

  const blocks = [
    { label: t('block1'), ids: [1, 2, 3] },
    { label: t('block2'), ids: [4, 5] },
    { label: t('block3'), ids: [6, 7, 8] },
    { label: t('block4'), ids: [9, 10, 11, 12] }
  ];

  const isModuleDone = (id: number): boolean => {
    const key = `module${id}` as keyof typeof state;
    const slice = state[key] as { completed?: boolean } | undefined;
    return Boolean(slice?.completed);
  };

  return (
    <div className="min-h-screen bg-[#F6F4EF] text-slate-900">
      {/* Slim 60px Editorial Utility Header */}
      <header className="sticky top-0 z-30 border-b border-emerald-950/15 bg-[#0C291E] text-white shadow-sm">
        <div className="mx-auto flex h-15 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setDrawerOpen((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-700/70 bg-emerald-900/50 px-2.5 py-1.5 text-xs font-semibold text-emerald-100 hover:bg-emerald-800"
              aria-label="Toggle curriculum menu"
            >
              {drawerOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              <span className="hidden sm:inline">{tri('12 Modules', '12 Modules', '12 Módulos')}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                navigate('dashboard');
                setDrawerOpen(false);
              }}
              className="flex items-center gap-2.5 text-left"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-800/80 ring-1 ring-emerald-500/40">
                <Trees className="h-4.5 w-4.5 text-emerald-300" />
              </div>
              <div>
                <div className="font-editorial truncate max-w-[105px] text-xs font-bold tracking-tight text-white sm:max-w-none sm:text-sm">
                  {t('appTitle')}
                </div>
                <div className="hidden text-[11px] text-emerald-200/80 sm:block">
                  {t('appSubtitle')}
                </div>
              </div>
            </button>
          </div>

          {/* Active Shipment Pill (Only shown once initialized — zero noise on first visit) */}
          {country && (
            <div className="hidden items-center gap-2 rounded-full border border-emerald-700/80 bg-emerald-900/60 px-3 py-1 text-xs md:flex">
              <span className="font-bold text-emerald-300">{country.iso2}</span>
              <span className="text-emerald-50">
                {lang === 'fr' ? country.nameFr : lang === 'es' ? (country.nameEs ?? country.name) : country.name}
              </span>
              <span
                className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                  country.riskTier === 'LOW_RISK'
                    ? 'bg-emerald-600 text-white'
                    : 'bg-amber-400 text-slate-950'
                }`}
              >
                {country.riskTier === 'LOW_RISK'
                  ? tri('Faible Risque', 'Low Risk', 'Riesgo Bajo')
                  : tri('Risque Standard', 'Standard Risk', 'Riesgo Estándar')}
              </span>
              {state.shipmentProfile.speciesCommon && (
                <span className="text-emerald-200">• {state.shipmentProfile.speciesCommon}</span>
              )}
            </div>
          )}

          {/* Right Utility Controls */}
          <div className="flex items-center gap-1.5">
            {!isDashboard && (
              <button
                type="button"
                onClick={() => navigate('dashboard')}
                className="hidden items-center gap-1.5 rounded-lg border border-emerald-700/70 bg-emerald-900/50 px-2.5 py-1.5 text-xs font-medium text-emerald-100 hover:bg-emerald-800 sm:inline-flex"
              >
                <LayoutDashboard className="h-3.5 w-3.5" />
                <span>{t('navDashboard')}</span>
              </button>
            )}

            {nextDrill && (
              <button
                type="button"
                onClick={() => navigate('drills')}
                className="inline-flex items-center gap-1 rounded-lg bg-amber-400 px-2.5 py-1.5 text-xs font-bold text-slate-950 hover:bg-amber-300"
              >
                <Zap className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">{t('navDrills')}</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => setGlossaryOpen(true)}
              title={tri(
                'Ouvrir le lexique RDUE en langage clair',
                'Open plain-language EUDR glossary',
                'Abrir glosario EUDR en lenguaje claro'
              )}
              className="inline-flex items-center gap-1 rounded-lg border border-emerald-700/80 bg-emerald-900/70 px-2.5 py-1.5 text-xs font-bold text-emerald-100 hover:bg-emerald-800"
            >
              <BookOpenCheck className="h-3.5 w-3.5 text-emerald-300" />
              <span className="hidden md:inline">{tri('Lexique', 'Glossary', 'Glosario')}</span>
            </button>

            <button
              type="button"
              onClick={toggleLowBandwidth}
              title={state.preferences.lowBandwidthMode ? t('lowBandwidthOn') : t('lowBandwidthOff')}
              className={`hidden sm:inline-flex items-center gap-1 rounded-lg border px-2 py-1.5 text-xs font-medium ${
                state.preferences.lowBandwidthMode
                  ? 'border-emerald-500/60 bg-emerald-900/80 text-emerald-100'
                  : 'border-slate-500 bg-slate-800 text-slate-100'
              }`}
            >
              <Compass className="h-3.5 w-3.5" />
              <span className="hidden xl:inline">
                {state.preferences.lowBandwidthMode ? t('lowBandwidthOn') : t('lowBandwidthOff')}
              </span>
            </button>

            <div
              role="group"
              aria-label={tri('Choisir la langue', 'Select language', 'Seleccionar idioma')}
              className="inline-flex items-center rounded-lg border border-emerald-700/80 bg-emerald-950/60 p-0.5 text-[11px] font-bold"
            >
              <Globe className="mx-1 hidden h-3.5 w-3.5 text-emerald-300 sm:block" />
              {(['fr', 'en', 'es'] as const).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLanguage(code)}
                  aria-pressed={lang === code}
                  className={`rounded-md px-1.5 py-1 uppercase transition ${
                    lang === code
                      ? 'bg-emerald-400 text-[#0C291E]'
                      : 'text-emerald-100 hover:bg-emerald-800/70'
                  }`}
                >
                  {code.toUpperCase()}
                </button>
              ))}
            </div>

            <span
              className={`inline-flex items-center gap-1 rounded-lg px-2 py-1.5 text-[11px] font-medium ${
                isOnline ? 'bg-emerald-900/60 text-emerald-200' : 'bg-amber-600 text-white'
              }`}
            >
              {isOnline ? <Wifi className="h-3.5 w-3.5" /> : <WifiOff className="h-3.5 w-3.5" />}
              <span className="hidden sm:inline">
                {isOnline ? t('onlineBadge') : t('offlineBadge')}
              </span>
            </span>
          </div>
        </div>
      </header>

      <div className="mx-auto flex max-w-7xl">
        {drawerOpen && (
          <div
            className="fixed inset-0 z-30 bg-slate-950/40"
            onClick={() => setDrawerOpen(false)}
            aria-hidden="true"
          />
        )}
        {/* On-demand Slide-Out Curriculum Drawer (Calm focus on desktop & mobile) */}
        <aside
          className={`${
            drawerOpen ? 'fixed inset-y-0 left-0 z-40 w-76 overflow-y-auto pt-18 shadow-2xl' : 'hidden'
          } shrink-0 border-r border-[#E2DFD7] bg-[#FBF9F5] p-3.5`}
        >
          <div className="space-y-4">
            <div className="space-y-1">
              <button
                type="button"
                onClick={() => {
                  navigate('dashboard');
                  setDrawerOpen(false);
                }}
                className={`flex w-full items-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold ${
                  isDashboard
                    ? 'bg-[#0C291E] text-white'
                    : 'text-slate-700 hover:bg-[#EDEAE2]'
                }`}
              >
                <LayoutDashboard className="h-4 w-4" />
                <span>{t('navDashboard')}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  navigate('drills');
                  setDrawerOpen(false);
                }}
                className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-xs font-semibold ${
                  state.preferences.activeView === 'drills'
                    ? 'bg-amber-400 text-slate-950'
                    : 'text-slate-700 hover:bg-[#EDEAE2]'
                }`}
              >
                <span className="flex items-center gap-2">
                  <Zap className="h-4 w-4" />
                  <span>{t('navDrills')}</span>
                </span>
                <span className="rounded-full bg-slate-200 px-2 py-0.5 text-[10px] text-slate-800">
                  {state.tool7.retentionStats.drillsCompleted}
                </span>
              </button>
            </div>

            {blocks.map((blk, bIdx) => (
              <div key={blk.label}>
                <div className="mb-1.5 flex items-center gap-1.5 px-2 text-[10px] font-bold uppercase tracking-widest text-slate-500">
                  <BookOpen className="h-3 w-3" />
                  <span>0{bIdx + 1} · {blk.label}</span>
                </div>
                <div className="space-y-0.5">
                  {blk.ids.map((id) => {
                    const view = `module_${id}` as ActiveView;
                    const active = state.preferences.activeView === view;
                    const done = isModuleDone(id);
                    return (
                      <button
                        key={id}
                        type="button"
                        onClick={() => {
                          navigate(view);
                          setDrawerOpen(false);
                        }}
                        className={`flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left text-xs font-medium transition ${
                          active
                            ? 'bg-emerald-900/10 font-semibold text-[#0C291E] ring-1 ring-emerald-800/40'
                            : 'text-slate-700 hover:bg-[#EDEAE2]'
                        }`}
                      >
                        <span className="truncate">{moduleTitle(id)}</span>
                        {done && <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-700" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}

            <div className="border-t border-[#E2DFD7] pt-3">
              <button
                type="button"
                onClick={() => {
                  resetAll();
                  setDrawerOpen(false);
                }}
                className="flex w-full items-center gap-2 rounded-lg px-3 py-1.5 text-xs text-slate-500 hover:bg-red-50 hover:text-red-700"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>{t('resetProgress')}</span>
              </button>
            </div>
          </div>
        </aside>

        {/* Main Content Canvas */}
        <main className="min-w-0 flex-1 px-4 py-6 sm:px-8 sm:py-8">
          {children}

          <footer className="mx-auto mt-10 max-w-6xl border-t border-[#DDD8CC] pt-5 pb-4 text-xs text-slate-600">
            {/* Row 1: Credit + Last Updated + Meet the Team */}
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <strong className="font-bold text-[#0C291E]">
                {tri(
                  'Préparé par une équipe du Groupe de la Banque mondiale · Financé par le Fonds fiduciaire Umbrella Facility for Trade',
                  'Prepared by a team from the World Bank Group · Financed by the Umbrella Facility for Trade Trust Fund',
                  'Preparado por un equipo del Grupo Banco Mundial · Financiado por el Fondo Fiduciario Umbrella Facility for Trade'
                )}
              </strong>
              <div className="flex flex-wrap items-center gap-4 text-xs">
                <span className="text-slate-500">
                  {tri('Dernière mise à jour :', 'Last updated:', 'Última actualización:')}{' '}
                  {eudrRules.lastUpdated}
                </span>
                <button
                  type="button"
                  onClick={() => navigate('team')}
                  className="font-bold text-[#0C291E] underline decoration-emerald-700/40 underline-offset-2 transition hover:text-emerald-800"
                >
                  {tri('Découvrir l’équipe →', 'Meet the Team →', 'Conoce al equipo →')}
                </button>
              </div>
            </div>

            {/* Row 2: Prototype Disclaimer + Read Full Legal Disclaimer */}
            <div className="mt-3 flex flex-col items-start gap-1.5 border-t border-[#E6E2D8] pt-3 text-[11px] leading-relaxed text-slate-500">
              <span>
                {tri(
                  'Prototype & Avertissement (travail en cours) : Ce site web est un prototype expérimental développé uniquement à des fins d’information et de formation et ne doit pas être utilisé pour la prise de décision.',
                  'Prototype & Disclaimer (Work in Progress): This website is an experimental prototype developed for informational and educational purposes only and must not be used for decision-making.',
                  'Prototipo y Aviso legal (en desarrollo): Este sitio web es un prototipo experimental desarrollado únicamente con fines informativos y educativos y no debe utilizarse para la toma de decisiones.'
                )}
              </span>
              <button
                type="button"
                onClick={() => setDisclaimerOpen(true)}
                className="font-bold text-[#0C291E] underline decoration-emerald-700/40 underline-offset-2 transition hover:text-emerald-800"
              >
                {tri(
                  'Lire l’intégralité des mentions légales →',
                  'Read Full Legal Disclaimer →',
                  'Leer el aviso legal completo →'
                )}
              </button>
            </div>
          </footer>
        </main>
      </div>
      <LegalDisclaimerModal open={disclaimerOpen} onClose={() => setDisclaimerOpen(false)} />

      <GlossaryDrawer
        open={glossaryOpen}
        initialQuery={glossaryQuery}
        onClose={() => {
          setGlossaryOpen(false);
          setGlossaryQuery('');
        }}
      />
    </div>
  );
};

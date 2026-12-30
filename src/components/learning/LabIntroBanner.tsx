import React, { useState } from 'react';
import { CheckCircle2, ChevronDown, ChevronUp, Compass, ListChecks } from 'lucide-react';
import { useI18n } from '../../i18n/i18n';
import { LAB_INTROS } from '../../content/labIntros';

interface LabIntroBannerProps {
  moduleId: number;
}

export const LabIntroBanner: React.FC<LabIntroBannerProps> = ({ moduleId }) => {
  const { tri, lang } = useI18n();
  const [open, setOpen] = useState(true);
  const intro = LAB_INTROS[moduleId];

  if (!intro) return null;

  const context =
    lang === 'fr' ? intro.contextFr : lang === 'es' ? intro.contextEs : intro.contextEn;
  const goals = lang === 'fr' ? intro.goalsFr : lang === 'es' ? intro.goalsEs : intro.goalsEn;
  const steps = lang === 'fr' ? intro.stepsFr : lang === 'es' ? intro.stepsEs : intro.stepsEn;

  return (
    <div className="rounded-2xl border border-emerald-900/15 bg-emerald-50/75 px-4 py-3.5 sm:px-5">
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          className="flex items-center gap-2 text-left text-[11px] font-bold uppercase tracking-widest text-emerald-900"
        >
          <Compass className="h-4 w-4 shrink-0 text-emerald-800" />
          <span>
            {tri(
              'Atelier pratique : contexte, objectifs & mode d’emploi',
              'Interactive Lab Brief: Context, Goals & What to Do',
              'Guía del taller: contexto, objetivos e instrucciones'
            )}
          </span>
          {open ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
        </button>
        <span className="shrink-0 rounded-full bg-white/80 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-emerald-900 ring-1 ring-emerald-900/10">
          {tri('3 étapes', '3 Steps', '3 pasos')}
        </span>
      </div>

      {open && (
        <div className="mt-2.5 space-y-3 border-t border-emerald-900/10 pt-3">
          <p className="text-sm leading-relaxed text-emerald-950">{context}</p>

          <div className="grid gap-3 md:grid-cols-2">
            {/* Goals */}
            <div className="rounded-xl border border-emerald-900/10 bg-white/75 p-3">
              <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-emerald-800">
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-700" />
                <span>{tri('Vos objectifs', 'Your Goals', 'Tus objetivos')}</span>
              </div>
              <ul className="mt-2 space-y-1.5 text-xs leading-snug text-slate-800">
                {goals.map((g, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-700" />
                    <span>{g}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Instructions */}
            <div className="rounded-xl border border-emerald-900/10 bg-white/75 p-3">
              <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-emerald-800">
                <ListChecks className="h-3.5 w-3.5 shrink-0 text-emerald-700" />
                <span>
                  {tri('Ce que vous devez faire', 'What to Do', 'Qué debes hacer')}
                </span>
              </div>
              <ol className="mt-2 space-y-1.5 text-xs leading-snug text-slate-800">
                {steps.map((s, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#0C291E] text-[10px] font-bold text-white">
                      {i + 1}
                    </span>
                    <span>{s}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

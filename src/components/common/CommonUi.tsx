import React, { useState } from 'react';
import { AlertTriangle, BookOpen, Check, CheckCircle2, Info, Lock, XCircle } from 'lucide-react';
import type { ConfidenceLevel } from '../../state/appStateTypes';
import { useI18n } from '../../i18n/i18n';

export const LegalTooltip: React.FC<{ citation: string; detail?: string }> = ({
  citation,
  detail
}) => {
  const [open, setOpen] = useState(false);
  const { t } = useI18n();
  return (
    <span className="relative inline-block align-middle">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="inline-flex items-center gap-1 rounded-full border border-[#D8D3C8] bg-[#F6F4EF] px-2.5 py-0.5 text-[11px] font-semibold text-slate-700 transition hover:bg-[#EDEAE2]"
      >
        <BookOpen className="h-3 w-3 text-emerald-800" />
        <span>{t('legalRef')}</span>
      </button>
      {open && (
        <div className="mt-1.5 rounded-lg border border-[#D8D3C8] bg-white p-3 text-xs text-slate-700 shadow-lg">
          <div className="font-bold text-[#0C291E]">{citation}</div>
          {detail && <div className="mt-1 leading-relaxed text-slate-600">{detail}</div>}
        </div>
      )}
    </span>
  );
};

export const FadedStepBar: React.FC<{
  activeStep: 1 | 2 | 3;
  maxUnlockedStep: number;
  onSelectStep: (step: 1 | 2 | 3) => void;
}> = ({ activeStep, maxUnlockedStep, onSelectStep }) => {
  const { tri } = useI18n();
  const steps: Array<{ num: 1 | 2 | 3; label: string; sub: string }> = [
    {
      num: 1,
      label: tri('Observer', 'Observe', 'Observar'),
      sub: tri('Exemple résolu CEMAC', 'Solved CEMAC Example', 'Ejemplo resuelto CEMAC')
    },
    {
      num: 2,
      label: tri('Corriger', 'Diagnose & Fix', 'Corregir'),
      sub: tri('Défi guidé', 'Guided Challenge', 'Desafío guiado')
    },
    {
      num: 3,
      label: tri('Appliquer', 'Apply Live', 'Aplicar'),
      sub: tri('Votre expédition', 'Your Shipment', 'Su envío')
    }
  ];

  return (
    <div className="mb-5 rounded-xl border border-[#E2DFD7] bg-white p-2 shadow-xs">
      <div className="grid grid-cols-3 gap-2">
        {steps.map((s) => {
          const unlocked = s.num <= maxUnlockedStep || s.num === 1;
          const active = activeStep === s.num;
          const done = s.num < activeStep;
          return (
            <button
              key={s.num}
              type="button"
              disabled={!unlocked}
              onClick={() => unlocked && onSelectStep(s.num)}
              className={`flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-left transition ${
                active
                  ? 'bg-[#0C291E] text-white shadow-xs'
                  : unlocked
                    ? 'bg-[#F6F4EF] text-slate-800 hover:bg-[#EDEAE2]'
                    : 'cursor-not-allowed bg-slate-50 text-slate-400'
              }`}
            >
              <span
                className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                  active
                    ? 'bg-emerald-400 text-[#0C291E]'
                    : done
                      ? 'bg-emerald-700 text-white'
                      : unlocked
                        ? 'bg-white text-slate-700 ring-1 ring-slate-300'
                        : 'bg-slate-200 text-slate-400'
                }`}
              >
                {done ? <Check className="h-3.5 w-3.5" /> : !unlocked ? <Lock className="h-3 w-3" /> : s.num}
              </span>
              <div className="min-w-0">
                <div className="truncate text-xs font-bold">{s.label}</div>
                <div
                  className={`hidden truncate text-[11px] sm:block ${
                    active ? 'text-emerald-200' : 'text-slate-500'
                  }`}
                >
                  {s.sub}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export const ConfidenceSelector: React.FC<{
  value: ConfidenceLevel | null;
  onChange: (c: ConfidenceLevel) => void;
}> = ({ value, onChange }) => {
  const { t } = useI18n();
  const options: Array<{ id: ConfidenceLevel; label: string }> = [
    { id: 'GUESSING', label: t('confGuessing') },
    { id: 'SOMEWHAT', label: t('confSomewhat') },
    { id: 'CERTAIN', label: t('confCertain') }
  ];

  return (
    <div className="rounded-xl border border-[#E2DFD7] bg-[#FBF9F5] p-4">
      <div className="mb-2.5 text-xs font-bold uppercase tracking-wider text-slate-600">
        {t('confidencePrompt')}
      </div>
      <div className="flex flex-wrap gap-2">
        {options.map((opt) => (
          <button
            key={opt.id}
            type="button"
            onClick={() => onChange(opt.id)}
            className={`rounded-lg border px-3.5 py-2 text-xs font-semibold transition ${
              value === opt.id
                ? 'border-amber-600 bg-amber-100 text-amber-950 ring-1 ring-amber-500'
                : 'border-[#D8D3C8] bg-white text-slate-700 hover:bg-[#EDEAE2]'
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  );
};

export const ConsequenceBanner: React.FC<{
  variant: 'success' | 'warning' | 'danger' | 'info';
  title: string;
  body: string;
  citation?: string;
}> = ({ variant, title, body, citation }) => {
  const styles = {
    success: 'border-emerald-300 bg-emerald-50/90 text-emerald-950',
    warning: 'border-amber-300 bg-amber-50/90 text-amber-950',
    danger: 'border-red-300 bg-red-50/90 text-red-950',
    info: 'border-sky-300 bg-sky-50/90 text-sky-950'
  }[variant];

  const Icon = {
    success: CheckCircle2,
    warning: AlertTriangle,
    danger: XCircle,
    info: Info
  }[variant];

  return (
    <div className={`rounded-xl border p-4 text-sm ${styles}`}>
      <div className="flex items-start gap-3">
        <Icon className="mt-0.5 h-5 w-5 shrink-0" />
        <div className="flex-1">
          <div className="text-sm font-bold leading-snug">
            {title} {citation && <LegalTooltip citation={citation} />}
          </div>
          <p className="mt-1.5 text-[13px] leading-relaxed">{body}</p>
        </div>
      </div>
    </div>
  );
};

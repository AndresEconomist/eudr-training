import React, { useState } from 'react';
import { ArrowRight, ExternalLink, Share2, ShieldAlert, Zap } from 'lucide-react';
import { useAppState } from '../../state/AppStateContext';
import { useI18n } from '../../i18n/i18n';
import { eudrDrills, interpolateRuleTokens } from '../../rules/rulesLoader';
import { evaluateDrillAttempt, getNextPrioritizedDrill } from '../../rules/validators/drillScheduler';
import { ConfidenceSelector, ConsequenceBanner } from '../../components/common/CommonUi';
import type { ActiveView, ConfidenceLevel } from '../../state/appStateTypes';

export const Tool7DrillsView: React.FC = () => {
  const { state, setState, navigate } = useAppState();
  const { bi, tri, lang } = useI18n();

  const urlDrillId =
    typeof window !== 'undefined'
      ? new URLSearchParams(window.location.search).get('drillId')
      : null;

  const prioritized = getNextPrioritizedDrill(state.tool7.drillQueue);
  const [manualDrillId, setManualDrillId] = useState<string | null>(urlDrillId);

  const activeDrillId = manualDrillId ?? prioritized?.drillId ?? eudrDrills[0].drillId;
  const activeDef = eudrDrills.find((d) => d.drillId === activeDrillId) ?? eudrDrills[0];
  const activeQueueItem =
    state.tool7.drillQueue.find((q) => q.drillId === activeDef.drillId) ?? state.tool7.drillQueue[0];

  const [selectedOpt, setSelectedOpt] = useState<string | null>(null);
  const [confidence, setConfidence] = useState<ConfidenceLevel | null>(null);
  const [outcome, setOutcome] = useState<{
    isCorrect: boolean;
    isBlindSpot: boolean;
    nextIntervalDays: number;
    status: string;
  } | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);

  const submitAnswer = () => {
    if (!selectedOpt || !confidence) return;
    const chosen = activeDef.options.find((o) => o.id === selectedOpt);
    const isCorrect = Boolean(chosen?.isCorrect);
    const result = evaluateDrillAttempt(activeQueueItem, isCorrect, confidence);

    setState((prev) => ({
      ...prev,
      tool7: {
        drillQueue: prev.tool7.drillQueue.map((q) =>
          q.drillId === activeDef.drillId ? result.updatedItem : q
        ),
        retentionStats: {
          drillsCompleted: prev.tool7.retentionStats.drillsCompleted + 1,
          blindSpotsCleared:
            prev.tool7.retentionStats.blindSpotsCleared + (result.blindSpotCleared ? 1 : 0),
          streakDays: Math.max(1, prev.tool7.retentionStats.streakDays),
          lastDrillDate: new Date().toISOString().slice(0, 10)
        }
      }
    }));

    setOutcome({
      isCorrect,
      isBlindSpot: result.isBlindSpot,
      nextIntervalDays: result.updatedItem.intervalDays,
      status: result.updatedItem.status
    });
  };

  const selectNextDrill = (drillId: string) => {
    setManualDrillId(drillId);
    setSelectedOpt(null);
    setConfidence(null);
    setOutcome(null);
  };

  const shareUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}${window.location.pathname}?drillId=${activeDef.drillId}&lang=${lang}`
      : `?drillId=${activeDef.drillId}&lang=${lang}`;

  const copyShareLink = () => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(shareUrl).catch(() => {});
    }
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <div>
          <h1 className="flex items-center gap-2 text-lg font-bold text-slate-900">
            <Zap className="h-5 w-5 text-amber-500" />
            <span>
              {tri(
                'Révision Post-Leçon — Cas de Décision 60s (Outil 7)',
                'Post-Lesson Knowledge Review — 60s Decision Cases (Tool 7)',
                'Repaso Post-Lección — Casos de Decisión 60s (Herramienta 7)'
              )}
            </span>
          </h1>
          <p className="text-xs text-slate-600">
            {tri(
              'Ces cas pratiques renforcent ce que vous avez appris dans les leçons (rappels Jour 1 / 3 / 14 / 30).',
              'These scenario reviews reinforce what you learned in the module lessons (Day 1 / 3 / 14 / 30 intervals).',
              'Estos casos prácticos refuerzan lo aprendido en las lecciones (repasos Día 1 / 3 / 14 / 30).'
            )}
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs">
          <span className="rounded-full bg-emerald-100 px-3 py-1 font-bold text-emerald-900">
            {state.tool7.retentionStats.drillsCompleted} {tri('complétés', 'completed', 'completados')}
          </span>
          <button
            type="button"
            onClick={copyShareLink}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-semibold text-slate-700 hover:bg-slate-50"
          >
            <Share2 className="h-3.5 w-3.5" />
            <span>{copiedLink ? tri('Lien copié !', 'Copied!', '¡Enlace copiado!') : tri('Lien WhatsApp', 'WhatsApp Link', 'Enlace WhatsApp')}</span>
          </button>
        </div>
      </div>

      {/* Active Drill Card */}
      <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
          <span className="font-bold text-emerald-800">
            {tri('Module', 'Module', 'Módulo')} {activeDef.moduleId} · {tri(activeDef.topicFr ?? activeDef.drillId, activeDef.topicEn ?? activeDef.drillId, activeDef.topicEs ?? activeDef.topicEn ?? activeDef.drillId)}
          </span>
          <span>{tri('Référence :', 'Source:', 'Referencia:')} {activeDef.sourceRef}</span>
        </div>

        <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 text-sm font-medium text-slate-900">
          {interpolateRuleTokens(tri(activeDef.promptFr, activeDef.promptEn, activeDef.promptEs ?? activeDef.promptEn))}
        </div>

        <div className="space-y-2">
          {activeDef.options.map((opt) => (
            <button
              key={opt.id}
              type="button"
              disabled={Boolean(outcome)}
              onClick={() => setSelectedOpt(opt.id)}
              className={`w-full rounded-lg border p-3 text-left text-xs font-medium transition ${
                selectedOpt === opt.id
                  ? 'border-emerald-700 bg-emerald-50 font-semibold text-emerald-950'
                  : 'border-slate-200 bg-white hover:bg-slate-50'
              }`}
            >
              <strong>{opt.id}. </strong>
              {interpolateRuleTokens(tri(opt.labelFr, opt.labelEn, opt.labelEs ?? opt.labelEn))}
            </button>
          ))}
        </div>

        {!outcome && <ConfidenceSelector value={confidence} onChange={setConfidence} />}

        {!outcome ? (
          <div className="flex justify-end">
            <button
              type="button"
              disabled={!selectedOpt || !confidence}
              onClick={submitAnswer}
              className="rounded-lg bg-emerald-700 px-4 py-2 text-xs font-bold text-white disabled:opacity-40"
            >
              {tri('Valider ma décision', 'Submit Decision', 'Validar mi decisión')}
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {outcome.isBlindSpot && (
              <div className="flex items-center gap-2 rounded-lg border-2 border-red-400 bg-red-50 p-3 text-xs font-bold text-red-950">
                <ShieldAlert className="h-4 w-4 shrink-0" />
                <span>
                  {tri(
                    'Alerte Angle Mort Haute Confiance : Réinitialisé à Jour 1 avec priorité élevée.',
                    'High-Confidence Trap Alert: Reset to Day 1 with elevated priority.',
                    'Alerta de Punto Ciego con Alta Confianza: Reiniciado al Día 1 con prioridad alta.'
                  )}
                </span>
              </div>
            )}

            <ConsequenceBanner
              variant={outcome.isCorrect ? 'success' : 'danger'}
              title={
                outcome.isCorrect
                  ? tri(
                      `Exact ! Prochain rappel : ${outcome.status === 'MASTERED' ? 'MAÎTRISÉ' : `Jour ${outcome.nextIntervalDays}`}`,
                      `Correct! Next check: ${outcome.status === 'MASTERED' ? 'MASTERED' : `Day ${outcome.nextIntervalDays}`}`,
                      `¡Exacto! Próximo repaso: ${outcome.status === 'MASTERED' ? 'DOMINADO' : `Día ${outcome.nextIntervalDays}`}`
                    )
                  : tri(
                      'Piège déclenché — Rappel reprogrammé à Jour 1',
                      'Trap Triggered — Re-queued for Day 1',
                      'Trampa activada — Reprogramado para Día 1'
                    )
              }
              body={interpolateRuleTokens(
                outcome.isCorrect
                  ? tri(activeDef.feedbackCorrectFr, activeDef.feedbackCorrectEn, activeDef.feedbackCorrectEs ?? activeDef.feedbackCorrectEn)
                  : tri(activeDef.feedbackTrapFr, activeDef.feedbackTrapEn, activeDef.feedbackTrapEs ?? activeDef.feedbackTrapEn)
              )}
              citation={activeDef.sourceRef}
            />

            <div className="flex flex-wrap items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => navigate(`module_${activeDef.moduleId}` as ActiveView)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                <span>{tri(`Revoir Module ${activeDef.moduleId}`, `Open Module ${activeDef.moduleId}`, `Abrir Módulo ${activeDef.moduleId}`)}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  const nextIdx =
                    (eudrDrills.findIndex((d) => d.drillId === activeDef.drillId) + 1) %
                    eudrDrills.length;
                  selectNextDrill(eudrDrills[nextIdx].drillId);
                }}
                className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-4 py-2 text-xs font-bold text-white"
              >
                <span>{tri('Exercice suivant', 'Next Drill', 'Siguiente ejercicio')}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Drill Selector Bank (Practice Now) */}
      <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-500">
          {tri('Banque des 12 exercices (Modules 1–12)', '12-Module Drill Bank (Practice Any)', 'Banco de 12 ejercicios (Módulos 1–12)')}
        </div>
        <div className="grid gap-2 sm:grid-cols-3 md:grid-cols-4">
          {eudrDrills.map((d) => {
            const q = state.tool7.drillQueue.find((x) => x.drillId === d.drillId);
            const rawStatus = q?.status ?? 'LOCKED';
            const statusLabel =
              rawStatus === 'MASTERED'
                ? tri('Maîtrisé', 'Mastered', 'Dominado')
                : rawStatus === 'DUE'
                  ? tri('À réviser', 'Due Now', 'Pendiente')
                  : rawStatus === 'SCHEDULED'
                    ? tri('Planifié', 'Scheduled', 'Programado')
                    : tri('À débloquer', 'To Unlock', 'Por desbloquear');
            const intervalPrefix = lang === 'fr' ? 'J' : 'D';
            return (
              <button
                key={d.drillId}
                type="button"
                onClick={() => selectNextDrill(d.drillId)}
                className={`rounded-lg border p-2.5 text-left text-[11px] ${
                  d.drillId === activeDef.drillId
                    ? 'border-emerald-700 bg-emerald-50 font-bold text-[#0C291E]'
                    : 'border-slate-200 bg-slate-50 hover:bg-slate-100'
                }`}
              >
                <div className="font-semibold">
                  M{d.moduleId} · {tri(d.topicFr ?? d.drillId, d.topicEn ?? d.drillId, d.topicEs ?? d.topicEn ?? d.drillId)}
                </div>
                <div className="mt-0.5 text-[10px] text-slate-500">
                  {statusLabel} · {intervalPrefix}{q?.intervalDays ?? 1}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Compass,
  HelpCircle,
  Lightbulb,
  MessageSquareQuote,
  Play,
  SlidersHorizontal,
  Sparkles
} from 'lucide-react';
import type { ModuleLesson } from '../../content/lessons/lessonTypes';
import { useI18n } from '../../i18n/i18n';
import { useAppState } from '../../state/AppStateContext';
import { interpolateRuleTokens } from '../../rules/rulesLoader';
import { ModuleVisualDiagram } from '../visuals/ModuleDiagrams';
import { LegalTooltip } from '../common/CommonUi';

interface LessonReaderProps {
  lesson: ModuleLesson;
  onCompleteLessonAndGoToLab: () => void;
}

const GLOSSARY_LINK_TERMS = [
  'TRACES-NT',
  'GeoJSON',
  'EORI',
  'FPIC',
  'CLIP',
  'CLPI',
  'CITES',
  'FLEGT',
  'SCBFE'
] as const;

const GLOSSARY_TERM_REGEX = new RegExp(`\\b(${GLOSSARY_LINK_TERMS.join('|')})\\b`, 'g');

function renderParagraphWithGlossary(
  text: string,
  seenInChapter: Set<string>,
  openGlossaryLabel: string
): React.ReactNode {
  const parts = text.split(GLOSSARY_TERM_REGEX);
  if (parts.length <= 1) return text;
  return parts.map((part, idx) => {
    if (
      (GLOSSARY_LINK_TERMS as readonly string[]).includes(part) &&
      !seenInChapter.has(part)
    ) {
      seenInChapter.add(part);
      return (
        <button
          key={`${part}-${idx}`}
          type="button"
          onClick={() =>
            window.dispatchEvent(new CustomEvent('eudr:open-glossary', { detail: { term: part } }))
          }
          title={`${openGlossaryLabel}: ${part}`}
          className="inline border-b border-dotted border-emerald-700/70 font-medium text-[#0C291E] transition hover:bg-emerald-50 hover:text-emerald-800"
        >
          {part}
        </button>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

export const LessonReader: React.FC<LessonReaderProps> = ({
  lesson,
  onCompleteLessonAndGoToLab
}) => {
  const { state } = useAppState();
  const { bi, tri, lang } = useI18n();
  const [chapterIdx, setChapterIdx] = useState(0);
  const [overviewOpen, setOverviewOpen] = useState(true);
  const [checkAnswers, setCheckAnswers] = useState<Record<string, string>>({});
  const [explorableState, setExplorableState] = useState<Record<string, string>>({});
  const [deepDiveOpen, setDeepDiveOpen] = useState<Record<string, boolean>>({});
  const [refsOpen, setRefsOpen] = useState(false);

  const chapter = lesson.chapters[chapterIdx];
  const isLastChapter = chapterIdx === lesson.chapters.length - 1;
  const paragraphs = lang === 'fr' ? chapter.paragraphsFr : chapter.paragraphsEn;
  const keyPoints = lang === 'fr' ? chapter.keyPointsFr : chapter.keyPointsEn;
  const selectedAnswer = checkAnswers[chapter.id] ?? null;

  const goToChapter = (nextIdx: number) => {
    setChapterIdx(nextIdx);
    setOverviewOpen(nextIdx === 0);
  };

  const activeExplorableOption =
    chapter.explorable &&
    (chapter.explorable.states.find((s) => s.id === explorableState[chapter.id]) ??
      chapter.explorable.states[0]);

  const progressPct = Math.round(((chapterIdx + 1) / lesson.chapters.length) * 100);
  const isFobOrCif = !state.module3.obligations.requiresTracesAccount;

  return (
    <div className="space-y-4">
      {/* Role-Aware Reassurance for FOB/CIF Exporters in Modules 9 & 10 */}
      {(lesson.moduleId === 9 || lesson.moduleId === 10) && isFobOrCif && (
        <div className="rounded-2xl border border-emerald-300 bg-emerald-50 px-4 py-3 text-xs text-emerald-950">
          <strong>{tri('Bon à savoir (Exportateur FOB / CIF) :', 'Good to Know (FOB / CIF Exporter):', 'Conviene saber (Exportador FOB / CIF):')}</strong>{' '}
          {tri(
            'Vous ne déposez PAS la DDR et n’ouvrez pas de compte TRACES-NT vous-même. Lisez ce module en 3 minutes pour comprendre comment votre acheteur européen utilise vos fichiers et éviter tout blocage.',
            'You do NOT file the DDS or open a TRACES-NT account yourself. Read this module in 3 minutes simply to see how your EU buyer processes your files.',
            'Usted NO presenta la DDD (DDS) ni abre una cuenta en TRACES-NT. Lea este módulo en 3 minutos para entender cómo procesa sus archivos el comprador europeo.'
          )}
        </div>
      )}

      {/* Collapsible Executive Story & Learning Goals Banner (Expanded on Ch. 1, Auto-Compact on Ch. 2+) */}
      <div className="rounded-2xl border border-emerald-900/15 bg-emerald-50/75 px-4 py-3.5 sm:px-5">
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => setOverviewOpen((v) => !v)}
            className="flex items-center gap-2 text-left text-[11px] font-bold uppercase tracking-widest text-emerald-900"
          >
            <Compass className="h-4 w-4 shrink-0 text-emerald-800" />
            <span>{tri('Où nous en sommes & objectifs du module', 'Story Context & Module Goals', 'Contexto y objetivos del módulo')}</span>
            {overviewOpen ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
          </button>
          <span className="text-[11px] font-semibold text-emerald-800">
            {tri(
              `Chapitre ${chapterIdx + 1}/${lesson.chapters.length}`,
              `Chapter ${chapterIdx + 1}/${lesson.chapters.length}`,
              `Capítulo ${chapterIdx + 1}/${lesson.chapters.length}`
            )}
          </span>
        </div>

        {overviewOpen && (
          <div className="mt-2.5 space-y-3 border-t border-emerald-900/10 pt-2.5">
            <p className="text-sm leading-relaxed text-emerald-950">
              {interpolateRuleTokens(bi(lesson.storyBridgeFr, lesson.storyBridgeEn))}
            </p>
            <div>
              <div className="text-[10px] font-bold uppercase tracking-widest text-emerald-800">
                {tri('Ce que vous allez maîtriser :', 'What You Will Master:', 'Lo que dominará:')}
              </div>
              <div className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1 text-xs text-emerald-950/90">
                {(lang === 'fr' ? lesson.learningGoalsFr : lesson.learningGoalsEn).map((g, i) => (
                  <span key={i} className="inline-flex items-center gap-1">
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-700" />
                    <span>{interpolateRuleTokens(g)}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Chapter Progress Bar + Untruncated Stepper Pills */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between text-[11px] font-semibold text-slate-500">
          <span>
            {tri(
              `Progression de la leçon : Chapitre ${chapterIdx + 1}/${lesson.chapters.length}`,
              `Lesson Progress: Chapter ${chapterIdx + 1}/${lesson.chapters.length}`,
              `Progreso de la lección: Capítulo ${chapterIdx + 1}/${lesson.chapters.length}`
            )}
          </span>
          <span>{progressPct}%</span>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-[#E2DFD7]">
          <div
            className="h-full rounded-full bg-emerald-700 transition-all duration-300"
            style={{ width: `${Math.max(8, progressPct)}%` }}
          />
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {lesson.chapters.map((ch, idx) => {
            const active = idx === chapterIdx;
            const visited = idx < chapterIdx;
            const pillTitle =
              (lang === 'fr' ? ch.shortTitleFr : ch.shortTitleEn) ?? bi(ch.titleFr, ch.titleEn);
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => goToChapter(idx)}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
                  active
                    ? 'border-[#0C291E] bg-[#0C291E] text-white shadow-xs'
                    : visited
                      ? 'border-emerald-300 bg-emerald-50 text-emerald-900 hover:bg-emerald-100'
                      : 'border-[#D8D3C8] bg-white text-slate-700 hover:bg-[#EDEAE2]'
                }`}
              >
                <span>{idx + 1}.</span>
                <span>{pillTitle}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Editorial Chapter Card */}
      <article className="rounded-2xl border border-[#E2DFD7] bg-white p-6 shadow-xs sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-emerald-800">
            <BookOpen className="h-4 w-4" />
            <span>
              {tri(
                `Chapitre ${chapterIdx + 1} sur ${lesson.chapters.length}`,
                `Chapter ${chapterIdx + 1} of ${lesson.chapters.length}`,
                `Capítulo ${chapterIdx + 1} de ${lesson.chapters.length}`
              )}
            </span>
          </div>
          {chapter.legalCitation && <LegalTooltip citation={chapter.legalCitation} />}
        </div>

        <h2 className="font-editorial mt-4 text-2xl font-bold leading-snug text-[#0C291E]">
          {interpolateRuleTokens(bi(chapter.titleFr, chapter.titleEn))}
        </h2>

        {/* Editorial Narrative Paragraphs */}
        <div className="mt-4 max-w-[68ch] space-y-3.5 text-[15px] leading-relaxed text-slate-700">
          {(() => {
            const seenInChapter = new Set<string>();
            const glossaryTip = tri('Voir dans le lexique', 'View in glossary', 'Ver en el glosario');
            return paragraphs.map((p, i) => (
              <p key={i}>
                {renderParagraphWithGlossary(interpolateRuleTokens(p), seenInChapter, glossaryTip)}
              </p>
            ));
          })()}
        </div>

        {/* Visual Offline SVG Diagram */}
        {chapter.visualId && (
          <ModuleVisualDiagram
            id={chapter.visualId}
            lang={lang}
            statutoryRole={state.module3.statutoryRole}
          />
        )}

        {/* Inline Data Visual Chart (Nicky Case-inspired visual clarity) */}
        {chapter.chart && (
          <div className="mt-6 rounded-xl border border-[#E2DFD7] bg-[#FBF9F5] p-4 sm:p-5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0C291E]">
                <BarChart3 className="h-4 w-4 text-emerald-700" />
                <span>{interpolateRuleTokens(bi(chapter.chart.titleFr, chapter.chart.titleEn))}</span>
              </div>
              <span className="text-[10px] font-medium text-slate-500">
                {chapter.chart.sourceRef}
              </span>
            </div>
            <div className="mt-4 space-y-3">
              {chapter.chart.bars.map((bar, bIdx) => {
                const barColor = {
                  forest: 'bg-[#0C291E]',
                  emerald: 'bg-emerald-600',
                  amber: 'bg-amber-500',
                  red: 'bg-red-600',
                  slate: 'bg-slate-500'
                }[bar.tone];
                const note = lang === 'fr' ? bar.noteFr : bar.noteEn;
                return (
                  <div key={bIdx} className="space-y-1">
                    <div className="flex items-baseline justify-between gap-2 text-xs">
                      <span className="font-bold text-slate-800">
                        {interpolateRuleTokens(bi(bar.labelFr, bar.labelEn))}
                      </span>
                      <span className="font-extrabold text-[#0C291E]">
                        {bar.valueDisplay}
                        {note && (
                          <span className="ml-1.5 font-normal text-slate-500">
                            ({interpolateRuleTokens(note)})
                          </span>
                        )}
                      </span>
                    </div>
                    <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#E2DFD7]">
                      <div
                        className={`h-full rounded-full ${barColor} transition-all duration-500`}
                        style={{ width: `${Math.max(4, Math.min(100, bar.percentWidth))}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Interactive Micro-Explorable (Nicky Case "Poke the System" Sandbox) */}
        {chapter.explorable && activeExplorableOption && (
          <div className="mt-6 rounded-xl border-2 border-emerald-800/20 bg-emerald-50/40 p-4 sm:p-5">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-900">
              <SlidersHorizontal className="h-4 w-4" />
              <span>{interpolateRuleTokens(bi(chapter.explorable.titleFr, chapter.explorable.titleEn))}</span>
            </div>
            <p className="mt-1.5 text-xs text-slate-700">
              {interpolateRuleTokens(bi(chapter.explorable.promptFr, chapter.explorable.promptEn))}
            </p>

            <div className="mt-3 flex flex-wrap gap-2">
              {chapter.explorable.states.map((st) => {
                const isSelected = activeExplorableOption.id === st.id;
                return (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() =>
                      setExplorableState((prev) => ({ ...prev, [chapter.id]: st.id }))
                    }
                    className={`rounded-lg border px-3 py-2 text-xs font-bold transition ${
                      isSelected
                        ? 'border-[#0C291E] bg-[#0C291E] text-white shadow-xs'
                        : 'border-[#D8D3C8] bg-white text-slate-800 hover:bg-[#EDEAE2]'
                    }`}
                  >
                    {interpolateRuleTokens(bi(st.labelFr, st.labelEn))}
                  </button>
                );
              })}
            </div>

            <div
              className={`mt-3.5 rounded-lg border p-3.5 text-xs leading-relaxed ${
                activeExplorableOption.outcomeTone === 'success'
                  ? 'border-emerald-300 bg-emerald-50 text-emerald-950'
                  : activeExplorableOption.outcomeTone === 'warning'
                    ? 'border-amber-300 bg-amber-50 text-amber-950'
                    : 'border-red-300 bg-red-50 text-red-950'
              }`}
            >
              <div className="font-bold">
                {interpolateRuleTokens(
                  bi(activeExplorableOption.headlineFr, activeExplorableOption.headlineEn)
                )}
              </div>
              <p className="mt-1">
                {interpolateRuleTokens(
                  bi(activeExplorableOption.explanationFr, activeExplorableOption.explanationEn)
                )}
              </p>
            </div>
          </div>
        )}

        {/* Key Points */}
        {keyPoints && keyPoints.length > 0 && (
          <ul className="mt-5 max-w-[68ch] space-y-2 rounded-xl border border-[#E2DFD7] bg-[#FBF9F5] p-4 text-sm text-slate-800">
            {keyPoints.map((kp, i) => (
              <li key={i} className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
                <span>{interpolateRuleTokens(kp)}</span>
              </li>
            ))}
          </ul>
        )}

        {/* Structured Comparison / Reference Table */}
        {chapter.table && (
          <div className="mt-5 space-y-1.5">
            {(chapter.table.captionFr || chapter.table.captionEn) && (
              <div className="text-xs font-bold text-slate-600">
                {interpolateRuleTokens(
                  bi(chapter.table.captionFr ?? '', chapter.table.captionEn ?? '')
                )}
              </div>
            )}
            <div className="overflow-x-auto rounded-xl border border-[#E2DFD7]">
              <table className="w-full border-collapse text-left text-xs">
                <thead>
                  <tr className="bg-[#0C291E] text-white">
                    {(lang === 'fr' ? chapter.table.headersFr : chapter.table.headersEn).map(
                      (h, i) => (
                        <th key={i} className="px-3.5 py-2.5 font-bold">
                          {interpolateRuleTokens(h)}
                        </th>
                      )
                    )}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2DFD7] bg-white">
                  {(lang === 'fr' ? chapter.table.rowsFr : chapter.table.rowsEn).map(
                    (row, rIdx) => (
                      <tr key={rIdx} className={rIdx % 2 === 1 ? 'bg-[#FBF9F5]' : ''}>
                        {row.map((cell, cIdx) => (
                          <td
                            key={cIdx}
                            className={`px-3.5 py-2.5 leading-snug ${
                              cIdx === 0 ? 'font-bold text-[#0C291E]' : 'text-slate-700'
                            }`}
                          >
                            {interpolateRuleTokens(cell)}
                          </td>
                        ))}
                      </tr>
                    )
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Anonymized Practitioner Voice Quote Card */}
        {chapter.voice && (
          <blockquote className="mt-6 rounded-xl border-l-4 border-amber-500 bg-[#FBF9F5] p-4 sm:p-5">
            <div className="flex items-center justify-between gap-2 text-[11px] font-bold uppercase tracking-wider text-amber-900">
              <span className="inline-flex items-center gap-1.5">
                <MessageSquareQuote className="h-4 w-4 text-amber-600" />
                <span>{tri('Voix du terrain', 'Voice from the Value Chain', 'Voz del terreno')} · {bi(chapter.voice.roleFr, chapter.voice.roleEn)}</span>
              </span>
            </div>
            <p className="font-editorial mt-2.5 text-[15px] italic leading-relaxed text-slate-800">
              « {interpolateRuleTokens(bi(chapter.voice.quoteFr, chapter.voice.quoteEn))} »
            </p>
            <div className="mt-3 flex flex-wrap items-baseline justify-between gap-2 border-t border-[#E2DFD7] pt-2.5 text-xs">
              <span className="font-semibold text-[#0C291E]">
                {tri('À retenir : ', 'Takeaway: ', 'Clave: ')}
                {interpolateRuleTokens(bi(chapter.voice.takeawayFr, chapter.voice.takeawayEn))}
              </span>
              <span className="text-[11px] text-slate-500">{chapter.voice.sourceRef}</span>
            </div>
          </blockquote>
        )}

        {/* Callout Box */}
        {chapter.callout && (
          <div
            className={`mt-5 rounded-xl border p-4 text-sm ${
              chapter.callout.variant === 'forest'
                ? 'border-[#0C291E] bg-[#0C291E] text-white'
                : chapter.callout.variant === 'amber'
                  ? 'border-amber-300 bg-amber-50 text-amber-950'
                  : 'border-sky-300 bg-sky-50 text-sky-950'
            }`}
          >
            <div className="flex items-start gap-2.5">
              <Lightbulb
                className={`mt-0.5 h-4.5 w-4.5 shrink-0 ${
                  chapter.callout.variant === 'forest' ? 'text-amber-300' : ''
                }`}
              />
              <div>
                <div className="font-bold">
                  {interpolateRuleTokens(bi(chapter.callout.titleFr, chapter.callout.titleEn))}
                </div>
                <p
                  className={`mt-1 text-xs leading-relaxed ${
                    chapter.callout.variant === 'forest' ? 'text-emerald-100' : ''
                  }`}
                >
                  {interpolateRuleTokens(bi(chapter.callout.bodyFr, chapter.callout.bodyEn))}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Expandable Holistic Deep-Dive Technical Drawer */}
        {chapter.deepDive && (
          <div className="mt-5 rounded-xl border border-[#D8D3C8] bg-[#FBF9F5]">
            <button
              type="button"
              onClick={() =>
                setDeepDiveOpen((prev) => ({ ...prev, [chapter.id]: !prev[chapter.id] }))
              }
              className="flex w-full items-center justify-between gap-2 px-4 py-3 text-left text-xs font-bold text-[#0C291E] hover:bg-[#EDEAE2]/70"
            >
              <span className="inline-flex items-center gap-1.5">
                <Sparkles className="h-4 w-4 text-emerald-700" />
                <span>
                  {tri('Approfondissement technique : ', 'Go Deeper: ', 'Profundización técnica: ')}
                  {interpolateRuleTokens(bi(chapter.deepDive.titleFr, chapter.deepDive.titleEn))}
                </span>
              </span>
              {deepDiveOpen[chapter.id] ? (
                <ChevronUp className="h-4 w-4 shrink-0" />
              ) : (
                <ChevronDown className="h-4 w-4 shrink-0" />
              )}
            </button>
            {deepDiveOpen[chapter.id] && (
              <div className="space-y-3 border-t border-[#E2DFD7] px-4 py-4 text-xs leading-relaxed text-slate-700">
                {(lang === 'fr' ? chapter.deepDive.paragraphsFr : chapter.deepDive.paragraphsEn).map(
                  (dp, idx) => (
                    <p key={idx}>{interpolateRuleTokens(dp)}</p>
                  )
                )}
                {chapter.deepDive.table && (
                  <div className="overflow-x-auto rounded-lg border border-[#E2DFD7]">
                    <table className="w-full border-collapse text-left text-xs">
                      <thead>
                        <tr className="bg-slate-800 text-white">
                          {(lang === 'fr'
                            ? chapter.deepDive.table.headersFr
                            : chapter.deepDive.table.headersEn
                          ).map((h, i) => (
                            <th key={i} className="px-3 py-2 font-bold">
                              {interpolateRuleTokens(h)}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#E2DFD7] bg-white">
                        {(lang === 'fr'
                          ? chapter.deepDive.table.rowsFr
                          : chapter.deepDive.table.rowsEn
                        ).map((row, rIdx) => (
                          <tr key={rIdx}>
                            {row.map((cell, cIdx) => (
                              <td key={cIdx} className="px-3 py-2 align-top">
                                {interpolateRuleTokens(cell)}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* Bad News-Inspired Active Inoculation Dilemma / Quick Check */}
        {chapter.quickCheck && (
          <div className="mt-6 rounded-xl border-2 border-amber-300/80 bg-amber-50/40 p-4 sm:p-5">
            <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-900">
              <HelpCircle className="h-4 w-4 text-amber-600" />
              <span>
                {chapter.quickCheck.personaFr
                  ? bi(chapter.quickCheck.personaFr, chapter.quickCheck.personaEn ?? '')
                  : tri('Mise en situation — Que décidez-vous ?', 'Active Inoculation Check — Your Move', 'Caso práctico — ¿Qué decide usted?')}
              </span>
            </div>
            <p className="mt-2 text-sm font-semibold text-slate-900">
              {interpolateRuleTokens(
                bi(chapter.quickCheck.questionFr, chapter.quickCheck.questionEn)
              )}
            </p>
            <div className="mt-3 space-y-2">
              {chapter.quickCheck.options.map((opt, optIdx) => {
                const chosen = selectedAnswer === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() =>
                      setCheckAnswers((prev) => ({ ...prev, [chapter.id]: opt.id }))
                    }
                    className={`w-full rounded-lg border p-3 text-left text-xs font-medium transition ${
                      chosen
                        ? opt.isCorrect
                          ? 'border-emerald-600 bg-emerald-50 font-semibold text-emerald-950'
                          : 'border-red-500 bg-red-50 text-red-950'
                        : 'border-[#D8D3C8] bg-white text-slate-800 hover:bg-[#EDEAE2]'
                    }`}
                  >
                    <strong>{String.fromCharCode(65 + optIdx)}. </strong>
                    {interpolateRuleTokens(bi(opt.labelFr, opt.labelEn))}
                  </button>
                );
              })}
            </div>
            {selectedAnswer && (
              <div className="mt-3 rounded-lg border border-emerald-200 bg-white p-3.5 text-xs leading-relaxed text-slate-700">
                <strong className="text-emerald-900">
                  {tri('Décryptage terrain : ', 'Field Debrief: ', 'Análisis de campo: ')}
                </strong>
                {interpolateRuleTokens(
                  bi(chapter.quickCheck.explanationFr, chapter.quickCheck.explanationEn)
                )}
              </div>
            )}
          </div>
        )}

        {/* Key Takeaways on Final Chapter */}
        {isLastChapter && (
          <div className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50/70 p-4">
            <div className="text-xs font-bold uppercase tracking-wider text-emerald-900">
              {tri('À retenir avant de passer à l’atelier pratique', 'Key Takeaways Before the Interactive Lab', 'Puntos clave antes del taller práctico')}
            </div>
            <ul className="mt-2 space-y-1.5 text-xs text-emerald-950">
              {(lang === 'fr' ? lesson.takeawaysFr : lesson.takeawaysEn).map((tk, i) => (
                <li key={i}>• {interpolateRuleTokens(tk)}</li>
              ))}
            </ul>
          </div>
        )}

        {/* Chapter Navigation Footer */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
          <button
            type="button"
            disabled={chapterIdx === 0}
            onClick={() => goToChapter(Math.max(0, chapterIdx - 1))}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#D8D3C8] bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-[#EDEAE2] disabled:opacity-40"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>{tri('Chapitre précédent', 'Previous Chapter', 'Capítulo anterior')}</span>
          </button>

          {!isLastChapter ? (
            <button
              type="button"
              onClick={() => goToChapter(chapterIdx + 1)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#0C291E] px-4 py-2 text-xs font-bold text-white hover:bg-emerald-900"
            >
              <span>{tri('Chapitre suivant', 'Next Chapter', 'Capítulo siguiente')}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          ) : (
            <button
              type="button"
              onClick={onCompleteLessonAndGoToLab}
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-700 px-5 py-2.5 text-xs font-bold text-white shadow-xs hover:bg-emerald-800"
            >
              <Play className="h-3.5 w-3.5 fill-current" />
              <span>{tri('Passer à l’atelier pratique', 'Launch Interactive Lab', 'Ir al taller práctico')}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </article>

      {/* Authoritative References & Source Attribution Panel */}
      <div className="rounded-2xl border border-[#E2DFD7] bg-white shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-2 px-5 py-3.5">
          <button
            type="button"
            onClick={() => setRefsOpen((v) => !v)}
            className="inline-flex items-center gap-2 text-xs font-bold text-[#0C291E]"
          >
            <BookOpen className="h-4 w-4 text-emerald-700" />
            <span>
              {tri(
                `Sources & Références officielles (${lesson.references.length})`,
                `Authoritative Sources & References (${lesson.references.length})`,
                `Fuentes oficiales y referencias (${lesson.references.length})`
              )}
            </span>
            {refsOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </button>
          <span className="text-[11px] text-slate-500">
            {tri('Export PDF complet disponible en haut de page', 'Full PDF download available in module header', 'Descarga completa en PDF disponible arriba')}
          </span>
        </div>

        {refsOpen && (
          <ol className="space-y-1.5 border-t border-slate-100 px-5 py-4 text-[11px] leading-relaxed text-slate-600">
            {lesson.references.map((ref, idx) => (
              <li key={idx}>
                <strong className="text-slate-800">[{idx + 1}]</strong> {ref}
              </li>
            ))}
          </ol>
        )}
      </div>
    </div>
  );
};

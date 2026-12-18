import type { ModuleLesson } from './lessonTypes';
import { BLOCK_1_LESSONS } from './block1Lessons';
import { BLOCK_2_LESSONS } from './block2Lessons';
import { BLOCK_3_LESSONS } from './block3Lessons';
import { BLOCK_4_LESSONS } from './block4Lessons';
import { applySpanishLessonOverlay } from './spanishOverlay';

export const ALL_MODULE_LESSONS: Record<number, ModuleLesson> = {
  ...BLOCK_1_LESSONS,
  ...BLOCK_2_LESSONS,
  ...BLOCK_3_LESSONS,
  ...BLOCK_4_LESSONS
};

export function getLessonForModule(moduleId: number): ModuleLesson {
  return ALL_MODULE_LESSONS[moduleId] ?? ALL_MODULE_LESSONS[1];
}

export function getLocalizedLesson(
  moduleId: number,
  lang: 'fr' | 'en' | 'es'
): ModuleLesson {
  const base = getLessonForModule(moduleId);
  return lang === 'es' ? applySpanishLessonOverlay(base) : base;
}

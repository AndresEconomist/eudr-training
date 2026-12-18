import type { VisualDiagramId } from '../../components/visuals/ModuleDiagrams';

export interface LessonTable {
  captionFr?: string;
  captionEn?: string;
  headersFr: string[];
  headersEn: string[];
  rowsFr: string[][];
  rowsEn: string[][];
}

export interface PractitionerVoice {
  roleFr: string;
  roleEn: string;
  quoteFr: string;
  quoteEn: string;
  takeawayFr: string;
  takeawayEn: string;
  sourceRef: string;
}

export interface LessonDataChart {
  titleFr: string;
  titleEn: string;
  sourceRef: string;
  bars: Array<{
    labelFr: string;
    labelEn: string;
    valueDisplay: string;
    percentWidth: number; // 0..100
    tone: 'forest' | 'emerald' | 'amber' | 'red' | 'slate';
    noteFr?: string;
    noteEn?: string;
  }>;
}

export interface MicroExplorable {
  titleFr: string;
  titleEn: string;
  promptFr: string;
  promptEn: string;
  states: Array<{
    id: string;
    labelFr: string;
    labelEn: string;
    outcomeTone: 'success' | 'warning' | 'danger';
    headlineFr: string;
    headlineEn: string;
    explanationFr: string;
    explanationEn: string;
  }>;
}

export interface LessonQuickCheck {
  personaFr?: string;
  personaEn?: string;
  questionFr: string;
  questionEn: string;
  options: Array<{
    id: string;
    labelFr: string;
    labelEn: string;
    isCorrect: boolean;
  }>;
  explanationFr: string;
  explanationEn: string;
}

export interface LessonDeepDive {
  titleFr: string;
  titleEn: string;
  paragraphsFr: string[];
  paragraphsEn: string[];
  table?: LessonTable;
}

export interface LessonChapter {
  id: string;
  titleFr: string;
  titleEn: string;
  shortTitleFr?: string;
  shortTitleEn?: string;
  visualId?: VisualDiagramId;
  paragraphsFr: string[];
  paragraphsEn: string[];
  keyPointsFr?: string[];
  keyPointsEn?: string[];
  chart?: LessonDataChart;
  explorable?: MicroExplorable;
  voice?: PractitionerVoice;
  table?: LessonTable;
  deepDive?: LessonDeepDive;
  callout?: {
    variant: 'forest' | 'amber' | 'sky';
    titleFr: string;
    titleEn: string;
    bodyFr: string;
    bodyEn: string;
  };
  legalCitation?: string;
  quickCheck?: LessonQuickCheck;
}

export interface ModuleLesson {
  moduleId: number;
  subtitleFr: string;
  subtitleEn: string;
  executiveSummaryFr: string;
  executiveSummaryEn: string;
  storyBridgeFr: string;
  storyBridgeEn: string;
  learningGoalsFr: string[];
  learningGoalsEn: string[];
  chapters: LessonChapter[];
  takeawaysFr: string[];
  takeawaysEn: string[];
  references: string[];
}

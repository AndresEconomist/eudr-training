import type { ConfidenceLevel, DrillQueueItem } from '../../state/appStateTypes';

const INTERVAL_LADDER: Array<1 | 3 | 14 | 30> = [1, 3, 14, 30];

export interface DrillOutcomeResult {
  updatedItem: DrillQueueItem;
  isBlindSpot: boolean;
  blindSpotCleared: boolean;
}

export function evaluateDrillAttempt(
  item: DrillQueueItem,
  isCorrect: boolean,
  confidence: ConfidenceLevel,
  nowMs = Date.now()
): DrillOutcomeResult {
  const currentIdx = INTERVAL_LADDER.indexOf(item.intervalDays);
  let nextInterval: 1 | 3 | 14 | 30 = item.intervalDays;
  let nextStatus: DrillQueueItem['status'] = 'SCHEDULED';
  let highConfidenceErrorCount = item.highConfidenceErrorCount;
  let priorityWeight = item.priorityWeight;
  let isBlindSpot = false;
  let blindSpotCleared = false;

  if (isCorrect) {
    if (confidence === 'CERTAIN') {
      if (currentIdx >= INTERVAL_LADDER.length - 1) {
        nextStatus = 'MASTERED';
      } else {
        nextInterval = INTERVAL_LADDER[currentIdx + 1];
      }
      if (item.highConfidenceErrorCount > 0) {
        blindSpotCleared = true;
        priorityWeight = 1.0;
      }
    } else if (confidence === 'SOMEWHAT') {
      // Advance 1 tier, capped at Day 14 until answered with Certainty
      const nextIdx = Math.min(2, currentIdx + 1);
      nextInterval = INTERVAL_LADDER[nextIdx];
    } else {
      // Guessing: hold at Day 1 or Day 3 for verification
      nextInterval = item.intervalDays <= 3 ? item.intervalDays : 3;
    }
  } else {
    nextInterval = 1;
    nextStatus = 'SCHEDULED';
    if (confidence === 'CERTAIN') {
      isBlindSpot = true;
      highConfidenceErrorCount += 1;
      priorityWeight = 2.0;
    }
  }

  const nextDueAt =
    nextStatus === 'MASTERED'
      ? null
      : new Date(nowMs + nextInterval * 24 * 3600 * 1000).toISOString();

  return {
    updatedItem: {
      ...item,
      status: nextStatus,
      intervalDays: nextInterval,
      nextDueAt,
      lastConfidence: confidence,
      highConfidenceErrorCount,
      priorityWeight
    },
    isBlindSpot,
    blindSpotCleared
  };
}

export function getNextPrioritizedDrill(
  queue: DrillQueueItem[],
  nowMs = Date.now()
): DrillQueueItem | null {
  const due = queue.filter(
    (q) =>
      q.status === 'DUE' ||
      (q.status === 'SCHEDULED' && q.nextDueAt !== null && Date.parse(q.nextDueAt) <= nowMs)
  );
  if (due.length === 0) return null;
  return [...due].sort((a, b) => b.priorityWeight - a.priorityWeight || a.moduleId - b.moduleId)[0];
}

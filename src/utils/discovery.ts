import type { DirectionId } from '../data/types';
import { directions } from '../data/directions';
import { discoverySettings as S, NEUTRAL_POINTS, questions, type Question } from '../data/discovery.config';

export type Answers = Record<string, string>; // questionId -> optionId

export interface DiscoveryResult {
  totals: Record<DirectionId, number>;
  /** Рекомендовані напрями (1–3), порожній, якщо профіль «Творчий дослідник». */
  recommended: DirectionId[];
  explorer: boolean;
  ageYears: number | null;
  ageNotes: { directionId: DirectionId; text: string }[];
}

const ids = directions.map((d) => d.id);

export function emptyTotals(): Record<DirectionId, number> {
  return Object.fromEntries(ids.map((id) => [id, 0])) as Record<DirectionId, number>;
}

export function scoreAnswers(answers: Answers, qs: Question[] = questions): Record<DirectionId, number> {
  const totals = emptyTotals();
  for (const q of qs) {
    if (q.kind === 'age') continue; // вік не нараховує бали
    const opt = q.options.find((o) => o.id === answers[q.id]);
    if (!opt) continue;
    if (opt.neutral) ids.forEach((id) => (totals[id] += NEUTRAL_POINTS));
    else for (const [id, pts] of Object.entries(opt.scores ?? {})) totals[id as DirectionId] += pts ?? 0;
  }
  return totals;
}

export function computeResult(answers: Answers, qs: Question[] = questions): DiscoveryResult {
  const totals = scoreAnswers(answers, qs);
  const sum = ids.reduce((s, id) => s + totals[id], 0);
  const sorted = [...ids].sort((a, b) => totals[b] - totals[a]);
  const top = totals[sorted[0]];
  const near = sorted.filter((id) => top > 0 && totals[id] >= top * S.closeRatio);
  const flat = sum === 0 || top / sum < S.explorerTopShare || near.length > S.maxRecommendations;
  const recommended = flat ? [] : near.slice(0, S.maxRecommendations);

  const ageQ = qs.find((q) => q.kind === 'age');
  const ageYears = ageQ?.options.find((o) => o.id === answers[ageQ.id])?.ageYears ?? null;
  const ageNotes: DiscoveryResult['ageNotes'] = [];
  if (ageYears !== null) {
    for (const [id, min] of Object.entries(S.confirmedMinAge)) {
      if (min !== undefined && ageYears < min) {
        ageNotes.push({ directionId: id as DirectionId, text: `Вступ на «${directions.find((d) => d.id === id)!.title}» — з повних ${min} років. Це підтверджена умова вступу; на консультації підкажуть, з чого почати вже зараз.` });
      }
    }
  }
  return { totals, recommended, explorer: flat, ageYears, ageNotes };
}

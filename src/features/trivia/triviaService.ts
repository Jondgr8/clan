import type { Delivery } from '@/features/claim/ClaimReward';
import { simulateSave } from '@/lib/simulate';
import { readStored, writeStored } from '@/lib/storage';
import { questions, type Question } from './questions';

/* The only module that knows where questions and reward progress come from. */

/** Correct answers needed to fill the reward bar. */
export const STEPS_TO_REWARD = 4;
export const REWARD_MB = 1000;
export const megabytes = (mb: number) => (mb >= 1000 ? `${mb / 1000}GB` : `${mb}MB`);
/** Leaderboard points for each correct answer, as in the design. */
export const POINTS_PER_CORRECT_ANSWER = 50;

const QUESTION_KEY = 'trivia-question';
const PROGRESS_KEY = 'trivia-progress';

const isCount = (value: unknown): value is number => Number.isInteger(value) && (value as number) >= 0;

const readIndex = () => readStored(QUESTION_KEY, 0, isCount);

export const currentQuestion = (): Question => questions[readIndex() % questions.length];

/** Moves on, so a question that was answered or skipped isn't asked again straight away. */
export const advanceQuestion = () => writeStored(QUESTION_KEY, (readIndex() + 1) % questions.length);

/** Correct answers collected towards the current reward, 0 to STEPS_TO_REWARD. */
export const readProgress = () => Math.min(readStored(PROGRESS_KEY, 0, isCount), STEPS_TO_REWARD);

export interface AnswerResult {
  correct: boolean;
  /** Leaderboard points this answer earned. */
  points: number;
  /** Progress before and after, so the bar can move from one to the other. */
  previous: number;
  progress: number;
}

/** Marks an answer (null when time ran out) and saves the progress it earned. */
export function submitAnswer(question: Question, option: number | null): AnswerResult {
  const correct = option === question.answer;
  const previous = readProgress();
  const progress = Math.min(previous + (correct ? 1 : 0), STEPS_TO_REWARD);
  if (correct) writeStored(PROGRESS_KEY, progress);
  return { correct, points: correct ? POINTS_PER_CORRECT_ANSWER : 0, previous, progress };
}

/** Sends the data straight to the phone number given. Nothing is kept as a balance. */
export async function claimReward(_delivery: Delivery): Promise<void> {
  await simulateSave();
  writeStored(PROGRESS_KEY, 0);
}

import { useEffect, useState } from 'react';
import card from '@/assets/trivia/card.webp';
import chestClosed from '@/assets/trivia/chest-closed.svg';
import chestOpen from '@/assets/trivia/chest-open.svg';
import emblemsLarge from '@/assets/trivia/emblems-large.svg';
import emblems from '@/assets/trivia/emblems.svg';
import hook from '@/assets/trivia/hook.svg';
import rope from '@/assets/trivia/rope.webp';
import { ClaimReward } from '@/features/claim/ClaimReward';
import { Trivia } from './Trivia';
import { advanceQuestion, claimReward, megabytes, REWARD_MB } from './triviaService';
import { useRecurringTrigger } from './useRecurringTrigger';

export const TRIVIA_INTERVAL = 20_000;

const anotherDialogIsOpen = () => document.querySelector('dialog[open]') !== null;

/**
 * Owns the one Trivia timer and the one Trivia. It sits in the root route, so moving between
 * screens neither restarts the countdown nor closes a question. The countdown runs only while
 * Trivia and the claim screens are closed, so there is never a second one waiting behind the first.
 */
export function TriviaHost() {
  const [open, setOpen] = useState<'trivia' | 'claim' | null>(null);
  useRecurringTrigger(TRIVIA_INTERVAL, open === null, () => setOpen('trivia'), anotherDialogIsOpen);

  // Fetched ahead, so the chest and card never pop in half drawn.
  useEffect(() => {
    for (const src of [card, chestClosed, chestOpen, emblems, emblemsLarge, hook, rope]) new Image().src = src;
    void document.fonts.load("800 20px 'Baloo 2 Variable'");
  }, []);

  if (open === null) return null;
  if (open === 'claim') {
    return <ClaimReward amount={megabytes(REWARD_MB)} onSend={claimReward} onClose={() => setOpen(null)} />;
  }
  return (
    <Trivia
      onClose={(claiming) => {
        advanceQuestion();
        setOpen(claiming ? 'claim' : null);
      }}
    />
  );
}

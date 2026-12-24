import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import closeIcon from '@/assets/trivia/close.svg';
import emblemsLarge from '@/assets/trivia/emblems-large.svg';
import emblems from '@/assets/trivia/emblems.svg';
import { useToast } from '@/components/Toast';
import { prefersReducedMotion } from '@/lib/motion';
import { Confetti } from './Confetti';
import { GameButton } from './GameButton';
import { HangingChest } from './HangingChest';
import { OpenChest, PAPER_LANDS } from './OpenChest';
import {
  claimReward,
  currentQuestion,
  REWARD_MB,
  STEPS_TO_REWARD,
  submitAnswer,
  type AnswerResult,
} from './triviaService';
import styles from './Trivia.module.css';
import { useCountUp } from './useCountUp';

type Phase = 'closed-chest' | 'open-chest' | 'question' | 'marked' | 'result';

export const ANSWER_SECONDS = 15;
const CLOSED_CHEST_MS = 1900;
const OPEN_CHEST_MS = PAPER_LANDS * 1000 + 50;
/** How long the marked answers stay up before the result follows by itself. */
const MARKED_MS = 1000;
/** When the countdown turns urgent. */
const LAST_SECONDS = 5;
/** Answers with more characters than this get smaller type and a second line. */
const LONG_ANSWER = 20;
/** Matches the exit transition in Trivia.module.css. */
const EXIT_MS = 240;

/** Steps that move on by themselves. The question waits for an answer, the result for a tap. */
const AUTOMATIC_STEPS: Partial<Record<Phase, { next: Phase; after: number }>> = {
  'closed-chest': { next: 'open-chest', after: CLOSED_CHEST_MS },
  'open-chest': { next: 'question', after: OPEN_CHEST_MS },
  marked: { next: 'result', after: MARKED_MS },
};

/** Mount to open. `onClose` fires once the exit transition has finished. */
export function Trivia({ onClose }: { onClose: () => void }) {
  const showToast = useToast();
  const dialog = useRef<HTMLDialogElement>(null);
  const [question] = useState(currentQuestion);
  const [phase, setPhase] = useState<Phase>('closed-chest');
  const [selected, setSelected] = useState<number | null>(null);
  const [result, setResult] = useState<AnswerResult | null>(null);
  const [claiming, setClaiming] = useState(false);
  const [leaving, setLeaving] = useState(false);

  // Layout effect, so close() runs while still attached and focus returns to where it was.
  useLayoutEffect(() => {
    const element = dialog.current!;
    element.showModal();
    // Not the X, which would show a focus ring nobody asked for.
    element.focus();
    return () => element.close();
  }, []);

  useEffect(() => {
    const step = AUTOMATIC_STEPS[phase];
    if (!step) return;
    const timer = setTimeout(() => setPhase(step.next), step.after);
    return () => clearTimeout(timer);
  }, [phase]);

  const latestOnClose = useRef(onClose);
  useEffect(() => {
    latestOnClose.current = onClose;
  });
  useEffect(() => {
    if (!leaving) return;
    const timer = setTimeout(() => latestOnClose.current(), EXIT_MS);
    return () => clearTimeout(timer);
  }, [leaving]);

  const submit = () => {
    if (phase !== 'question' || leaving) return;
    setResult(submitAnswer(question, selected));
    setPhase('marked');
  };

  const claim = useCallback(async () => {
    try {
      await claimReward();
      showToast('Your 1GB of data is on its way to your phone number');
    } catch {
      showToast("Couldn't send your 1GB. It's still yours", { label: 'Try again', onSelect: () => void claim() });
    }
  }, [showToast]);

  const dismiss = () => {
    if (!claiming) setLeaving(true);
  };

  return (
    <dialog
      ref={dialog}
      className={`${styles.trivia} ${leaving ? styles.leaving : ''}`}
      aria-label="Trivia"
      tabIndex={-1}
      onCancel={(event) => {
        event.preventDefault();
        dismiss();
      }}
    >
      <div className={styles.stage}>
        {(phase === 'closed-chest' || phase === 'open-chest') && (
          <HangingChest released={phase === 'open-chest'} />
        )}
        {(phase === 'open-chest' || phase === 'question') && (
          <OpenChest label={phase === 'open-chest' ? 'Open treasure chest' : ''} />
        )}
        {(phase === 'question' || phase === 'marked' || phase === 'result') && (
          <div className={styles.card} data-card>
            {phase === 'result' && result ? (
              <Result
                key="result"
                result={result}
                claiming={claiming}
                onClaim={async () => {
                  setClaiming(true);
                  await claim();
                  setLeaving(true);
                }}
              />
            ) : (
              <div className={`${styles.face} ${phase === 'marked' ? styles.answered : ''}`} key="question">
                <div className={styles.header}>
                  <img className={styles.emblems} src={emblems} alt="" />
                  <Countdown seconds={ANSWER_SECONDS} paused={leaving || phase === 'marked'} onEnd={submit} />
                </div>
                <div className={styles.quiz}>
                  <FocusedHeading className={styles.question}>{question.text}</FocusedHeading>
                  <ul className={`${styles.options} ${phase === 'marked' ? styles.marked : ''}`}>
                    {question.options.map((option, index) => {
                      const mark = phase === 'marked' ? markFor(index, question.answer, selected) : undefined;
                      return (
                        <li key={option}>
                          <button
                            type="button"
                            className={`${styles.option} ${option.length > LONG_ANSWER ? styles.long : ''}`}
                            aria-pressed={selected === index}
                            aria-disabled={phase === 'marked'}
                            data-mark={mark}
                            onClick={() => {
                              if (phase === 'question') setSelected(selected === index ? null : index);
                            }}
                          >
                            <span className={styles.letter}>{'ABCD'[index]}</span>
                            {option}
                            {mark && <Mark correct={mark === 'correct'} />}
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                  <div className={`${styles.submit} ${selected === null ? '' : styles.ready}`}>
                    <GameButton
                      large
                      disabled={selected === null}
                      aria-disabled={phase === 'marked'}
                      onClick={submit}
                    >
                      Submit
                    </GameButton>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
        {phase === 'result' && result?.correct && <Confetti />}
        <button type="button" className={styles.close} aria-label="Close trivia" onClick={dismiss}>
          <img src={closeIcon} alt="" />
        </button>
      </div>
    </dialog>
  );
}

const markFor = (index: number, answer: number, selected: number | null) =>
  index === answer ? 'correct' : index === selected ? 'wrong' : undefined;

/** A tick or a cross, so the marking doesn't rest on colour alone. */
function Mark({ correct }: { correct: boolean }) {
  return (
    <svg className={styles.mark} viewBox="0 0 20 20" role="img" aria-label={correct ? 'Correct answer' : 'Wrong answer'}>
      <path pathLength={1} d={correct ? 'M4 10.5 8.2 14.7 16 6' : 'M5 5 15 15M15 5 5 15'} />
    </svg>
  );
}

interface ResultProps {
  result: AnswerResult;
  claiming: boolean;
  onClaim: () => void;
}

function Result({ result, claiming, onClaim }: ResultProps) {
  const { correct, points, previous, progress } = result;
  const percent = useCountUp((previous / STEPS_TO_REWARD) * 100, (progress / STEPS_TO_REWARD) * 100, 550, 800);
  // Lights up as the bar fills, not before
  const full = percent === 100;
  return (
    <div className={`${styles.result} ${correct ? styles.won : ''}`}>
      <div className={styles.outcome}>
        <img className={styles.emblemsLarge} src={emblemsLarge} alt="" />
        <div>
          <FocusedHeading className={`${styles.headline} ${correct ? styles.correct : ''}`}>
            {correct ? 'You nailed it' : 'Not this time!'}
          </FocusedHeading>
          <p className={styles.message}>
            {correct ? (
              <>
                Congratulation, you've just earned <strong>{points} leaderboard points</strong>.
              </>
            ) : (
              "You didn't get it right, but you're still making progress."
            )}
          </p>
        </div>
      </div>
      <div className={styles.reward}>
        <RewardBar percent={percent} target={(progress / STEPS_TO_REWARD) * 100} />
        <div className={full ? styles.ready : undefined}>
          <GameButton disabled={!full || claiming} aria-busy={claiming} onClick={onClaim}>
            Claim reward
          </GameButton>
        </div>
      </div>
    </div>
  );
}

/** Takes focus when it appears, so screen readers announce the new step. */
function FocusedHeading({ className, children }: { className: string; children: string }) {
  const ref = useRef<HTMLHeadingElement>(null);
  useEffect(() => ref.current?.focus({ preventScroll: true }), []);
  return (
    <h2 ref={ref} tabIndex={-1} className={className}>
      {children}
    </h2>
  );
}

/** Counts against the clock rather than ticks, so a throttled tab can't stretch the time. */
function Countdown({ seconds, paused, onEnd }: { seconds: number; paused: boolean; onEnd: () => void }) {
  const [left, setLeft] = useState(seconds);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (paused) return;
    const end = Date.now() + seconds * 1000;
    const frame = requestAnimationFrame(() => setStarted(true));
    const timer = setInterval(() => setLeft(Math.max(0, Math.ceil((end - Date.now()) / 1000))), 200);
    return () => {
      clearInterval(timer);
      cancelAnimationFrame(frame);
    };
  }, [seconds, paused]);

  const latestOnEnd = useRef(onEnd);
  useEffect(() => {
    latestOnEnd.current = onEnd;
  });
  useEffect(() => {
    if (left === 0) latestOnEnd.current();
  }, [left]);

  // The ring glides to where the next second ends, so it drains without ticking
  const share = Math.max(0, left - (started && !prefersReducedMotion() ? 1 : 0)) / seconds;
  const urgent = left <= LAST_SECONDS;
  return (
    <div className={`${styles.countdown} ${urgent ? styles.urgent : ''}`} role="timer" aria-label={`${left} seconds left`}>
      <svg viewBox="0 0 50 50" aria-hidden="true">
        <circle cx="25" cy="25" r="22.5" className={styles.track} />
        {left > 0 && (
          <circle
            cx="25"
            cy="25"
            r="22.5"
            pathLength={1}
            className={styles.time}
            strokeDasharray="1 1"
            strokeDashoffset={share - 1}
          />
        )}
      </svg>
      <span key={urgent ? left : undefined} aria-hidden="true">
        {String(left).padStart(2, '0')}
      </span>
    </div>
  );
}

const megabytes = (mb: number) => (mb >= 1000 ? `${mb / 1000}GB` : `${mb}MB`);

/** `percent` moves towards `target`. Assistive technology is only told the target. */
function RewardBar({ percent, target }: { percent: number; target: number }) {
  return (
    <div className={styles.rewardBar}>
      <p>
        <span>Data reward:</span>
        <span className={styles.amount}>
          {megabytes(Math.round((REWARD_MB * percent) / 100))} / {megabytes(REWARD_MB)}
        </span>
      </p>
      <div
        className={styles.bar}
        role="progressbar"
        aria-label="Data reward"
        aria-valuenow={target}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <span className={styles.fill} style={{ transform: `scaleX(${percent / 100})` }} />
        <span className={`${styles.percent} ${percent === 100 ? styles.full : ''}`}>{Math.round(percent)}%</span>
      </div>
    </div>
  );
}

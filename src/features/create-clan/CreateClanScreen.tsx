import { useEffect, useRef, useState } from 'react';
import { Navigate, useBlocker, useNavigate, useParams } from 'react-router';
import glow from '@/assets/clans/success-glow.png';
import caretLeft from '@/assets/icons/caret-left.svg';
import success from '@/assets/icons/success.svg';
import { useGoBack } from '@/components/BackButton';
import { Button } from '@/components/Button';
import { LoadError } from '@/components/LoadError';
import { useToast } from '@/components/Toast';
import { useClans } from '@/features/clan/ClansProvider';
import { useTribes } from '@/features/tribe/TribesProvider';
import type { Tribe } from '@/features/tribe/types';
import styles from './CreateClan.module.css';
import { completeSteps, emptyForm, toDraft, type ClanForm } from './form';
import { ReviewStep, RulesStep, SetupStep, TypeStep, VideoStep } from './steps';
import { TermsSheet } from './TermsSheet';

/** Figma 22718:62346 (terms), then the five frames from 21645:92885 to 21669:69606. */
export function CreateClanScreen() {
  const { tribeId } = useParams();
  const { status, tribes, joinedIds, retry } = useTribes();
  if (status === 'error') return <LoadError what="this tribe" onRetry={retry} />;
  if (status === 'loading') return <main className={styles.screen} aria-busy="true" />;
  const tribe = tribes.find(({ id }) => id === tribeId);
  if (!tribe || !joinedIds.includes(tribe.id)) return <Navigate to="/" replace />;
  return <CreateClan tribe={tribe} />;
}

const REVIEW = 4;

function CreateClan({ tribe }: { tribe: Tribe }) {
  const { create } = useClans();
  const navigate = useNavigate();
  const leave = useGoBack(`/tribes/${tribe.id}`);
  const showToast = useToast();
  const [form, setForm] = useState<ClanForm>(emptyForm);
  const [agreed, setAgreed] = useState(false);
  const [step, setStep] = useState(0);
  /** Changing an answer from the review, which Next and Back then return to. */
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [submitted, setSubmitted] = useState<string>();
  const main = useRef<HTMLElement>(null);
  const videoUrl = useObjectUrl(form.video);

  const complete = completeSteps(form);
  const update = (change: Partial<ClanForm>) => setForm((current) => ({ ...current, ...change }));

  function show(next: number) {
    setStep(next);
    if (next === REVIEW) setEditing(false);
  }

  function next() {
    // An edit can leave another step unfinished, such as the fee after switching to Premium.
    const unfinished = complete.indexOf(false);
    if (editing) show(unfinished === -1 ? REVIEW : unfinished);
    else show(step + 1);
  }

  function back() {
    if (editing && !complete.includes(false)) show(REVIEW);
    else if (step === 0) leave();
    else show(step - 1);
  }

  // The device's own back button also moves one step, instead of dropping the draft.
  const blocker = useBlocker(({ historyAction }) => historyAction === 'POP' && agreed && !submitted && (step > 0 || saving));
  useEffect(() => {
    if (blocker.state !== 'blocked') return;
    blocker.reset();
    if (!saving) back();
  });

  useEffect(() => {
    window.scrollTo(0, 0);
    if (agreed) main.current?.querySelector('h1')?.focus({ preventScroll: true });
  }, [step, agreed, submitted]);

  async function submit() {
    setSaving(true);
    try {
      setSubmitted((await create(tribe.id, toDraft(form))).name);
    } catch {
      showToast("Couldn't submit your Clan", { label: 'Try again', onSelect: () => void submit() });
    } finally {
      setSaving(false);
    }
  }

  if (submitted) {
    return (
      <main ref={main} className={styles.success} style={{ backgroundImage: `url("${glow}")` }}>
        <span className={styles.tick}>
          <img src={success} alt="" />
        </span>
        <h1 tabIndex={-1}>Request submitted</h1>
        <p>Your request to create {submitted} is pending approval from the Admin.</p>
        <div className={styles.done}>
          <Button variant="primary" large onClick={() => navigate(`/tribes/${tribe.id}?tab=mine`, { replace: true })}>
            Done
          </Button>
        </div>
      </main>
    );
  }

  const props = { form, update };
  return (
    <main ref={main} className={styles.screen}>
      <div className={styles.bar}>
        <button type="button" className={styles.back} aria-label="Back" disabled={saving} onClick={back}>
          <img src={caretLeft} alt="" />
        </button>
        <div
          className={styles.progress}
          role="progressbar"
          aria-label="Create clan"
          aria-valuemin={1}
          aria-valuemax={4}
          aria-valuenow={Math.min(step + 1, 4)}
        >
          {[0, 1, 2, 3].map((index) => (
            <span key={index} data-done={index <= step} />
          ))}
        </div>
        {step === REVIEW ? (
          <Button variant="primary" className={styles.next} busy={saving} onClick={() => void submit()}>
            Submit
          </Button>
        ) : (
          <Button variant="primary" className={styles.next} disabled={!complete[step]} onClick={next}>
            Next
          </Button>
        )}
      </div>

      {step === 0 && <TypeStep {...props} />}
      {step === 1 && <SetupStep {...props} />}
      {step === 2 && <VideoStep {...props} videoUrl={videoUrl} />}
      {step === 3 && <RulesStep {...props} />}
      {step === REVIEW && (
        <ReviewStep
          {...props}
          tribe={tribe}
          videoUrl={videoUrl}
          onEdit={(index) => {
            setEditing(true);
            show(index);
          }}
        />
      )}
      {!agreed && <TermsSheet onAccept={() => setAgreed(true)} onDismiss={leave} />}
    </main>
  );
}

function useObjectUrl(file?: File) {
  const [url, setUrl] = useState<string>();
  useEffect(() => {
    if (!file) return setUrl(undefined);
    const created = URL.createObjectURL(file);
    setUrl(created);
    return () => URL.revokeObjectURL(created);
  }, [file]);
  return url;
}

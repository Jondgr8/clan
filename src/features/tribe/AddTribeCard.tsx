import { useEffect, useRef, useState, type FormEvent } from 'react';
import styles from './AddTribeCard.module.css';

const MAX_LENGTH = 40;

interface AddTribeCardProps {
  existingNames: string[];
  onAdd: (name: string) => Promise<unknown>;
}

const normalise = (name: string) => name.replace(/\s+/g, ' ').trim().toLowerCase();

function PlusIcon() {
  return (
    <span className={styles.plus} aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
        <path d="M12 6.4v11.2M6.4 12h11.2" />
      </svg>
    </span>
  );
}

/** The dashed tile. Tapping it turns the label into a name field, in place. */
export function AddTribeCard({ existingNames, onAdd }: AddTribeCardProps) {
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const restoreFocus = useRef(false);

  useEffect(() => {
    if (editing) inputRef.current?.focus();
    else if (restoreFocus.current) {
      restoreFocus.current = false;
      triggerRef.current?.focus({ preventScroll: true });
    }
  }, [editing]);

  function close() {
    restoreFocus.current = true;
    setEditing(false);
    setName('');
    setError('');
  }

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (saving) return;
    const clean = name.replace(/\s+/g, ' ').trim();
    if (clean.length < 2) return fail('Enter a tribe name');
    if (existingNames.some((existing) => normalise(existing) === normalise(clean))) {
      return fail('That tribe already exists');
    }
    setSaving(true);
    setError('');
    try {
      await onAdd(clean);
      close();
    } catch {
      fail("Couldn't add. Try again");
    } finally {
      setSaving(false);
    }
  }

  function fail(message: string) {
    setError(message);
    inputRef.current?.focus();
  }

  if (!editing) {
    return (
      <button ref={triggerRef} type="button" className={styles.tile} onClick={() => setEditing(true)}>
        <Outline />
        <PlusIcon />
        <span className={styles.label}>Add tribe</span>
      </button>
    );
  }

  return (
    <form
      className={styles.tile}
      onSubmit={submit}
      noValidate
      aria-busy={saving}
      onKeyDown={(event) => event.key === 'Escape' && !saving && close()}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget) && !name.trim() && !saving) {
          setEditing(false);
          setError('');
        }
      }}
    >
      <Outline />
      <button type="submit" className={styles.submit} aria-label="Add tribe" data-saving={saving || undefined}>
        <PlusIcon />
      </button>
      <input
        ref={inputRef}
        className={styles.input}
        value={name}
        onChange={(event) => {
          setName(event.target.value);
          setError('');
        }}
        placeholder="Tribe name"
        aria-label="Tribe name"
        aria-invalid={error !== ''}
        aria-describedby="add-tribe-error"
        maxLength={MAX_LENGTH}
        readOnly={saving}
        autoComplete="off"
        autoCapitalize="words"
        enterKeyHint="done"
      />
      <span id="add-tribe-error" className={styles.error} role="alert">
        {error}
      </span>
    </form>
  );
}

/** SVG rather than CSS `dashed`, whose dash length browsers choose themselves. */
function Outline() {
  return (
    <svg className={styles.outline} aria-hidden="true">
      <rect width="100%" height="100%" />
    </svg>
  );
}

import { useLayoutEffect, useRef, useState, type FormEvent } from 'react';
import cancel from '@/assets/icons/cancel.svg';
import userAdd from '@/assets/icons/user-add.svg';
import { Button } from '@/components/Button';
import { Success } from '@/components/Success';
import styles from './ClaimReward.module.css';
import { kenyanMobile, PHONE_EXAMPLE, PROVIDERS, spacedMobile, type Provider } from './kenya';

export interface Delivery {
  provider: Provider;
  phone: string;
}

interface ClaimRewardProps {
  /** What was won, e.g. "1GB". */
  amount: string;
  /** Sends the reward. Rejects if it couldn't be sent. */
  onSend: (delivery: Delivery) => Promise<void>;
  onClose: () => void;
}

/** Contact Picker, so far only in Chrome on Android. */
interface ContactPicker {
  select: (properties: ['tel']) => Promise<{ tel?: string[] }[]>;
}
const contacts = (navigator as Navigator & { contacts?: ContactPicker }).contacts;

const sentAt = new Intl.DateTimeFormat('en-KE', { dateStyle: 'medium', timeStyle: 'short' });

/** Figma 21346:145440, 21362:146178 (network picked) and 21353:145761, with Kenyan networks and numbers. */
export function ClaimReward({ amount, onSend, onClose }: ClaimRewardProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState<(Delivery & { at: number }) | null>(null);

  // Layout effect, so close() runs while still attached and focus returns to where it was.
  useLayoutEffect(() => {
    const element = dialog.current!;
    element.showModal();
    element.focus();
    return () => element.close();
  }, []);

  return (
    <dialog
      ref={dialog}
      className={styles.claim}
      aria-label="Claim reward"
      tabIndex={-1}
      onCancel={(event) => {
        event.preventDefault();
        if (!sending) onClose();
      }}
    >
      {sent ? (
        <Claimed amount={amount} {...sent} onDone={onClose} />
      ) : (
        <DeliveryForm
          amount={amount}
          sending={sending}
          onClose={onClose}
          onSubmit={async (delivery) => {
            setSending(true);
            try {
              await onSend(delivery);
              setSent({ ...delivery, at: Date.now() });
            } finally {
              setSending(false);
            }
          }}
        />
      )}
    </dialog>
  );
}

interface DeliveryFormProps {
  amount: string;
  sending: boolean;
  onSubmit: (delivery: Delivery) => Promise<void>;
  onClose: () => void;
}

function DeliveryForm({ amount, sending, onSubmit, onClose }: DeliveryFormProps) {
  const [provider, setProvider] = useState<Provider | null>(null);
  const [number, setNumber] = useState('');
  const [checked, setChecked] = useState(false);
  const [failed, setFailed] = useState(false);
  const phone = kenyanMobile(number);
  const invalid = checked && number.trim() !== '' && !phone;

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (!provider || !phone || sending) return;
    setFailed(false);
    try {
      await onSubmit({ provider, phone });
    } catch {
      setFailed(true);
    }
  };

  const pickContact = async () => {
    try {
      const [contact] = await contacts!.select(['tel']);
      if (contact?.tel?.[0]) {
        setNumber(contact.tel[0]);
        setChecked(true);
      }
    } catch {
      // Dismissed, or not allowed: the number can still be typed
    }
  };

  return (
    <form className={styles.form} noValidate onSubmit={submit}>
      <div className={styles.toolbar}>
        <button type="button" className={styles.close} aria-label="Close" disabled={sending} onClick={onClose}>
          <img src={cancel} alt="" />
        </button>
      </div>
      <header>
        <h2>{amount} unlocked 🎉</h2>
        <p>Enter the phone number to receive the data</p>
      </header>
      <div className={styles.fields}>
        <fieldset disabled={sending}>
          <legend>Service Provider</legend>
          <div className={styles.providers}>
            {PROVIDERS.map((name) => (
              <label key={name} className={styles.provider}>
                <input
                  type="radio"
                  name="provider"
                  value={name}
                  checked={provider === name}
                  onChange={() => setProvider(name)}
                />
                {name}
              </label>
            ))}
          </div>
        </fieldset>
        <div>
          <label htmlFor="claim-phone">Phone Number</label>
          <div className={styles.phone} data-invalid={invalid}>
            <input
              id="claim-phone"
              type="tel"
              autoComplete="tel"
              placeholder={`e.g ${PHONE_EXAMPLE}`}
              value={number}
              disabled={sending}
              aria-invalid={invalid}
              aria-describedby={invalid ? 'claim-phone-error' : undefined}
              onChange={(event) => setNumber(event.target.value)}
              onBlur={() => setChecked(true)}
              onFocus={() => setChecked(false)}
            />
            {contacts ? (
              <button type="button" aria-label="Choose from contacts" disabled={sending} onClick={pickContact}>
                <img src={userAdd} alt="" />
              </button>
            ) : (
              <img src={userAdd} alt="" />
            )}
          </div>
          {invalid && (
            <p id="claim-phone-error" className={styles.error} role="alert">
              Enter a Kenyan mobile number, like {spacedMobile(PHONE_EXAMPLE)}
            </p>
          )}
        </div>
      </div>
      <div>
        {failed && (
          <p className={styles.error} role="alert">
            Couldn't send your {amount}. It's still yours, so try again.
          </p>
        )}
        <Button type="submit" variant="primary" className={styles.submit} busy={sending} disabled={!provider || !phone}>
          {sending ? 'Sending…' : 'Continue'}
        </Button>
      </div>
    </form>
  );
}

interface ClaimedProps extends Delivery {
  amount: string;
  at: number;
  onDone: () => void;
}

function Claimed({ amount, provider, phone, at, onDone }: ClaimedProps) {
  const [detailed, setDetailed] = useState(false);
  return (
    <Success
      title="Reward Claimed!"
      message={`Your ${amount} data is on the way. You'll receive an SMS confirmation shortly.`}
      actions={
        <>
          <Button
            variant="secondary"
            aria-expanded={detailed}
            aria-controls="claim-details"
            onClick={() => setDetailed(!detailed)}
          >
            {detailed ? 'Hide details' : 'View details'}
          </Button>
          <Button variant="primary" onClick={onDone}>
            Done
          </Button>
        </>
      }
    >
      {detailed ? (
        <dl id="claim-details" className={styles.details}>
          <div>
            <dt>Reward</dt>
            <dd>{amount} data</dd>
          </div>
          <div>
            <dt>Service Provider</dt>
            <dd>{provider}</dd>
          </div>
          <div>
            <dt>Phone Number</dt>
            <dd>{spacedMobile(phone)}</dd>
          </div>
          <div>
            <dt>Date</dt>
            <dd>{sentAt.format(at)}</dd>
          </div>
        </dl>
      ) : (
        <span className={styles.amount}>{amount}</span>
      )}
    </Success>
  );
}

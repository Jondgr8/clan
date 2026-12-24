import { useState } from 'react';
import logo from '@/assets/icons/logo.svg';
import { Button } from '@/components/Button';
import { Icon } from '@/components/Icon';
import { Sheet } from '@/components/Sheet';
import styles from './TermsSheet.module.css';

/** Add each document's address here once it is published. */
const POLICIES: { name: string; url?: string }[] = [
  { name: 'Terms of Service' },
  { name: 'Privacy Policy' },
  { name: 'Sensitive Content Policy' },
];

/** Figma 22718:62218. */
export function TermsSheet({ onAccept, onDismiss }: { onAccept: () => void; onDismiss: () => void }) {
  const [agreed, setAgreed] = useState(false);
  const [missing, setMissing] = useState<string>();

  return (
    <Sheet labelledBy="terms-title" onDismiss={onDismiss}>
      <div className={styles.terms}>
        <span className={styles.logo}>
          <img src={logo} alt="" />
        </span>
        <h2 id="terms-title" className={styles.title}>
          Review terms to continue
        </h2>
        <p className={styles.text}>We encourage you to read our terms in full</p>
        <ul className={styles.links}>
          {POLICIES.map(({ name, url }) => (
            <li key={name}>
              {url ? (
                <a href={url} target="_blank" rel="noreferrer">
                  {name} <Icon name="export" />
                </a>
              ) : (
                <button type="button" onClick={() => setMissing(name)}>
                  {name} <Icon name="export" />
                </button>
              )}
            </li>
          ))}
        </ul>
        <p className={styles.missing} role="status">
          {missing && `The ${missing} isn't published yet.`}
        </p>
        <label className={styles.agree}>
          <input type="checkbox" checked={agreed} onChange={(event) => setAgreed(event.target.checked)} />
          <span>
            By checking the box, you have reviewed and agree to our Terms of Service, Sensitive content policy and Privacy
            Policy
          </span>
        </label>
        <Button variant="primary" className={styles.continue} disabled={!agreed} onClick={onAccept}>
          Continue
        </Button>
      </div>
    </Sheet>
  );
}

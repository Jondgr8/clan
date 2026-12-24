import { useEffect, useRef, type ReactNode } from 'react';
import { ConfettiBurst } from './ConfettiBurst';
import { PartyPopper } from './PartyPopper';
import styles from './Success.module.css';

interface SuccessProps {
  title: string;
  message: string;
  /** Between the message and the buttons. */
  children?: ReactNode;
  /** One button, or two side by side. */
  actions: ReactNode;
}

/** The one success layout: illustration, words and buttons together as a group. */
export function Success({ title, message, children, actions }: SuccessProps) {
  const heading = useRef<HTMLHeadingElement>(null);
  // So screen readers announce it
  useEffect(() => heading.current?.focus({ preventScroll: true }), []);

  return (
    <div className={styles.page}>
      <ConfettiBurst className={styles.confetti} />
      <div className={styles.success}>
        <PartyPopper className={styles.art} />
        <h1 ref={heading} tabIndex={-1}>
          {title}
        </h1>
        <p>{message}</p>
        {children}
        <div className={styles.actions}>{actions}</div>
      </div>
    </div>
  );
}

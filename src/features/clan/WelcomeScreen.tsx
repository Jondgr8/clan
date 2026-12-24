import { useEffect, useRef, type CSSProperties } from 'react';
import { useNavigate } from 'react-router';
import userIcon from '@/assets/icons/user.svg';
import glow from '@/assets/welcome/glow.svg';
import { Button } from '@/components/Button';
import type { Clan } from './types';
import styles from './WelcomeScreen.module.css';

const files = import.meta.glob<string>('@/assets/welcome/face-*.webp', { eager: true, query: '?url', import: 'default' });
/** Clockwise from the top. */
const faces = Array.from({ length: 12 }, (_, index) => Object.entries(files).find(([path]) => path.endsWith(`/face-${index + 1}.webp`))![1]);

/** Figma 23153:98182. Shown once, right after joining a Clan. */
export function WelcomeScreen({ clan }: { clan: Clan }) {
  const navigate = useNavigate();
  const heading = useRef<HTMLHeadingElement>(null);
  // So screen readers announce it
  useEffect(() => heading.current?.focus({ preventScroll: true }), []);

  return (
    <main className={styles.screen}>
      <div className={styles.ring}>
        {faces.map((face, index) => (
          <span key={face} className={styles.spoke} style={{ '--turn': `${index * 30}deg` } as CSSProperties}>
            {/* The lower half is turned back, as in the design */}
            <img src={face} width={108} height={108} alt="" className={index >= 6 ? styles.flipped : undefined} />
          </span>
        ))}
        <img className={styles.clan} src={clan.avatar} width={264} height={264} alt="" />
      </div>
      <h1 ref={heading} tabIndex={-1} className={styles.title}>
        Welcome to the Clan
      </h1>
      <p className={styles.text}>
        Connect with members, join exclusive discussions, access shared resources, and take part in Clan events.
      </p>
      <section className={styles.card}>
        <img className={styles.glow} src={glow} alt="" />
        <div className={styles.cardBody}>
          <div className={styles.avatars}>
            <img src={clan.avatar} width={264} height={264} alt="" />
            <span>
              <img src={userIcon} alt="" />
            </span>
          </div>
          <h2>You’re part of the clan now.</h2>
          <p>Your membership is active. Enjoy exclusive conversations, resources, events, and access to the Clan community.</p>
        </div>
      </section>
      <Button variant="primary" large className={styles.explore} onClick={() => navigate(`/clans/${clan.id}`, { replace: true })}>
        Explore the Clan
      </Button>
    </main>
  );
}

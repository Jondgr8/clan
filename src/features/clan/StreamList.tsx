import { Link } from 'react-router';
import { Icon } from '@/components/Icon';
import styles from './StreamList.module.css';
import type { Clan } from './types';

const ROWS = [
  { kind: 'Documentary', title: 'Documentaries' },
  { kind: 'Interview', title: 'Interviews' },
] as const;

/** The rows of Figma 22543:164309, inside the Clan's Streams tab. */
export function StreamList({ clan }: { clan: Clan }) {
  const { streams } = clan.content!;
  return (
    <div className={styles.rows}>
      {ROWS.map(({ kind, title }) => {
        const row = streams.filter((stream) => stream.kind === kind);
        if (row.length === 0) return null;
        return (
          <section key={kind} aria-label={title}>
            <h2>{title}</h2>
            <ul>
              {row.map((stream) => (
                <li key={stream.id}>
                  <Link to={`/clans/${clan.id}/streams/${stream.id}`}>
                    <span className={styles.cover}>
                      <img src={stream.cover} alt="" />
                      <span className={styles.play}>
                        <Icon name="play" />
                      </span>
                    </span>
                    <strong>{stream.title}</strong>
                    <span className={styles.facts}>
                      {stream.by} · {stream.length}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}

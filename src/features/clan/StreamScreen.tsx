import { useState } from 'react';
import { useNavigate } from 'react-router';
import { useGoBack } from '@/components/BackButton';
import { Button } from '@/components/Button';
import { Icon } from '@/components/Icon';
import { useToast } from '@/components/Toast';
import { useActivity } from './activity';
import { shareStream } from './shareStream';
import { StreamPlayer } from './StreamPlayer';
import styles from './StreamScreen.module.css';
import type { Clan, Stream } from './types';

/** Figma 24533:70594. The videos belong to their publishers, so there is no Download. */
export function StreamScreen({ clan, stream }: { clan: Clan; stream: Stream }) {
  const back = useGoBack(`/clans/${clan.id}?tab=streams`);
  const navigate = useNavigate();
  const showToast = useToast();
  const { activity, giveThumb } = useActivity(clan.id);
  const [playing, setPlaying] = useState(false);
  const thumb = activity.thumbs[stream.id];

  function play() {
    if (navigator.onLine) setPlaying(true);
    else showToast('Connect to the internet to watch this video');
  }

  return (
    <main className={styles.screen}>
      <button type="button" className={styles.cover} aria-label={`Play ${stream.title}`} onClick={play}>
        <img src={stream.cover} alt="" />
        <span>
          <Icon name="play" />
        </span>
      </button>
      <button type="button" className={styles.back} aria-label="Back" onClick={back}>
        <Icon name="chevron-20" />
      </button>
      <div className={styles.about}>
        <p className={styles.kind}>
          {stream.kind} · {clan.name}
        </p>
        <h1>{stream.title}</h1>
        <p className={styles.text}>{stream.text}</p>
        <p className={styles.facts}>
          {stream.length} · {stream.by} on YouTube · {stream.year}
        </p>
        <div className={styles.actions}>
          <button type="button" aria-label="Like" aria-pressed={thumb === 'up'} onClick={() => giveThumb(stream.id, 'up')}>
            <Icon name="thumbs-up" />
          </button>
          <button type="button" aria-label="Dislike" aria-pressed={thumb === 'down'} onClick={() => giveThumb(stream.id, 'down')}>
            <Icon name="thumbs-down" />
          </button>
          <button type="button" aria-label="Share" onClick={() => void shareStream(stream).then((message) => message && showToast(message))}>
            <Icon name="export" />
          </button>
        </div>
        <Button variant="primary" className={styles.play} onClick={play}>
          <Icon name="play" />
          Play
        </Button>
      </div>
      {playing && (
        <StreamPlayer
          streams={clan.content!.streams}
          start={stream}
          onClose={(last) => {
            setPlaying(false);
            if (last !== stream) navigate(`/clans/${clan.id}/streams/${last.id}`, { replace: true });
          }}
        />
      )}
    </main>
  );
}

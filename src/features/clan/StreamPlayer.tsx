import { useEffect, useLayoutEffect, useRef, useState, type PointerEvent, type ReactNode } from 'react';
import { Icon } from '@/components/Icon';
import { BUFFERING, loadYouTube, PLAYING, type YouTubePlayer } from '@/lib/youtube';
import { shareStream, youtubeUrl } from './shareStream';
import styles from './StreamPlayer.module.css';
import type { Stream } from './types';

const clock = (seconds: number) => `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`;

interface StreamPlayerProps {
  streams: Stream[];
  start: Stream;
  /** Given the video that was on. */
  onClose: (last: Stream) => void;
}

function showSubtitles(player: YouTubePlayer, show: boolean) {
  if (show) player.loadModule('captions');
  player.setOption('captions', 'track', show ? { languageCode: 'en' } : {});
}

/**
 * Plays the Clan's videos over the whole screen, with the app's own controls. They sit around the
 * picture and never on it: YouTube does not allow anything in front of its player.
 */
export function StreamPlayer({ streams, start, onClose }: StreamPlayerProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const player = useRef<YouTubePlayer>(null);
  const [stream, setStream] = useState(start);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [subtitles, setSubtitles] = useState(false);
  const [browsing, setBrowsing] = useState(false);
  const [landscape, setLandscape] = useState(false);
  const [message, setMessage] = useState<string>();
  const [attempt, setAttempt] = useState(0);
  const current = useRef(stream);
  const wantsSubtitles = useRef(false);
  const ready = status === 'ready';
  const next = streams[(streams.indexOf(stream) + 1) % streams.length];

  // Layout effect, so close() runs while still attached and focus returns to the Play button.
  useLayoutEffect(() => {
    const element = dialog.current!;
    element.showModal();
    return () => element.close();
  }, []);

  useEffect(() => {
    let wanted = true;
    let created: YouTubePlayer | undefined;
    // YouTube replaces this element with its own
    const place = document.createElement('div');
    frame.current!.append(place);
    loadYouTube().then(
      ({ Player }) => {
        if (!wanted) return;
        created = new Player(place, {
          host: 'https://www.youtube-nocookie.com',
          videoId: current.current.youtubeId,
          width: '100%',
          height: '100%',
          playerVars: { autoplay: 1, controls: 0, playsinline: 1, rel: 0, fs: 0, disablekb: 1, origin: window.location.origin },
          events: {
            onReady: () => {
              if (!wanted) return;
              player.current = created!;
              setStatus('ready');
            },
            onStateChange: ({ data }) => {
              // Buffering is part of playing, so the button does not flicker
              if (data !== BUFFERING) setPlaying(data === PLAYING);
              if (data === PLAYING) showSubtitles(created!, wantsSubtitles.current);
            },
            // YouTube turns subtitles on by itself for some people, so it is told what the button says
            onApiChange: () => {
              if (!wantsSubtitles.current) showSubtitles(created!, false);
            },
            onError: () => setStatus('error'),
          },
        });
      },
      () => wanted && setStatus('error'),
    );
    const frameElement = frame.current!;
    return () => {
      wanted = false;
      player.current = null;
      created?.destroy();
      frameElement.replaceChildren();
    };
  }, [attempt]);

  useEffect(() => {
    if (!ready) return;
    const timer = setInterval(() => {
      setTime(player.current?.getCurrentTime() || 0);
      setDuration(player.current?.getDuration() || 0);
    }, 250);
    return () => clearInterval(timer);
  }, [ready]);

  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(() => setMessage(undefined), 3000);
    return () => clearTimeout(timer);
  }, [message]);

  function toggle() {
    if (playing) player.current?.pauseVideo();
    else player.current?.playVideo();
  }

  function seek(seconds: number) {
    // Asked of the player, as the length on screen may not be there yet
    const to = Math.min(Math.max(seconds, 0), player.current?.getDuration() || Infinity);
    player.current?.seekTo(to, true);
    setTime(to);
  }

  /** To where the finger is on the bar. By itself, a bar on its side takes a finger's movement for scrolling. */
  function seekTo({ currentTarget, clientX, clientY }: PointerEvent<HTMLElement>) {
    const { left, top, width, height } = currentTarget.getBoundingClientRect();
    seek((width > height ? (clientX - left) / width : (clientY - top) / height) * (player.current?.getDuration() || 0));
  }

  const skip = (seconds: number) => seek((player.current?.getCurrentTime() || 0) + seconds);

  function watch(other: Stream) {
    current.current = other;
    setStream(other);
    setTime(0);
    setDuration(0);
    setBrowsing(false);
    if (ready) player.current?.loadVideoById(other.youtubeId);
    else retry();
  }

  function retry() {
    setStatus('loading');
    setPlaying(false);
    setAttempt((count) => count + 1);
  }

  function toggleSubtitles() {
    wantsSubtitles.current = !subtitles;
    if (player.current) showSubtitles(player.current, !subtitles);
    setSubtitles(!subtitles);
    setMessage(subtitles ? 'Subtitles off' : 'Subtitles on, where the video has them');
  }

  return (
    <dialog
      ref={dialog}
      className={styles.player}
      aria-label={stream.title}
      onCancel={(event) => {
        event.preventDefault();
        onClose(stream);
      }}
      onKeyDown={(event) => {
        // Buttons and the progress bar have their own keys
        if (!ready || (event.target as HTMLElement).closest('input')) return;
        if (event.key === 'ArrowLeft') skip(-10);
        if (event.key === 'ArrowRight') skip(10);
      }}
    >
      <div className={`${styles.turn} ${landscape ? styles.landscape : ''}`}>
        <div className={styles.screen}>
          <header className={styles.top}>
            <h2>{stream.title}</h2>
            <button type="button" aria-label="Close player" onClick={() => onClose(stream)}>
              <Icon name="close" />
            </button>
          </header>

          <div className={styles.stage}>
            <div ref={frame} className={styles.frame} hidden={status === 'error'} aria-busy={status === 'loading'} />
            {status === 'error' && (
              <div className={styles.error}>
                <p>This video can’t play right now. Check your connection.</p>
                <button type="button" onClick={retry}>
                  Try again
                </button>
                <a href={youtubeUrl(stream)} target="_blank" rel="noreferrer">
                  Open in YouTube
                </a>
              </div>
            )}
          </div>

          {browsing ? (
            <ul className={styles.videos} aria-label="Videos">
              {streams.map((other) => (
                <li key={other.id}>
                  <button type="button" aria-current={other === stream || undefined} onClick={() => (other === stream ? setBrowsing(false) : watch(other))}>
                    <img src={other.cover} alt="" />
                    <strong>{other.title}</strong>
                    <span>{other === stream ? 'Now playing' : other.length}</span>
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <div className={styles.controls}>
              <div className={styles.transport}>
                <button type="button" aria-label="Back 10 seconds" disabled={!ready} onClick={() => skip(-10)}>
                  <Skip />
                </button>
                <button type="button" className={styles.toggle} aria-label={playing ? 'Pause' : 'Play'} disabled={!ready} onClick={toggle}>
                  <svg viewBox="0 0 48 48" aria-hidden="true">
                    <path fill="currentColor" d={playing ? 'M10 6h10v36H10zM28 6h10v36H28z' : 'M12 5l30 19-30 19z'} />
                  </svg>
                </button>
                <button type="button" aria-label="Forward 10 seconds" disabled={!ready} onClick={() => skip(10)}>
                  <Skip forward />
                </button>
              </div>
              <div className={styles.progress}>
                <div
                  className={styles.bar}
                  onPointerDown={(event) => {
                    if (!ready) return;
                    event.currentTarget.setPointerCapture(event.pointerId);
                    seekTo(event);
                  }}
                  onPointerMove={(event) => event.currentTarget.hasPointerCapture(event.pointerId) && seekTo(event)}
                >
                  <input
                    type="range"
                    min={0}
                    max={duration || 1}
                    step={1}
                    value={Math.min(time, duration || 1)}
                    disabled={!ready || !duration}
                    aria-label="Progress"
                    aria-valuetext={`${clock(time)} of ${clock(duration)}`}
                    style={{ backgroundSize: `${duration ? (time / duration) * 100 : 0}% 100%` }}
                    onChange={(event) => seek(Number(event.target.value))}
                  />
                </div>
                <span aria-label="Time left">{duration ? clock(duration - time) : stream.length}</span>
              </div>
            </div>
          )}

          <p role="status" className={styles.message}>
            {message}
          </p>
          <footer className={styles.actions}>
            <Action label="Videos" pressed={browsing} onClick={() => setBrowsing(!browsing)}>
              <path d="M3 10h14v10H3zM6 7h14v10M9 4h14v10" />
            </Action>
            <Action label="Subtitles" pressed={subtitles} disabled={!ready} onClick={toggleSubtitles}>
              <path d="M3 5h18v12h-5l-3 3v-3H3zM6 10h4M12 10h6M6 13h7M15 13h3" />
            </Action>
            <Action label="Share" onClick={() => void shareStream(stream).then(setMessage)}>
              <path d="M8 9H5v12h14V9h-3M12 15V3M8 6.5l4-4 4 4" />
            </Action>
            <Action label={landscape ? 'Portrait' : 'Landscape'} className={styles.rotate} onClick={() => setLandscape(!landscape)}>
              <path d="M10 13h11v7H10zM3 10V4h7v5M14 4h2a3 3 0 0 1 3 3v2M17 7.5L19 9.5l2-2" />
            </Action>
            <Action label="Next" onClick={() => watch(next)}>
              <path d="M5 4l12 8-12 8zM20 4v16" />
            </Action>
          </footer>
        </div>
      </div>
    </dialog>
  );
}

/** A circle that opens at the top, with an arrow and the number of seconds. */
function Skip({ forward = false }: { forward?: boolean }) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="2.5" transform={forward ? undefined : 'matrix(-1 0 0 1 48 0)'}>
        <path d="M37 14.5A18 18 0 1 1 26 9M24 3l6 6-6 6M31 3l6 6-6 6" />
      </g>
      <text x="24" y="32" textAnchor="middle" fontSize="14" fontWeight="700" fill="currentColor">
        10
      </text>
    </svg>
  );
}

interface ActionProps {
  label: string;
  className?: string;
  pressed?: boolean;
  disabled?: boolean;
  onClick: () => void;
  children: ReactNode;
}

function Action({ label, className, pressed, disabled, onClick, children }: ActionProps) {
  return (
    <button type="button" className={className} aria-pressed={pressed} disabled={disabled} onClick={onClick}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {children}
      </svg>
      {label}
    </button>
  );
}

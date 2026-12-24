import { useLayoutEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router';
import { Icon } from '@/components/Icon';
import { plural } from '@/lib/format';
import styles from './Gallery.module.css';
import type { Album, Clan, Doc, SharedLink, Stream } from './types';

/** Front and back of each folder, in the order they appear. */
const COLOURS = [
  ['#ffd000', '#dba800'],
  ['#3b82ff', '#1f62d6'],
  ['#ffa208', '#d98200'],
  ['#cdb6e6', '#ac92c9'],
  ['#ff6660', '#d1443f'],
  ['#4bcd8d', '#31a56d'],
];

/** Every photo, taking one from each album in turn so that the first ones show every event. */
function allPhotos(albums: Album[]): Album {
  const longest = Math.max(...albums.map(({ photos }) => photos.length));
  return {
    id: 'all',
    label: 'All photos',
    name: 'All photos',
    photos: Array.from({ length: longest }, (_, index) => albums.flatMap(({ photos }) => photos[index] ?? [])).flat(),
  };
}

export const GALLERY_KINDS = [
  { id: 'photos', label: 'Photos' },
  { id: 'videos', label: 'Videos' },
  { id: 'docs', label: 'Docs' },
  { id: 'links', label: 'Links' },
] as const;

export type GalleryKind = (typeof GALLERY_KINDS)[number]['id'];

export function GalleryKinds({ kind, onSelect }: { kind: GalleryKind; onSelect: (kind: GalleryKind) => void }) {
  return (
    <div className={styles.kinds} role="tablist" aria-label="Gallery">
      <span className={styles.thumb} style={{ translate: `${GALLERY_KINDS.findIndex(({ id }) => id === kind) * 100}%` }} />
      {GALLERY_KINDS.map(({ id, label }) => (
        <button key={id} type="button" role="tab" aria-selected={kind === id} aria-controls="clan-panel" onClick={() => onSelect(id)}>
          {label}
        </button>
      ))}
    </div>
  );
}

/** Figma 21695:73308, 21712:77220, 21712:76449 and 21712:78002, with the photos kept in folders. */
export function Gallery({ clan, kind }: { clan: Clan; kind: GalleryKind }) {
  const { albums, streams, docs, links } = clan.content!;
  if (kind === 'videos') return <Videos clanId={clan.id} streams={streams} />;
  if (kind === 'docs') return <Docs docs={docs} />;
  if (kind === 'links') return <Links links={links} />;
  return <Albums albums={albums} />;
}

function Videos({ clanId, streams }: { clanId: string; streams: Stream[] }) {
  return (
    <div className={styles.gallery}>
      <ul className={`${styles.photos} ${styles.videos}`} aria-label="Videos">
        {streams.map(({ id, title, cover, length }) => (
          <li key={id}>
            <Link to={`/clans/${clanId}/streams/${id}`} aria-label={`${title}, ${length}`}>
              <img src={cover} alt="" />
              <span>{length}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

const monthOf = (timestamp: number) => new Date(timestamp).toLocaleDateString('en', { month: 'long', year: 'numeric' });

/** Newest first, under the month they were shared in. */
function Docs({ docs }: { docs: Doc[] }) {
  const months = [...new Set(docs.map(({ sharedAt }) => monthOf(sharedAt)))];
  return (
    <div className={styles.docs}>
      {months.map((month) => {
        const title = month === monthOf(Date.now()) ? 'This month' : month;
        return (
          <section key={month} aria-label={title}>
            <h2>{title}</h2>
            <ul>
              {docs
                .filter(({ sharedAt }) => monthOf(sharedAt) === month)
                .map((doc) => (
                  <li key={doc.id}>
                    <a href={doc.url} target="_blank" rel="noreferrer">
                      <span className={styles.pdf} aria-hidden="true">
                        PDF
                      </span>
                      <span>
                        <strong>{doc.title}</strong>
                        <span>
                          {doc.pages} {plural(doc.pages, 'page')} · {doc.size} · PDF
                        </span>
                      </span>
                    </a>
                  </li>
                ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}

function Links({ links }: { links: SharedLink[] }) {
  return (
    <div className={styles.gallery}>
      <ul className={styles.links} aria-label="Links">
        {links.map(({ title, url, image }) => (
          <li key={url}>
            <a href={url} target="_blank" rel="noreferrer">
              <span className={styles.preview}>{image ? <img src={image} alt="" /> : <Icon name="link" />}</span>
              <strong>{title}</strong>
              <span className={styles.address}>{url}</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Albums({ albums }: { albums: Album[] }) {
  const [params, setParams] = useSearchParams();
  const folders = [allPhotos(albums), ...albums];
  const open = folders.find(({ id }) => id === params.get('album'));
  if (open) return <OpenFolder album={open} />;

  return (
    <div className={styles.gallery}>
      <div className={styles.heading}>
        <h2>Albums</h2>
        <p>
          {folders.length} {plural(folders.length, 'folder')}
        </p>
      </div>
      <ul className={styles.folders} aria-label="Albums">
        {folders.map((album, index) => (
          <li key={album.id}>
            <Folder
              album={album}
              colours={COLOURS[index % COLOURS.length]}
              onOpen={() => {
                params.set('album', album.id);
                setParams(params, { state: { fromFolders: true }, preventScrollReset: true });
              }}
            />
          </li>
        ))}
      </ul>
    </div>
  );
}

function Folder({ album, colours: [front, back], onOpen }: { album: Album; colours: string[]; onOpen: () => void }) {
  const { label, photos } = album;
  return (
    <button type="button" className={styles.folder} onClick={onOpen}>
      <svg viewBox="0 0 221 194" aria-hidden="true">
        <path fill={back} d="M0 38a10 10 0 0 1 10-10h62c5 0 8 1 11 5l9 12c3 4 6 5 11 5h97a10 10 0 0 1 10 10v90H0Z" />
      </svg>
      <span className={styles.peek}>
        {photos.slice(0, 3).map(({ src }) => (
          <span key={src}>
            <img src={src} alt="" />
          </span>
        ))}
      </span>
      <svg viewBox="0 0 221 194" aria-hidden="true" className={styles.front}>
        <path fill={front} d="M0 97a10 10 0 0 1 10-10h84c10 0 16-2 24-7l6-3c8-5 14-6 24-6h63a10 10 0 0 1 10 10v103a10 10 0 0 1-10 10H10a10 10 0 0 1-10-10Z" />
      </svg>
      <span className={styles.label}>
        <strong>{label}</strong>
        <span>
          {photos.length} {plural(photos.length, 'photo')}
        </span>
      </span>
      <img className={styles.badge} src={photos[photos.length - 1].src} alt="" />
    </button>
  );
}

function OpenFolder({ album: { name, photos } }: { album: Album }) {
  const [params, setParams] = useSearchParams();
  const { state } = useLocation();
  const navigate = useNavigate();
  const [open, setOpen] = useState<number | null>(null);

  function close() {
    if (state?.fromFolders) return void navigate(-1);
    params.delete('album');
    setParams(params, { replace: true, preventScrollReset: true });
  }

  return (
    <div className={styles.gallery}>
      <div className={styles.heading}>
        <button type="button" aria-label="All albums" onClick={close}>
          <Icon name="chevron-20" />
        </button>
        <h2>{name}</h2>
        <p>
          {photos.length} {plural(photos.length, 'photo')}
        </p>
      </div>
      <ul className={styles.photos} aria-label="Photos">
        {photos.map(({ src, alt }, index) => (
          <li key={src}>
            <button type="button" aria-label={`Open photo: ${alt}`} onClick={() => setOpen(index)}>
              <img src={src} alt="" loading="lazy" />
            </button>
          </li>
        ))}
      </ul>
      {open !== null && <PhotoViewer name={name} photos={photos} start={open} onClose={() => setOpen(null)} />}
    </div>
  );
}

interface PhotoViewerProps {
  name: string;
  photos: Album['photos'];
  start: number;
  onClose: () => void;
}

/** One photo at a time over the whole screen. Arrow keys and swipes move between them. */
function PhotoViewer({ name, photos, start, onClose }: PhotoViewerProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const touch = useRef<number | null>(null);
  const [index, setIndex] = useState(start);
  const photo = photos[index];
  const move = (step: number) => setIndex((current) => Math.min(Math.max(current + step, 0), photos.length - 1));

  // Layout effect, so close() runs while still attached and focus returns to the photo.
  useLayoutEffect(() => {
    const element = dialog.current!;
    element.showModal();
    return () => element.close();
  }, []);

  return (
    <dialog
      ref={dialog}
      className={styles.viewer}
      aria-label="Photo"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onKeyDown={(event) => {
        if (event.key === 'ArrowLeft') move(-1);
        if (event.key === 'ArrowRight') move(1);
      }}
      onTouchStart={(event) => {
        touch.current = event.touches.length === 1 ? event.touches[0].clientX : null;
      }}
      onTouchEnd={(event) => {
        if (touch.current === null) return;
        const distance = event.changedTouches[0].clientX - touch.current;
        if (Math.abs(distance) > 50) move(distance > 0 ? -1 : 1);
      }}
    >
      <div className={styles.top}>
        <p aria-live="polite">
          {index + 1} of {photos.length}
        </p>
        <button type="button" aria-label="Close" onClick={onClose}>
          <Icon name="close" />
        </button>
      </div>
      <img src={photo.src} alt={photo.alt} />
      <div className={styles.bottom}>
        <button type="button" aria-label="Previous photo" disabled={index === 0} onClick={() => move(-1)}>
          <Icon name="chevron-20" />
        </button>
        <p>{name}</p>
        <button type="button" aria-label="Next photo" className={styles.next} disabled={index === photos.length - 1} onClick={() => move(1)}>
          <Icon name="chevron-20" />
        </button>
      </div>
    </dialog>
  );
}

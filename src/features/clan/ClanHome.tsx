import { useRef, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router';
import userIcon from '@/assets/icons/user.svg';
import { useGoBack } from '@/components/BackButton';
import { ConfirmSheet } from '@/components/ConfirmSheet';
import { EmptyState } from '@/components/EmptyState';
import { Icon } from '@/components/Icon';
import { useToast } from '@/components/Toast';
import { longDate, plural } from '@/lib/format';
import { simulateSave } from '@/lib/simulate';
import styles from './ClanHome.module.css';
import { ClanMenu } from './ClanMenu';
import { useClans } from './ClansProvider';
import { EventsSheet } from './EventsSheet';
import { Gallery, GALLERY_KINDS, GalleryKinds, type GalleryKind } from './Gallery';
import { SampleNote } from './SampleNote';
import { StreamList } from './StreamList';
import { TopicList } from './TopicList';
import type { Clan } from './types';
import { useTabSwipe } from './useTabSwipe';

const TABS = [
  { id: 'topics', label: 'Topics' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'store', label: 'Store' },
  { id: 'members', label: 'Members' },
  { id: 'streams', label: 'Streams' },
] as const;

type Stop = { tab: (typeof TABS)[number]['id']; kind?: GalleryKind };

/** For Clans where nothing has been shared yet. Each says what it will hold in its own words. */
function emptyTabs({ name, holds }: Clan) {
  return {
    topics: {
      title: 'No topics yet',
      text: holds ? `Topics about ${holds.topics} will show up here.` : `Topics started in ${name} will show up here.`,
    },
    gallery: {
      title: 'Nothing in the gallery yet',
      text: holds ? `Shared ${holds.gallery} will show up here.` : `Photos, videos and files shared in ${name} will show up here.`,
    },
    store: {
      title: 'Nothing in the store yet',
      text: holds ? `${holds.store} from the Clan will show up here.` : `Products and services from ${name} will show up here.`,
    },
    streams: {
      title: 'No streams yet',
      text: holds ? `Live and recorded ${holds.streams} will show up here.` : `Live and recorded streams from ${name} will show up here.`,
    },
  };
}

/** Figma 21695:70943 in its member version, 23191:74617: the inside of a Clan. */
export function ClanHome({ clan }: { clan: Clan }) {
  const { leave } = useClans();
  const showToast = useToast();
  const navigate = useNavigate();
  const back = useGoBack(`/tribes/${clan.tribeId}`);
  const [params, setParams] = useSearchParams();
  const [sheet, setSheet] = useState<'events' | 'menu' | 'report' | 'leave' | null>(null);
  const [busy, setBusy] = useState(false);
  const topics = clan.content?.topics.length ?? 0;
  const tab = TABS.find(({ id }) => id === params.get('tab'))?.id ?? 'topics';
  const picture = <img className={styles.sheetPicture} src={clan.avatar} width={264} height={264} alt="" />;

  const hasGallery = Boolean(clan.content?.albums.length);
  const kind = tab === 'gallery' && hasGallery ? (GALLERY_KINDS.find(({ id }) => id === params.get('kind'))?.id ?? 'photos') : undefined;

  /** Every place a swipe can go, in order. The Gallery has one for each kind of thing in it. */
  const stops = TABS.flatMap(({ id }): Stop[] => (id === 'gallery' && hasGallery ? GALLERY_KINDS.map((item) => ({ tab: id, kind: item.id })) : [{ tab: id }]));
  const position = stops.findIndex((stop) => stop.tab === tab && stop.kind === kind);
  const [cameFrom, setCameFrom] = useState<'before' | 'after'>();
  const tabs = useRef<HTMLDivElement>(null);

  function show(stop: Stop) {
    const index = stops.findIndex((other) => other.tab === stop.tab && other.kind === stop.kind);
    if (index !== position) setCameFrom(index > position ? 'before' : 'after');
    // Start at the top of the new tab, when this one was scrolled past the tabs
    const top = tabs.current!.getBoundingClientRect().top;
    if (top < 0) window.scrollBy(0, top);
    params.set('tab', stop.tab);
    if (stop.kind) params.set('kind', stop.kind);
    else params.delete('kind');
    params.delete('album');
    setParams(params, { replace: true, preventScrollReset: true });
  }

  const selectTab = (id: Stop['tab']) => show(stops.find((stop) => stop.tab === id)!);
  const folderIsOpen = kind === 'photos' && params.has('album');
  const swipe = useTabSwipe(
    (step) => stops[position + step] !== undefined,
    // Swiping back from inside a folder closes it first
    (step) => show(folderIsOpen && step === -1 ? stops[position] : stops[position + step]),
  );

  async function confirm(action: () => Promise<void>, done: string, failed: string) {
    setBusy(true);
    try {
      await action();
      showToast(done);
    } catch {
      showToast(failed);
    }
    setBusy(false);
    setSheet(null);
  }

  return (
    <main className={styles.screen}>
      <div className={styles.hero} style={{ backgroundImage: `url("${clan.cover}")` }}>
        <div className={styles.toolbar}>
          <button type="button" aria-label="Back" onClick={back}>
            <Icon name="chevron-20" />
          </button>
          <Link to={`/clans/${clan.id}/chats`} aria-label="Chats">
            <Icon name="chat" />
          </Link>
          <button type="button" aria-label="Events" aria-haspopup="dialog" onClick={() => setSheet('events')}>
            <Icon name="calendar" />
          </button>
          <button type="button" aria-label="More" aria-haspopup="dialog" onClick={() => setSheet('menu')}>
            <Icon name="more" />
          </button>
        </div>
        <img className={styles.avatar} src={clan.avatar} width={264} height={264} alt="" />
      </div>

      <div className={styles.about}>
        <h1 className={styles.name}>{clan.name}</h1>
        <p className={styles.description}>{clan.description}</p>
        <div className={styles.facts}>
          <span>
            <Icon name="clock" />
            Created {longDate(clan.createdOn)}
          </span>
          <button type="button" onClick={() => selectTab('members')}>
            <Icon name="members-16" />
            {clan.members.toLocaleString('en')} Clan {plural(clan.members, 'member')}
            <Icon name="chevron" className={styles.right} />
          </button>
          <span>
            <Icon name="file" />
            {topics} {plural(topics, 'topic')} created
          </span>
        </div>
      </div>

      <div ref={tabs} className={styles.tabs} role="tablist" aria-label={clan.name}>
        {TABS.map(({ id, label }) => (
          <button key={id} type="button" role="tab" aria-selected={tab === id} aria-controls="clan-panel" onClick={() => selectTab(id)}>
            {label}
          </button>
        ))}
      </div>
      <div id="clan-panel" role="tabpanel" aria-label={TABS.find(({ id }) => id === tab)!.label} className={styles.panel} {...swipe.handlers}>
        {kind && <GalleryKinds kind={kind} onSelect={(id) => show({ tab: 'gallery', kind: id })} />}
        <div key={`${tab}-${kind}`} ref={swipe.panel} className={`${styles.page} ${cameFrom ? styles[cameFrom] : ''}`}>
          {tab === 'members' ? (
            <Members clan={clan} />
          ) : tab === 'topics' && topics > 0 ? (
            <TopicList clan={clan} />
          ) : kind ? (
            <Gallery clan={clan} kind={kind} />
          ) : tab === 'streams' && clan.content?.streams.length ? (
            <StreamList clan={clan} />
          ) : (
            <EmptyState {...emptyTabs(clan)[tab]} />
          )}
        </div>
      </div>

      {sheet === 'events' && <EventsSheet onClose={() => setSheet(null)} />}
      {sheet === 'menu' && (
        <ClanMenu
          isChief={clan.submittedAt !== undefined}
          onClose={() => setSheet(null)}
          onAbout={() => navigate(`/clans/${clan.id}/about`)}
          onReport={() => setSheet('report')}
          onLeave={() => setSheet('leave')}
        />
      )}
      {sheet === 'report' && (
        <ConfirmSheet
          picture={picture}
          title={`Report ${clan.name}?`}
          text="Let us know that something in this Clan isn’t right. You’ll stay a member."
          cancel="Cancel"
          confirm="Report clan"
          variant="danger"
          busy={busy}
          onCancel={() => setSheet(null)}
          onConfirm={() => void confirm(simulateSave, `Reported ${clan.name}`, "Couldn't send your report. Please try again.")}
        />
      )}
      {sheet === 'leave' && (
        <ConfirmSheet
          picture={picture}
          title={`Leave ${clan.name}?`}
          text="You’re about to leave this Clan. You’ll no longer have access to its conversations, resources and events."
          cancel="Stay in clan"
          confirm="Leave clan"
          variant="danger"
          busy={busy}
          onCancel={() => setSheet(null)}
          onConfirm={() =>
            void confirm(
              async () => {
                await leave(clan);
                navigate(`/tribes/${clan.tribeId}`, { replace: true });
              },
              `Left ${clan.name}`,
              `Couldn't leave ${clan.name}. Please try again.`,
            )
          }
        />
      )}
    </main>
  );
}

/** Figma 21695:72340. */
function Members({ clan }: { clan: Clan }) {
  const people = clan.people ?? [];
  const chief = people.find(({ isChief }) => isChief);
  const others = people.filter(({ isChief }) => !isChief);
  const isChief = clan.submittedAt !== undefined;
  const you = <Person name="You" />;
  const unnamed = clan.members - people.length - 1;

  return (
    <div className={styles.members}>
      {(chief || isChief) && (
        <section aria-label="Clan Chief">
          <h2>Clan Chief</h2>
          {isChief ? you : <Person {...chief!} />}
        </section>
      )}
      {!isChief && (
        <section aria-label="Clan Members">
          <h2>
            Clan Members <span>{clan.members.toLocaleString('en')}</span>
          </h2>
          {you}
          {others.map((person) => (
            <Person key={person.handle} {...person} />
          ))}
          {unnamed > 0 && (
            <p className={styles.unnamed}>
              and {unnamed.toLocaleString('en')} more {plural(unnamed, 'member')}
            </p>
          )}
          {clan.content?.isSample && <SampleNote>Sample members, for the demo.</SampleNote>}
        </section>
      )}
    </div>
  );
}

function Person({ name, handle, avatar }: { name: string; handle?: string; avatar?: string }) {
  return (
    <div className={styles.person}>
      <span className={styles.photo}>
        <img className={avatar ? undefined : styles.silhouette} src={avatar ?? userIcon} alt="" />
      </span>
      <p>
        {name}
        {handle && <span>@{handle}</span>}
      </p>
    </div>
  );
}

import { useState } from 'react';
import { Link, Navigate, useNavigate, useParams, useSearchParams } from 'react-router';
import { BackButton } from '@/components/BackButton';
import { Button } from '@/components/Button';
import { EmptyState } from '@/components/EmptyState';
import { Icon } from '@/components/Icon';
import { LoadError } from '@/components/LoadError';
import { ClanCard, ClanCardSkeleton, OwnClanCard, RequestCard } from '@/features/clan/ClanCard';
import { useClans } from '@/features/clan/ClansProvider';
import { filters, type FilterId } from '@/features/clan/filters';
import { JoinClanSheet } from '@/features/clan/JoinClanSheet';
import { isUnderReview, type Clan } from '@/features/clan/types';
import { MembershipSheet } from './MembershipSheet';
import styles from './TribeHomeScreen.module.css';
import { useTribes } from './TribesProvider';
import { TribeSwitcher } from './TribeSwitcher';
import { displayName, type Tribe } from './types';
import { useMembership } from './useMembership';

/** Figma 22491:154760. One joined tribe and its clans. */
export function TribeHomeScreen() {
  const { tribeId } = useParams();
  const { status, tribes, joinedIds, retry } = useTribes();

  if (status === 'error') return <LoadError what="this tribe" onRetry={retry} />;
  if (status === 'loading') return <main className={styles.screen} aria-busy="true" />;
  const tribe = tribes.find(({ id }) => id === tribeId);
  // Also where leaving the tribe ends up.
  if (!tribe || !joinedIds.includes(tribe.id)) return <Navigate to="/" replace />;
  return <TribeHome key={tribe.id} tribe={tribe} />;
}

const TABS = [
  { id: 'all', label: 'All Clans' },
  { id: 'mine', label: 'My Clans' },
  { id: 'requests', label: 'Join requests' },
] as const;

const EMPTY = {
  all: { title: 'No Clans here yet', text: 'There are no Clans here yet. Check back soon or be the first to create one.' },
  mine: { title: 'You haven’t joined any Clans yet', text: 'Join one from All Clans, or create your own.' },
  requests: { title: 'No join requests yet', text: 'Requests you send to join a Clan will show up here.' },
};

function TribeHome({ tribe }: { tribe: Tribe }) {
  const { busyIds, save } = useMembership();
  const navigate = useNavigate();
  const [params, setParams] = useSearchParams();
  const [sheet, setSheet] = useState<'switcher' | 'leave' | null>(null);
  const name = displayName(tribe);
  // In the URL, so coming back from a clan returns to the same tab.
  const tab = TABS.find(({ id }) => id === params.get('tab'))?.id ?? 'all';

  function selectTab(id: string) {
    params.set('tab', id);
    setParams(params, { replace: true, preventScrollReset: true });
  }

  return (
    <main className={styles.screen}>
      <header className={styles.header}>
        <BackButton fallback="/" />
        <h1 className={styles.heading}>
          <button type="button" className={styles.switcher} aria-haspopup="dialog" onClick={() => setSheet('switcher')}>
            <span className={styles.switcherName}>{name}</span>
            <Icon name="chevron" className={styles.down} />
          </button>
        </h1>
      </header>

      <Link to={`/tribes/${tribe.id}/chat`} className={styles.chat}>
        <span className={styles.chatPanel} style={{ background: tribe.tint }}>
          <img src={tribe.illustration} width={640} height={640} alt="" />
        </span>
        <span className={styles.chatBody}>
          <span>
            <span className={styles.chatTitle}>Join the general chat</span>
            <span className={styles.chatText}>
              Connect, share, and join conversations <br />
              with everyone
            </span>
          </span>
          <span className={styles.chatArrow}>
            <Icon name="chevron" className={styles.right} />
          </span>
        </span>
      </Link>

      <div className={styles.tabs} role="tablist" aria-label={`${name} Clans`}>
        {TABS.map(({ id, label }) => (
          <button key={id} type="button" role="tab" aria-selected={tab === id} aria-controls="clans" onClick={() => selectTab(id)}>
            {label}
          </button>
        ))}
      </div>
      <div id="clans" role="tabpanel" aria-label={TABS.find(({ id }) => id === tab)!.label} className={styles.panel}>
        <Clans tribe={tribe} tab={tab} />
      </div>

      {tab !== 'requests' && (
        <div className={styles.actions} data-bottom-bar>
          <Button variant="danger-outline" onClick={() => setSheet('leave')}>
            Leave tribe
          </Button>
          <Button variant="primary" onClick={() => navigate(`/tribes/${tribe.id}/create`)}>
            Create clan
          </Button>
        </div>
      )}

      {sheet === 'switcher' && <TribeSwitcher current={tribe} onClose={() => setSheet(null)} />}
      {sheet === 'leave' && (
        <MembershipSheet
          tribe={tribe}
          action="leave"
          busy={busyIds.includes(tribe.id)}
          onCancel={() => setSheet(null)}
          onConfirm={() => void save(tribe, 'leave').then(() => setSheet(null))}
        />
      )}
    </main>
  );
}

function Clans({ tribe, tab }: { tribe: Tribe; tab: (typeof TABS)[number]['id'] }) {
  const { status, clans, memberships, retry } = useClans();
  const navigate = useNavigate();
  const [filter, setFilter] = useState<FilterId>('newest');
  const [joining, setJoining] = useState<Clan | null>(null);

  if (status === 'error') return <LoadError what="Clans" onRetry={retry} />;

  const inTribe = clans.filter((clan) => clan.tribeId === tribe.id);
  const mine = inTribe.filter((clan) => memberships[clan.id]?.status === 'member');
  const requested = inTribe.filter((clan) => memberships[clan.id]?.requestedOn);
  // Only its chief sees a clan until the Admin approves it.
  const live = inTribe.filter((clan) => !isUnderReview(clan));
  const shown = { all: filters[filter].apply(live), mine, requests: requested }[tab];
  const open = (clan: Clan) => (memberships[clan.id] ? navigate(`/clans/${clan.id}`) : setJoining(clan));

  if (status === 'ready' && shown.length === 0 && !(tab === 'all' && live.length > 0)) {
    const { title, text } = EMPTY[tab];
    return <EmptyState title={title} text={text} />;
  }

  return (
    <>
      {tab === 'all' && (
        <div className={styles.filters} role="group" aria-label="Filter Clans">
          {Object.entries(filters).map(([id, { label }]) => (
            <button key={id} type="button" aria-pressed={filter === id} onClick={() => setFilter(id as FilterId)}>
              {label}
            </button>
          ))}
        </div>
      )}
      {status === 'ready' && shown.length === 0 && (
        <EmptyState title="No Clans match this filter" text="Try another filter to see more Clans." />
      )}
      <ul className={styles.grid} aria-label="Clans" aria-busy={status === 'loading'}>
        {status === 'loading'
          ? Array.from({ length: 6 }, (_, index) => (
              <li key={index}>
                <ClanCardSkeleton />
              </li>
            ))
          : shown.map((clan) => (
              <li key={clan.id}>
                {tab === 'requests' ? (
                  <RequestCard clan={clan} membership={memberships[clan.id]} onSelect={() => open(clan)} />
                ) : tab === 'mine' && clan.submittedAt ? (
                  <OwnClanCard clan={clan} submittedAt={clan.submittedAt} onSelect={() => open(clan)} />
                ) : (
                  <ClanCard clan={clan} onSelect={() => open(clan)} />
                )}
              </li>
            ))}
      </ul>
      {joining && <JoinClanSheet clan={joining} onClose={() => setJoining(null)} />}
    </>
  );
}

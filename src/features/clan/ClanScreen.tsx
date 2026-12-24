import { useState } from 'react';
import { Navigate, useParams } from 'react-router';
import key from '@/assets/icons/key.svg';
import { useGoBack } from '@/components/BackButton';
import { Button } from '@/components/Button';
import { Icon } from '@/components/Icon';
import { LoadError } from '@/components/LoadError';
import { useToast } from '@/components/Toast';
import { useTribes } from '@/features/tribe/TribesProvider';
import { displayName } from '@/features/tribe/types';
import { longDate, plural } from '@/lib/format';
import styles from './ClanScreen.module.css';
import { ClanChats } from './ClanChats';
import { ClanHome } from './ClanHome';
import { useClans } from './ClansProvider';
import { JoinClanSheet } from './JoinClanSheet';
import { ACCESS_LABEL, isUnderReview, needsApproval, type Clan } from './types';
import { StreamScreen } from './StreamScreen';
import { TopicScreen } from './TopicScreen';
import { WelcomeScreen } from './WelcomeScreen';

/** One Clan. Members see the inside; everyone else, and a chief awaiting approval, sees its details. */
export function ClanScreen({ view = 'home' }: { view?: 'home' | 'about' | 'chats' | 'welcome' | 'topic' | 'stream' }) {
  const { clanId, itemId } = useParams();
  const { status, clans, memberships, retry } = useClans();
  const tribes = useTribes();

  if (status === 'error') return <LoadError what="this Clan" onRetry={retry} />;
  if (status === 'loading' || tribes.status === 'loading') return <main className={styles.screen} aria-busy="true" />;
  const clan = clans.find(({ id }) => id === clanId);
  // Clans are only open to their tribe's members.
  if (!clan || !tribes.joinedIds.includes(clan.tribeId)) return <Navigate to="/" replace />;
  const isInside = memberships[clan.id]?.status === 'member' && !isUnderReview(clan);
  if (!isInside) return view === 'home' ? <ClanDetails clan={clan} /> : <Navigate to={`/clans/${clan.id}`} replace />;
  if (view === 'welcome') return <WelcomeScreen clan={clan} />;
  if (view === 'chats') return <ClanChats clan={clan} />;
  if (view === 'about') return <ClanDetails clan={clan} from={`/clans/${clan.id}`} />;
  if (view === 'topic' || view === 'stream') {
    const topic = view === 'topic' && clan.content?.topics.find(({ id }) => id === itemId);
    const stream = view === 'stream' && clan.content?.streams.find(({ id }) => id === itemId);
    if (topic) return <TopicScreen key={topic.id} clan={clan} topic={topic} />;
    if (stream) return <StreamScreen key={stream.id} clan={clan} stream={stream} />;
    return <Navigate to={`/clans/${clan.id}`} replace />;
  }
  return <ClanHome key={clan.id} clan={clan} />;
}

/** Figma 23171:33297, 23149:96416, 23171:33214 and 23172:33456 (needs approval). */
function ClanDetails({ clan, from = `/tribes/${clan.tribeId}` }: { clan: Clan; from?: string }) {
  const { memberships, cancel } = useClans();
  const { tribes } = useTribes();
  const showToast = useToast();
  const close = useGoBack(from);
  const [joining, setJoining] = useState(false);
  const [cancelling, setCancelling] = useState(false);
  const membership = memberships[clan.id];
  const locked = needsApproval(clan) && membership?.status !== 'member';

  async function cancelRequest() {
    setCancelling(true);
    try {
      await cancel(clan);
      showToast(`Request to join ${clan.name} cancelled`);
    } catch {
      showToast("Couldn't cancel your request", { label: 'Try again', onSelect: () => void cancelRequest() });
    } finally {
      setCancelling(false);
    }
  }

  return (
    <main className={styles.screen}>
      <div className={styles.hero} style={{ backgroundImage: `url("${clan.cover}")` }}>
        <div className={styles.toolbar}>
          <button type="button" className={styles.close} aria-label="Close" onClick={close}>
            <Icon name="close" />
          </button>
          <span className={styles.badge}>
            <Icon name={clan.access === 'free' ? 'rocket-14' : 'stars-14'} />
            {ACCESS_LABEL[clan.access]}
          </span>
          {clan.isPrivate && (
            <span className={styles.badge}>
              <Icon name="lock-14" />
              Private
            </span>
          )}
        </div>
        <img className={styles.avatar} src={clan.avatar} width={264} height={264} alt="" />
      </div>

      <div className={styles.content}>
        <h1 className={styles.name}>{clan.name}</h1>
        <p className={styles.description}>{clan.description}</p>
        <div className={styles.facts}>
          <span>
            <Icon name="clock" />
            Created {longDate(clan.createdOn)}
          </span>
          <span>
            <Icon name="members-16" />
            {clan.members.toLocaleString('en')} Clan {plural(clan.members, 'member')}
          </span>
          {clan.submittedAt && <span>Clan Chief: You</span>}
          {isUnderReview(clan) && (
            <span className={styles.pending}>
              <Icon name="hourglass" />
              Pending Review
            </span>
          )}
        </div>

        {locked ? (
          <section className={styles.locked}>
            <img src={key} alt="" />
            <h2>{clan.isPrivate ? 'This is a private Clan.' : 'This is an exclusive Clan.'}</h2>
            <p>
              Send a request to join. If approved, you’ll{' '}
              {clan.monthlyFee > 0 ? 'complete payment to access the Clan.' : 'get access to the Clan.'}
            </p>
          </section>
        ) : (
          <div className={styles.cards}>
            {clan.video && (
              <section>
                <h2>Introduction video:</h2>
                <video className={styles.video} src={`${clan.video.url}#t=0.1`} controls playsInline preload="metadata" />
                {clan.video.caption && <p>{clan.video.caption}</p>}
              </section>
            )}
            <dl>
              <div>
                <dt>Tribe:</dt>
                <dd>{displayName(tribes.find(({ id }) => id === clan.tribeId)!)}</dd>
              </div>
              <div>
                <dt>Age restriction:</dt>
                <dd>{clan.ageRestriction}</dd>
              </div>
              <div>
                <dt>Membership fee:</dt>
                <dd>{feeText(clan)}</dd>
              </div>
            </dl>
            <section>
              <h2>Rules of engagement:</h2>
              <ol>
                {clan.rules.map((rule, index) => (
                  <li key={index}>{rule}</li>
                ))}
              </ol>
            </section>
            <section>
              <h2>Strikes & banishment</h2>
              <p>
                {clan.strikes} {plural(clan.strikes, 'strike')}
              </p>
            </section>
          </div>
        )}
      </div>

      {membership?.status !== 'member' && (
        <div className={styles.footer} data-bottom-bar>
          {membership?.status === 'rejected' && (
            <p className={styles.reason}>
              <Icon name="info" />
              {membership.reason ?? "Your request to join this Clan wasn't approved."}
            </p>
          )}
          <div className={styles.actions}>
            {membership?.status === 'pending' ? (
              <>
                <Button variant="secondary" large busy={cancelling} onClick={() => void cancelRequest()}>
                  Cancel request
                </Button>
                <Button variant="pending" large disabled>
                  Request pending
                </Button>
              </>
            ) : (
              <Button variant="primary" large disabled={membership?.status === 'rejected'} onClick={() => setJoining(true)}>
                {locked ? 'Request to join' : clan.monthlyFee > 0 ? 'Subscribe' : 'Join clan'}
              </Button>
            )}
          </div>
        </div>
      )}
      {joining && <JoinClanSheet clan={clan} onClose={() => setJoining(false)} />}
    </main>
  );
}

function feeText({ monthlyFee, feeName }: Clan) {
  if (monthlyFee === 0) return 'Free';
  const amount = `₦${monthlyFee.toLocaleString('en')} / month`;
  return feeName ? `${feeName} · ${amount}` : amount;
}

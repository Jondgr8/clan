import { Icon } from '@/components/Icon';
import { longDate, plural, shortDate } from '@/lib/format';
import styles from './ClanCard.module.css';
import { ACCESS_LABEL, isUnderReview, type Clan, type Membership } from './types';

interface ClanCardProps {
  clan: Clan;
  onSelect: () => void;
}

/** Figma 22491:154760. The colour theme follows how members get access. */
export function ClanCard({ clan, onSelect }: ClanCardProps) {
  return (
    <button type="button" className={styles.card} data-access={clan.access} onClick={onSelect}>
      <Cover clan={clan} />
      <span className={styles.body}>
        <span className={styles.name}>{clan.name}</span>
        <span className={styles.pills}>
          <span className={styles.pill}>
            <Icon name="members-10" />
            {clan.members.toLocaleString('en')} {plural(clan.members, 'member')}
          </span>
          <span className={styles.pill}>
            <Icon name="calendar-10" />
            {longDate(clan.createdOn)}
          </span>
        </span>
        <span className={styles.badges}>
          <span className={styles.badge}>{ACCESS_LABEL[clan.access]}</span>
          {clan.isPrivate && (
            <span className={`${styles.badge} ${styles.private}`}>
              <Icon name="lock-10" />
              Private
            </span>
          )}
        </span>
      </span>
    </button>
  );
}

const REQUEST = {
  member: { icon: 'approved', text: (name: string) => `Your request to join ${name} has been approved.` },
  pending: { icon: 'hourglass', text: () => 'Your request is currently being reviewed by the Clan Chief.' },
  rejected: { icon: 'rejected', text: (name: string) => `Your request to join ${name} wasn't approved.` },
} as const;

/** Figma 23170:32537. A request to join, and where it stands. */
export function RequestCard({ clan, membership, onSelect }: ClanCardProps & { membership: Membership }) {
  const { text } = REQUEST[membership.status];
  const label = {
    member: `Approved ${shortDate(membership.decidedOn ?? membership.requestedOn!)}`,
    pending: 'Pending Review',
    rejected: 'Rejected',
  }[membership.status];
  return (
    <StatusCard
      clan={clan}
      status={membership.status}
      label={label}
      text={text(clan.name)}
      sent={`Requested ${shortDate(membership.requestedOn!)}`}
      onSelect={onSelect}
    />
  );
}

/** Figma 22901:160718. A clan this person created, and where the Admin's review stands. */
export function OwnClanCard({ clan, submittedAt, onSelect }: ClanCardProps & { submittedAt: number }) {
  const date = shortDate(new Date(submittedAt).toISOString());
  const pending = isUnderReview(clan);
  return (
    <StatusCard
      clan={clan}
      status={pending ? 'pending' : 'member'}
      label={pending ? 'Pending Review' : `Approved ${date}`}
      text={pending ? 'Your Clan creation request is being reviewed by the Admin.' : 'Your Clan has been approved and is now live.'}
      sent={`Submitted ${date}`}
      onSelect={onSelect}
    />
  );
}

interface StatusCardProps extends ClanCardProps {
  status: Membership['status'];
  label: string;
  text: string;
  sent: string;
}

function StatusCard({ clan, status, label, text, sent, onSelect }: StatusCardProps) {
  return (
    <button type="button" className={`${styles.card} ${styles.request}`} onClick={onSelect}>
      <Cover clan={clan}>
        <span className={styles.coverBadges}>
          <span>
            <Icon name={clan.access === 'free' ? 'rocket-10' : 'stars-10'} />
            {ACCESS_LABEL[clan.access]}
          </span>
          {clan.isPrivate && (
            <span>
              <Icon name="lock-10" />
              Private
            </span>
          )}
        </span>
      </Cover>
      <span className={styles.body}>
        <span className={styles.name}>{clan.name}</span>
        <span className={styles.message}>{text}</span>
        <span className={styles.pills}>
          <span className={styles.pill}>
            <Icon name="calendar-10" />
            {sent}
          </span>
          <span className={styles.pill} data-status={status}>
            <Icon name={REQUEST[status].icon} />
            {label}
          </span>
        </span>
      </span>
    </button>
  );
}

function Cover({ clan, children }: { clan: Clan; children?: React.ReactNode }) {
  return (
    <span className={styles.cover}>
      <img className={styles.coverImage} src={clan.cover} alt="" draggable={false} />
      <img className={styles.avatar} src={clan.avatar} width={264} height={264} alt="" draggable={false} />
      {children}
    </span>
  );
}

export function ClanCardSkeleton() {
  return (
    <div className={`${styles.card} ${styles.skeleton}`} aria-hidden="true">
      <span className={styles.cover} />
      <span className={styles.body}>
        <span className={styles.barName} />
        <span className={styles.barMeta} />
      </span>
    </div>
  );
}

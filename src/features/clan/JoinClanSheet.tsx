import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router';
import { ConfirmSheet } from '@/components/ConfirmSheet';
import { useToast } from '@/components/Toast';
import { useClans } from './ClansProvider';
import styles from './JoinClanSheet.module.css';
import { needsApproval, type Clan } from './types';

/** The join pop-up of Figma 22806:149935, for a clan. */
export function JoinClanSheet({ clan, onClose }: { clan: Clan; onClose: () => void }) {
  const { join } = useClans();
  const showToast = useToast();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [busy, setBusy] = useState(false);
  const asks = needsApproval(clan);

  async function confirm() {
    setBusy(true);
    try {
      await join(clan);
      if (asks) showToast(`Request sent to ${clan.name}`);
      // Back from inside the Clan leads to the Tribe, not to the page for people outside it
      else return void navigate(`/clans/${clan.id}/welcome`, { replace: pathname.startsWith('/clans/') });
    } catch {
      showToast(asks ? `Couldn't send your request to ${clan.name}` : `Couldn't join ${clan.name}`, {
        label: 'Try again',
        onSelect: () => void confirm(),
      });
    }
    onClose();
  }

  return (
    <ConfirmSheet
      picture={<img className={styles.avatar} src={clan.avatar} width={264} height={264} alt="" />}
      title={`Join ${clan.name}`}
      text={
        asks
          ? 'Connect with people who share your interests and be part of the conversation. The Clan Chief reviews each request.'
          : 'Connect with people who share your interests and be part of the conversation.'
      }
      cancel="Cancel"
      confirm={asks ? 'Request to join' : 'Join clan'}
      variant="primary"
      busy={busy}
      onCancel={onClose}
      onConfirm={() => void confirm()}
    />
  );
}

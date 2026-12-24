import { Icon } from '@/components/Icon';
import { Sheet } from '@/components/Sheet';
import styles from './ClanMenu.module.css';

interface ClanMenuProps {
  /** A chief can neither report nor leave their own Clan. */
  isChief: boolean;
  onClose: () => void;
  onAbout: () => void;
  onReport: () => void;
  onLeave: () => void;
}

/** Figma 23191:75040. */
export function ClanMenu({ isChief, onClose, onAbout, onReport, onLeave }: ClanMenuProps) {
  return (
    <Sheet labelledBy="clan-menu" onDismiss={onClose}>
      <h2 id="clan-menu" className="visually-hidden">
        Clan options
      </h2>
      <div className={styles.menu}>
        <button type="button" onClick={onAbout}>
          <Icon name="info-circle" className={styles.muted} />
          About Clan
        </button>
        {!isChief && (
          <div className={styles.danger}>
            <button type="button" onClick={onReport}>
              <Icon name="alert" />
              Report Clan
            </button>
            <button type="button" onClick={onLeave}>
              <Icon name="leave" />
              Leave clan
            </button>
          </div>
        )}
      </div>
    </Sheet>
  );
}

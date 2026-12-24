import { Icon } from '@/components/Icon';
import { TopBar } from '@/components/TopBar';
import styles from './ClanChats.module.css';
import type { Clan } from './types';

/** Figma 21619:68125. Its search and "Message a member" wait for the conversation screens. */
export function ClanChats({ clan }: { clan: Clan }) {
  return (
    <main className={styles.screen}>
      <TopBar title="Chats" fallback={`/clans/${clan.id}`} />
      <div className={styles.empty}>
        <Icon name="messages" className={styles.icon} />
        <h2>Connect with your Clan</h2>
        <p>Your conversations with members of {clan.name} will show up here</p>
      </div>
    </main>
  );
}

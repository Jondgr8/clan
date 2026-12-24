import { useCallback, useEffect, useRef, useState } from 'react';
import { Navigate, useParams } from 'react-router';
import userIcon from '@/assets/icons/user.svg';
import { EmptyState } from '@/components/EmptyState';
import { Icon } from '@/components/Icon';
import { LoadError } from '@/components/LoadError';
import { useToast } from '@/components/Toast';
import { TopBar } from '@/components/TopBar';
import { useTribes } from '@/features/tribe/TribesProvider';
import { displayName, type Tribe } from '@/features/tribe/types';
import { shrinkImage } from '@/lib/shrinkImage';
import { fetchChat, publishPost, saveReactions } from './chatService';
import styles from './GeneralChatScreen.module.css';
import { PostCard } from './PostCard';
import type { Post, Reaction, Reactions } from './types';

/** Figma 22824:153043. */
export function GeneralChatScreen() {
  const { tribeId } = useParams();
  const { status, tribes, joinedIds, retry } = useTribes();
  if (status === 'error') return <LoadError what="this chat" onRetry={retry} />;
  if (status === 'loading') return <main className={styles.screen} aria-busy="true" />;
  const tribe = tribes.find(({ id }) => id === tribeId);
  if (!tribe || !joinedIds.includes(tribe.id)) return <Navigate to="/" replace />;
  return <GeneralChat tribe={tribe} />;
}

function GeneralChat({ tribe }: { tribe: Tribe }) {
  const showToast = useToast();
  const input = useRef<HTMLInputElement>(null);
  const [chat, setChat] = useState<{ posts: Post[]; reactions: Reactions } | 'loading' | 'error'>('loading');
  const [text, setText] = useState('');
  const [image, setImage] = useState<string>();
  const [posting, setPosting] = useState(false);

  const load = useCallback(() => {
    setChat('loading');
    fetchChat(tribe.id).then(setChat, () => setChat('error'));
  }, [tribe.id]);
  useEffect(load, [load]);

  async function publish() {
    if (posting || (!text.trim() && !image)) return;
    setPosting(true);
    try {
      const post = await publishPost(tribe.id, text.trim(), image);
      setChat((current) => (typeof current === 'string' ? current : { ...current, posts: [post, ...current.posts] }));
      setText('');
      setImage(undefined);
    } catch {
      // The draft stays in the composer.
      showToast("Couldn't publish your post. Please try again.");
    } finally {
      setPosting(false);
    }
  }

  function react(reaction: Reaction, id: string) {
    if (typeof chat === 'string') return;
    const ids = chat.reactions[reaction];
    const reactions = { ...chat.reactions, [reaction]: ids.includes(id) ? ids.filter((other) => other !== id) : [...ids, id] };
    saveReactions(tribe.id, reactions);
    setChat({ ...chat, reactions });
  }

  return (
    <main className={styles.screen}>
      <TopBar
        title={`${displayName(tribe)} general`}
        fallback={`/tribes/${tribe.id}`}
        action={
          <button type="button" className={styles.add} aria-label="New post" onClick={() => input.current?.focus()}>
            <Icon name="add" />
          </button>
        }
      />
      <form
        className={styles.composer}
        aria-busy={posting}
        onSubmit={(event) => {
          event.preventDefault();
          void publish();
        }}
      >
        <span className={styles.me}>
          <img src={userIcon} alt="" />
        </span>
        <input
          ref={input}
          className={styles.input}
          value={text}
          readOnly={posting}
          placeholder="What's on your mind?"
          aria-label="What's on your mind?"
          enterKeyHint="send"
          autoComplete="off"
          maxLength={500}
          onChange={(event) => setText(event.target.value)}
        />
        <label className={styles.photo}>
          <input
            type="file"
            accept="image/*"
            className="visually-hidden"
            aria-label="Add a photo"
            onChange={(event) => {
              const file = event.target.files?.[0];
              event.target.value = '';
              if (file) shrinkImage(file).then(setImage, () => showToast("Couldn't open that photo"));
            }}
          />
          <Icon name="image" />
        </label>
        {image && (
          <div className={styles.preview}>
            <img src={image} alt="Your photo" />
            <button type="button" aria-label="Remove photo" onClick={() => setImage(undefined)}>
              <Icon name="close" />
            </button>
          </div>
        )}
        {(image || text.trim()) && (
          <button type="submit" className={styles.submit} disabled={posting}>
            Post
          </button>
        )}
      </form>

      {chat === 'error' ? (
        <LoadError what="posts" onRetry={load} />
      ) : chat !== 'loading' && chat.posts.length === 0 ? (
        <EmptyState title="No posts here yet" text="Be the first to start a conversation." />
      ) : (
        <ul className={styles.feed} aria-label="Posts" aria-busy={chat === 'loading'}>
          {chat === 'loading'
            ? Array.from({ length: 3 }, (_, index) => <li key={index} className={styles.skeleton} />)
            : chat.posts.map((post) => (
                <li key={post.id}>
                  <PostCard post={post} reactions={chat.reactions} onReact={(reaction) => react(reaction, post.id)} />
                </li>
              ))}
        </ul>
      )}
    </main>
  );
}

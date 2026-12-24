import { useRef, useState } from 'react';
import userIcon from '@/assets/icons/user.svg';
import { Icon } from '@/components/Icon';
import { useToast } from '@/components/Toast';
import { TopBar } from '@/components/TopBar';
import { timeAgo } from '@/lib/format';
import { simulateSave } from '@/lib/simulate';
import { useActivity } from './activity';
import { SampleNote } from './SampleNote';
import { TopicAuthor, TopicCounts } from './TopicList';
import styles from './TopicScreen.module.css';
import type { Clan, Comment, Topic } from './types';

/** Figma 21073:136247. The voice note and the "more" menus are left out. */
export function TopicScreen({ clan, topic }: { clan: Clan; topic: Topic }) {
  const { activity, toggleLike, giveThumb, addComment } = useActivity(clan.id);
  const showToast = useToast();
  const input = useRef<HTMLInputElement>(null);
  const end = useRef<HTMLDivElement>(null);
  const [text, setText] = useState('');
  const [sending, setSending] = useState(false);
  const yours = activity.comments[topic.id] ?? [];

  async function send() {
    if (sending || !text.trim()) return;
    setSending(true);
    try {
      await simulateSave();
      addComment(topic.id, text.trim());
      setText('');
      requestAnimationFrame(() => end.current?.scrollIntoView({ block: 'end', behavior: 'smooth' }));
    } catch {
      // What was written stays in the field.
      showToast("Couldn't send your comment. Please try again.");
    } finally {
      setSending(false);
    }
  }

  function reply(handle: string) {
    if (handle) setText((current) => `@${handle} ${current.replace(/^@\S+ /, '')}`);
    input.current?.focus();
  }

  return (
    <main className={styles.screen}>
      <div className={styles.bar}>
        <TopBar title="Topic" fallback={`/clans/${clan.id}`} />
      </div>
      <article className={styles.topic}>
        <TopicAuthor clan={clan} topic={topic} />
        <h2>{topic.title}</h2>
        <p className={styles.text}>{topic.text}</p>
        <img className={styles.image} src={topic.image} alt="" />
        <TopicCounts topic={topic} liked={activity.liked.includes(topic.id)} yours={yours.length} onLike={() => toggleLike(topic.id)} />
      </article>

      <ul className={styles.comments} aria-label="Comments">
        {[...topic.comments, ...yours].map((comment) => (
          <CommentItem
            key={comment.id}
            comment={comment}
            thumb={activity.thumbs[comment.id]}
            onReply={() => reply(comment.handle)}
            onThumb={(thumb) => giveThumb(comment.id, thumb)}
          />
        ))}
      </ul>
      {clan.content!.isSample && <SampleNote>Sample conversation, for the demo.</SampleNote>}
      <div ref={end} className={styles.end} />

      <form
        className={styles.composer}
        aria-busy={sending}
        data-bottom-bar
        onSubmit={(event) => {
          event.preventDefault();
          void send();
        }}
      >
        <div>
          <input
            ref={input}
            value={text}
            readOnly={sending}
            placeholder="Join the conversation"
            aria-label="Join the conversation"
            enterKeyHint="send"
            autoComplete="off"
            maxLength={500}
            onChange={(event) => setText(event.target.value)}
          />
          {text.trim() && (
            <button type="submit" disabled={sending}>
              Send
            </button>
          )}
        </div>
      </form>
    </main>
  );
}

interface CommentItemProps {
  comment: Comment;
  thumb?: 'up' | 'down';
  onReply: () => void;
  onThumb: (thumb: 'up' | 'down') => void;
}

function CommentItem({ comment, thumb, onReply, onThumb }: CommentItemProps) {
  const up = comment.up + Number(thumb === 'up');
  const down = comment.down + Number(thumb === 'down');
  return (
    <li className={styles.comment}>
      <span className={styles.photo}>
        <img src={userIcon} alt="" />
      </span>
      <div>
        <p className={styles.who}>
          {comment.author} {comment.handle && <span>@{comment.handle}</span>}
        </p>
        <p className={styles.time}>{timeAgo(comment.postedAt)}</p>
        <p className={styles.bubble}>{comment.text}</p>
        <div className={styles.actions}>
          {comment.handle && (
            <button type="button" aria-label={`Reply to ${comment.author}`} onClick={onReply}>
              <Icon name="reply" className={styles.reply} />
              Reply
            </button>
          )}
          <button type="button" aria-pressed={thumb === 'up'} aria-label={`Agree, ${up}`} onClick={() => onThumb('up')}>
            <Icon name="thumbs-up" />
            {up}
          </button>
          <button type="button" aria-pressed={thumb === 'down'} aria-label={`Disagree, ${down}`} onClick={() => onThumb('down')}>
            <Icon name="thumbs-down" />
            {down}
          </button>
        </div>
      </div>
    </li>
  );
}

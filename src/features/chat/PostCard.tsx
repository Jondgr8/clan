import userIcon from '@/assets/icons/user.svg';
import { Icon } from '@/components/Icon';
import { compactCount, plural, timeAgo } from '@/lib/format';
import styles from './PostCard.module.css';
import type { Post, Reaction, Reactions } from './types';

interface PostCardProps {
  post: Post;
  reactions: Reactions;
  onReact: (reaction: Reaction) => void;
}

/* The design also has a "more" menu per post and opens comments. Neither has a supplied
   screen, so the menu is left out and the comment count is plain text. */
export function PostCard({ post, reactions, onReact }: PostCardProps) {
  const did = (reaction: Reaction) => reactions[reaction].includes(post.id);
  const likes = post.likes + Number(did('liked'));
  const reposts = post.reposts + Number(did('reposted'));
  return (
    <article className={styles.post}>
      <header className={styles.header}>
        <span className={styles.avatar}>
          <img className={post.avatar ? undefined : styles.silhouette} src={post.avatar ?? userIcon} alt="" />
        </span>
        <div>
          <p className={styles.author}>
            {post.author} <span>{post.handle}</span>
          </p>
          <p className={styles.time}>{timeAgo(post.postedAt)}</p>
        </div>
      </header>
      {post.text && <p className={styles.text}>{post.text}</p>}
      {post.image && <img className={styles.image} src={post.image} alt="" />}
      <footer className={styles.footer}>
        <button type="button" aria-pressed={did('liked')} aria-label={`Like, ${likes} ${plural(likes, 'like')}`} onClick={() => onReact('liked')}>
          <Icon name="heart" />
          {compactCount(likes)}
        </button>
        <span>
          <Icon name="comment" />
          {compactCount(post.comments)}
          <span className="visually-hidden">{plural(post.comments, 'comment')}</span>
        </span>
        <button type="button" aria-pressed={did('reposted')} aria-label={`Repost, ${reposts} ${plural(reposts, 'repost')}`} onClick={() => onReact('reposted')}>
          <Icon name="repeat" />
          {compactCount(reposts)}
        </button>
        <span>
          <Icon name="view" />
          {compactCount(post.views)}
          <span className="visually-hidden">{plural(post.views, 'view')}</span>
        </span>
        <button type="button" className={styles.save} aria-pressed={did('saved')} aria-label="Save post" onClick={() => onReact('saved')}>
          <Icon name="bookmark" />
        </button>
      </footer>
    </article>
  );
}

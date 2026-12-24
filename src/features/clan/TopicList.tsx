import { Link } from 'react-router';
import { Icon } from '@/components/Icon';
import { plural, timeAgo } from '@/lib/format';
import { useActivity } from './activity';
import styles from './TopicList.module.css';
import type { Clan, Topic } from './types';

/** The list in Figma 23191:74617. Its search and "more" menus are left out. */
export function TopicList({ clan }: { clan: Clan }) {
  const { activity, toggleLike } = useActivity(clan.id);
  return (
    <ul className={styles.list} aria-label="Topics">
      {clan.content!.topics.map((topic) => (
        <li key={topic.id}>
          <TopicAuthor clan={clan} topic={topic} />
          <Link to={`/clans/${clan.id}/topics/${topic.id}`} className={styles.link}>
            <span>
              <strong>{topic.title}</strong>
              <span className={styles.text}>{topic.text}</span>
            </span>
            <img src={topic.image} alt="" />
          </Link>
          <TopicCounts topic={topic} liked={activity.liked.includes(topic.id)} yours={activity.comments[topic.id]?.length ?? 0} onLike={() => toggleLike(topic.id)} />
        </li>
      ))}
    </ul>
  );
}

/** The Clan Chief, who posts every topic. */
export function TopicAuthor({ clan, topic }: { clan: Clan; topic: Topic }) {
  const chief = clan.people!.find(({ isChief }) => isChief)!;
  return (
    <div className={styles.author}>
      <span className={styles.photo}>
        <img src={chief.avatar} alt="" />
      </span>
      <p>
        {chief.name} <span>@{chief.handle}</span>
      </p>
      <time>{timeAgo(topic.postedAt)}</time>
    </div>
  );
}

export function TopicCounts({ topic, liked, yours, onLike }: { topic: Topic; liked: boolean; yours: number; onLike: () => void }) {
  const likes = topic.likes + Number(liked);
  const comments = topic.comments.length + yours;
  return (
    <div className={styles.counts}>
      <button type="button" aria-pressed={liked} aria-label={`Like, ${likes} ${plural(likes, 'like')}`} onClick={onLike}>
        <Icon name="heart" />
        {likes}
      </button>
      <span>
        <Icon name="comment" />
        {comments}
        <span className="visually-hidden">{plural(comments, 'comment')}</span>
      </span>
    </div>
  );
}

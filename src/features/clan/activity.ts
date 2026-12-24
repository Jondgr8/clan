import { useState } from 'react';
import { readStored, writeStored } from '@/lib/storage';
import type { Comment } from './types';

/** What you did in a Clan: topics you liked, thumbs you gave (to comments and streams) and comments you wrote. */
export interface Activity {
  liked: string[];
  thumbs: Record<string, 'up' | 'down'>;
  comments: Record<string, Comment[]>;
}

const nothing: Activity = { liked: [], thumbs: {}, comments: {} };

const isRecord = (value: unknown): value is Record<string, unknown> => typeof value === 'object' && value !== null && !Array.isArray(value);
const isActivity = (value: unknown): value is Activity =>
  isRecord(value) && Array.isArray(value.liked) && isRecord(value.thumbs) && isRecord(value.comments) && Object.values(value.comments).every(Array.isArray);

export function useActivity(clanId: string) {
  const key = `clan-activity:${clanId}`;
  const [activity, setActivity] = useState(() => readStored(key, nothing, isActivity));

  function save(next: Activity) {
    writeStored(key, next);
    setActivity(next);
  }

  return {
    activity,
    toggleLike(topicId: string) {
      const { liked } = activity;
      save({ ...activity, liked: liked.includes(topicId) ? liked.filter((id) => id !== topicId) : [...liked, topicId] });
    },
    /** Giving the same thumb again takes it back. */
    giveThumb(id: string, thumb: 'up' | 'down') {
      const { [id]: previous, ...rest } = activity.thumbs;
      save({ ...activity, thumbs: previous === thumb ? rest : { ...rest, [id]: thumb } });
    },
    addComment(topicId: string, text: string) {
      const comment: Comment = { id: crypto.randomUUID(), author: 'You', handle: '', text, postedAt: Date.now(), up: 0, down: 0 };
      save({ ...activity, comments: { ...activity.comments, [topicId]: [...(activity.comments[topicId] ?? []), comment] } });
    },
  };
}

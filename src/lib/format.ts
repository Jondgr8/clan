/** 24800 -> "24.8k" */
export function compactCount(value: number): string {
  if (value < 1000) return String(value);
  return `${Number((value / 1000).toFixed(1))}k`;
}

export const plural = (count: number, noun: string) => (count === 1 ? noun : `${noun}s`);

const formatDate = (options: Intl.DateTimeFormatOptions) => {
  const format = new Intl.DateTimeFormat('en-US', { ...options, timeZone: 'UTC' });
  return (isoDate: string) => format.format(new Date(isoDate));
};

/** "2026-08-12" -> "Aug 12, 2026" */
export const longDate = formatDate({ month: 'short', day: 'numeric', year: 'numeric' });

/** "2026-09-28" -> "Sep 28" */
export const shortDate = formatDate({ month: 'short', day: 'numeric' });

/** "Just now", "4 min ago", "3h ago", then the date. */
export function timeAgo(timestamp: number): string {
  const minutes = Math.floor((Date.now() - timestamp) / 60_000);
  if (minutes < 1) return 'Just now';
  if (minutes < 60) return `${minutes} min ago`;
  if (minutes < 24 * 60) return `${Math.floor(minutes / 60)}h ago`;
  return shortDate(new Date(timestamp).toISOString());
}

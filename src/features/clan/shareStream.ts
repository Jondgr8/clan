import type { Stream } from './types';

export const youtubeUrl = ({ youtubeId }: Stream) => `https://www.youtube.com/watch?v=${youtubeId}`;

/** Opens the share sheet, or copies the link where there is none. Returns what to tell the person, if anything. */
export async function shareStream(stream: Stream): Promise<string | undefined> {
  const url = youtubeUrl(stream);
  try {
    if (navigator.share) return void (await navigator.share({ title: stream.title, url }));
    await navigator.clipboard.writeText(url);
    return 'Link copied';
  } catch (error) {
    // Closing the share sheet is not a failure.
    return (error as Error).name === 'AbortError' ? undefined : "Couldn't share this video";
  }
}

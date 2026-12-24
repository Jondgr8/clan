/* The parts of YouTube's IFrame Player API that the app uses.
   https://developers.google.com/youtube/iframe_api_reference */

export interface YouTubePlayer {
  playVideo(): void;
  pauseVideo(): void;
  seekTo(seconds: number, allowSeekAhead: boolean): void;
  getCurrentTime(): number;
  getDuration(): number;
  loadVideoById(id: string): void;
  loadModule(name: 'captions'): void;
  setOption(module: 'captions', option: 'track', value: { languageCode?: string }): void;
  destroy(): void;
}

export const PLAYING = 1;
export const BUFFERING = 3;

interface YouTubeApi {
  Player: new (
    element: HTMLElement,
    options: {
      host: string;
      videoId: string;
      width: string;
      height: string;
      playerVars: Record<string, string | number>;
      events: { onReady: () => void; onStateChange: (event: { data: number }) => void; onApiChange: () => void; onError: () => void };
    },
  ) => YouTubePlayer;
}

declare global {
  interface Window {
    YT?: YouTubeApi;
    onYouTubeIframeAPIReady?: () => void;
  }
}

let loading: Promise<YouTubeApi> | undefined;

/** Loaded the first time someone plays a video. A failure can be tried again. */
export function loadYouTube(): Promise<YouTubeApi> {
  loading ??= new Promise<YouTubeApi>((resolve, reject) => {
    window.onYouTubeIframeAPIReady = () => resolve(window.YT!);
    const script = document.createElement('script');
    script.src = 'https://www.youtube.com/iframe_api';
    script.onerror = () => {
      script.remove();
      loading = undefined;
      reject(new Error('YouTube is unreachable'));
    };
    document.head.append(script);
  });
  return loading;
}

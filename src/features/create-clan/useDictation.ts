import { useEffect, useRef, useState } from 'react';

/* TypeScript has no types for the browser's speech recognition. */
interface Recognition {
  lang: string;
  start: () => void;
  stop: () => void;
  abort: () => void;
  onresult: (event: { results: { 0: { transcript: string } }[] }) => void;
  onerror: (event: { error: string }) => void;
  onend: () => void;
}

const browser = window as { SpeechRecognition?: new () => Recognition; webkitSpeechRecognition?: new () => Recognition };
const SpeechRecognition = browser.SpeechRecognition ?? browser.webkitSpeechRecognition;

/** Speech to text through the browser. `toggle` is undefined where the browser has none. */
export function useDictation(onText: (text: string) => void, onFail: () => void) {
  const active = useRef<Recognition | null>(null);
  const [listening, setListening] = useState(false);
  useEffect(() => () => active.current?.abort(), []);

  function toggle() {
    if (active.current) return active.current.stop();
    const recognition = new SpeechRecognition!();
    recognition.lang = navigator.language;
    recognition.onresult = ({ results }) => onText(results[0][0].transcript);
    recognition.onerror = ({ error }) => {
      if (error !== 'aborted') onFail();
    };
    recognition.onend = () => {
      active.current = null;
      setListening(false);
    };
    active.current = recognition;
    setListening(true);
    recognition.start();
  }

  return { listening, toggle: SpeechRecognition && toggle };
}

/** 24800 -> "24.8k" */
export function compactCount(value: number): string {
  if (value < 1000) return String(value);
  return `${Number((value / 1000).toFixed(1))}k`;
}

export const plural = (count: number, noun: string) => (count === 1 ? noun : `${noun}s`);

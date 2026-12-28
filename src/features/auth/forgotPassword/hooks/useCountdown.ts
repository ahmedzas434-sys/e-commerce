import { useEffect, useState } from "react";

/**
 * Counts down to 0. It compares with the clock instead of counting ticks,
 * because browsers slow timers down while the tab is in the background.
 */
export function useCountdown(seconds: number) {
  const [endsAt, setEndsAt] = useState<number | null>(null);
  const [secondsLeft, setSecondsLeft] = useState(0);

  useEffect(() => {
    if (endsAt === null) return;

    const timer = setInterval(() => {
      const left = Math.max(0, Math.ceil((endsAt - Date.now()) / 1000));
      setSecondsLeft(left);
      if (left === 0) clearInterval(timer);
    }, 500);
    return () => clearInterval(timer);
  }, [endsAt]);

  function start() {
    setEndsAt(Date.now() + seconds * 1000);
    setSecondsLeft(seconds);
  }

  return { secondsLeft, start };
}

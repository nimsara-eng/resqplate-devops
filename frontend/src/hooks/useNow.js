// Current time that refreshes every 30s, so "12m left" labels count down
import { useEffect, useState } from 'react';

export default function useNow(intervalMs = 30000) {
  const [nowMs, setNowMs] = useState(() => Date.now());
  useEffect(() => {
    const ticker = setInterval(() => setNowMs(Date.now()), intervalMs);
    return () => clearInterval(ticker);
  }, [intervalMs]);
  return nowMs;
}

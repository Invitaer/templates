import { useEffect, useState } from 'react';

export function useCountdown(targetDate) {
  const compute = () => {
    const diff = new Date(targetDate) - new Date();
    if (Number.isNaN(diff) || diff <= 0) return { finished: true, days: 0, hours: 0, minutes: 0, seconds: 0 };
    return {
      finished: false,
      days: Math.floor(diff / 86400000),
      hours: Math.floor((diff % 86400000) / 3600000),
      minutes: Math.floor((diff % 3600000) / 60000),
      seconds: Math.floor((diff % 60000) / 1000),
    };
  };
  const [state, setState] = useState(compute);
  useEffect(() => {
    setState(compute());
    const id = setInterval(() => setState(compute()), 1000);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [targetDate]);
  return state;
}

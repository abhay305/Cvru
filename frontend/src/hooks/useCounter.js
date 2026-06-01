import { useState, useEffect } from 'react';

export function useCounter(target, active) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!active) return;
    let start = 0;
    const step = Math.ceil(target / 60);
    const t = setInterval(() => {
      start = Math.min(start + step, target);
      setCount(start);
      if (start >= target) clearInterval(t);
    }, 25);
    return () => clearInterval(t);
  }, [target, active]);

  return count;
}
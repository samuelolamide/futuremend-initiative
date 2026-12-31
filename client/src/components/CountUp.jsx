import { useEffect, useRef, useState } from 'react';

function parseValue(value) {
  const match = String(value).match(/^(\d[\d,]*)(.*)$/);
  if (!match) return null;
  return { target: Number(match[1].replace(/,/g, '')), suffix: match[2] || '' };
}

export default function CountUp({ value, duration = 1600, className = '' }) {
  const parsed = parseValue(value);
  const ref = useRef(null);
  const [display, setDisplay] = useState(parsed ? `0${parsed.suffix}` : String(value));
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || !parsed) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      setDisplay(String(value));
      return;
    }
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          obs.disconnect();
        }
      },
      { threshold: 0.35 }
    );
    obs.observe(node);
    return () => obs.disconnect();
  }, [value]);

  useEffect(() => {
    if (!started || !parsed) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;
    let frame;
    const start = performance.now();
    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(eased * parsed.target);
      setDisplay(`${current.toLocaleString()}${parsed.suffix}`);
      if (progress < 1) frame = requestAnimationFrame(tick);
      else setDisplay(String(value));
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [started, value, duration]);

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  );
}

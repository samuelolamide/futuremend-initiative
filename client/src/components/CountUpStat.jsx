import { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';

function parseValue(value) {
  const match = String(value).match(/^(\d[\d,]*)(.*)$/);
  if (!match) return null;
  return { target: Number(match[1].replace(/,/g, '')), suffix: match[2] || '' };
}

export default function CountUpStat({ value, duration = 1600, className = '' }) {
  const parsed = parseValue(value);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });
  const reduce = useReducedMotion();
  const [safetyShown, setSafetyShown] = useState(false);
  const [display, setDisplay] = useState(parsed ? `0${parsed.suffix}` : String(value));

  useEffect(() => {
    if (inView || reduce) return;
    const timer = setTimeout(() => setSafetyShown(true), 1500);
    return () => clearTimeout(timer);
  }, [inView, reduce]);

  useEffect(() => {
    if (!parsed) return;
    if (reduce || safetyShown) {
      setDisplay(String(value));
      return;
    }
    if (!inView) return;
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
  }, [inView, reduce, safetyShown, value, duration]);

  return (
    <span ref={ref} className={className} aria-label={String(value)}>
      <span aria-hidden="true">{display}</span>
    </span>
  );
}

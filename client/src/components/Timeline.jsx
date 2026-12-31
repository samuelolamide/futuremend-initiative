import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';

export default function Timeline({ items }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.15 });
  const reduce = useReducedMotion();
  const [safetyShown, setSafetyShown] = useState(false);

  // Keep timeline content visible if the observer never fires.
  useEffect(() => {
    if (inView || reduce) return;
    const timer = setTimeout(() => setSafetyShown(true), 1500);
    return () => clearTimeout(timer);
  }, [inView, reduce]);

  const visible = reduce || inView || safetyShown;

  return (
    <ol className="timeline timeline--animated" ref={ref}>
      <motion.span
        className="timeline__line"
        aria-hidden="true"
        initial={false}
        animate={{ scaleY: visible ? 1 : 0 }}
        transition={{ duration: visible && inView && !reduce ? 1.1 : 0, ease: [0.16, 1, 0.3, 1] }}
      />
      {items.map((entry, index) => (
        <motion.li
          key={entry.title}
          className="timeline__item"
          initial={false}
          animate={{ opacity: visible ? 1 : 0, x: visible ? 0 : -18 }}
          transition={{
            duration: visible && inView && !reduce ? 0.55 : 0,
            delay: visible && inView && !reduce ? index * 0.1 : 0,
            ease: [0.16, 1, 0.3, 1],
          }}
        >
          <span className="timeline__dot" aria-hidden="true" />
          <time>{entry.date}</time>
          <h3 style={{ margin: '0.25rem 0' }}>{entry.title}</h3>
          <p className="note" style={{ margin: 0 }}>{entry.location}</p>
        </motion.li>
      ))}
    </ol>
  );
}

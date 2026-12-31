import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';

export default function MotionReveal({
  as = 'div',
  children,
  className = '',
  style,
  delay = 0,
  y = 32,
  x = 0,
  scale = 1,
  duration = 0.7,
  amount = 0.18,
  once = true,
  ...rest
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once, amount, margin: '0px 0px -40px 0px' });
  const reduce = useReducedMotion();
  const [safetyShown, setSafetyShown] = useState(false);
  const Tag = motion[as] || motion.div;

  // Safety net: if the observer never fires, keep content visible.
  useEffect(() => {
    if (inView || reduce) return;
    const timer = setTimeout(() => setSafetyShown(true), 1500);
    return () => clearTimeout(timer);
  }, [inView, reduce]);

  const visible = reduce || inView || safetyShown;
  const animate = visible
    ? { opacity: 1, y: 0, x: 0, scale: 1 }
    : { opacity: 0, y, x, scale };

  return (
    <Tag
      ref={ref}
      className={className}
      style={style}
      initial={false}
      animate={animate}
      transition={{ duration: visible ? duration : 0, delay: visible && inView ? delay : 0, ease: [0.16, 1, 0.3, 1] }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

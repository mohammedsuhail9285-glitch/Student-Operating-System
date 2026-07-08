import { useEffect, useRef } from 'react';
import { motion, useMotionValue, useTransform, animate } from 'framer-motion';

export default function AnimatedCounter({ value, suffix = '', duration = 2, className = '' }) {
  const count = useMotionValue(0);
  const rounded = useTransform(count, latest => Math.round(latest));
  const ref = useRef(null);

  useEffect(() => {
    const controls = animate(count, value, {
      duration,
      ease: 'easeOut',
    });
    return () => controls.stop();
  }, [value, duration, count]);

  useEffect(() => {
    const unsubscribe = rounded.on('change', latest => {
      if (ref.current) {
        ref.current.textContent = latest + suffix;
      }
    });
    return () => unsubscribe();
  }, [rounded, suffix]);

  return <motion.span ref={ref} className={className}>0{suffix}</motion.span>;
}

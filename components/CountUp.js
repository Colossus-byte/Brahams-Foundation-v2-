'use client';

import { useEffect, useRef, useState } from 'react';

function parseStat(raw) {
  const match = String(raw).match(/^([\d,]+(?:\.\d+)?)(.*)$/);
  if (!match) return { target: 0, prefix: '', suffix: String(raw) };
  return { target: parseFloat(match[1].replace(/,/g, '')), prefix: '', suffix: match[2] || '' };
}

export default function CountUp({ value, duration = 1500 }) {
  const { target, suffix } = parseStat(value);
  const [display, setDisplay] = useState(0);
  const spanRef = useRef(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const el = spanRef.current;
    if (!el || !target) {
      if (!target) setDisplay(0);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting || hasAnimated.current) return;
          hasAnimated.current = true;
          const start = performance.now();

          const step = (now) => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setDisplay(Math.round(target * eased));
            if (progress < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
          observer.disconnect();
        });
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target, duration]);

  return <span ref={spanRef}>{display.toLocaleString()}{suffix}</span>;
}

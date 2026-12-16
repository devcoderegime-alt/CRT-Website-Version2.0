"use client";

import { useEffect, useRef, useState } from "react";

const STATS = [
  [200, "👥", "Happy Clients"],
  [1200, "💼", "Projects in app development"],
  [20, "🌐", "Countries Served"],
  [50, "⭐", "Expert Team Members"],
  [6, "🏆", "Years of Market Domination"],
];

const DURATION_MS = 1400;

export default function Stats() {
  const ref = useRef(null);
  const [values, setValues] = useState(() => STATS.map(() => 0));

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;

    const run = () => {
      const start = performance.now();
      const tick = (now) => {
        const p = reduceMotion ? 1 : Math.min((now - start) / DURATION_MS, 1);
        setValues(STATS.map(([n]) => Math.round(n * p)));
        if (p < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        run();
      },
      { threshold: 0.2 }
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="card stats rv" id="stats" ref={ref}>
      {STATS.map(([, icon, label], i) => (
        <div key={label}>
          <span className="ic">{icon}</span>
          <span>
            <strong data-n={STATS[i][0]}>{values[i]}+</strong>
            {label}
          </span>
        </div>
      ))}
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";
import { TRUST_COLORS, TRUST_POINTS } from "@/lib/content";
import { TRUST_VISUALS } from "@/components/sections/trustVisuals";

const ROTATE_MS = 5000;

export default function TrustTabs() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  // Auto-rotate unless the user is hovering a tab or prefers reduced motion.
  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => setActive((i) => (i + 1) % TRUST_POINTS.length), ROTATE_MS);
    return () => clearInterval(timer);
  }, [paused]);

  return (
    <div className="tp" id="trust">
      <div className="tls rv">
        {TRUST_POINTS.map(([icon, title, text], i) => (
          <button
            key={title}
            type="button"
            className={i === active ? "tb2 on" : "tb2"}
            data-i={i}
            style={{ "--c": TRUST_COLORS[i] }}
            onMouseEnter={() => { setActive(i); setPaused(true); }}
            onMouseLeave={() => setPaused(false)}
            onFocus={() => setActive(i)}
            onClick={() => { setActive(i); setPaused(false); }}
          >
            <span className="ic">{icon}</span>
            <span>
              <h3>{title}</h3>
              <small>{text}</small>
            </span>
          </button>
        ))}
      </div>
      <div className="tv rv">
        {TRUST_POINTS.map(([, title, text], i) => (
          <div key={title} className={i === active ? "tvp on" : "tvp"} style={{ "--c": TRUST_COLORS[i] }}>
            <span className="nm" aria-hidden="true">{`0${i + 1}`}</span>
            <div className="v" aria-hidden="true">{TRUST_VISUALS[i]}</div>
            <h3>{title}</h3>
            <p>{text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

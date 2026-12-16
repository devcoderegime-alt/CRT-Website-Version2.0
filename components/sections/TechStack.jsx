"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { TECH_STACK } from "@/lib/content";

const NODES = {
  fe: { label: "Frontend", icon: "🖥️", color: "#4285F4", tech: TECH_STACK.Frontend },
  mo: { label: "Mobile", icon: "📱", color: "#EA4335", tech: TECH_STACK.Mobile },
  be: { label: "Backend", icon: "⚙️", color: "#FBBC05", tech: TECH_STACK.Backend },
  db: { label: "Database", icon: "🗄️", color: "#34A853", tech: TECH_STACK.Database },
  cl: { label: "Cloud", icon: "☁️", color: "#4285F4", tech: TECH_STACK.Cloud },
};

// Which layers connect. Mobile collapses to a single vertical chain.
const edgesFor = (mobile) =>
  mobile
    ? [["fe", "mo"], ["mo", "be"], ["be", "db"], ["db", "hub"], ["hub", "cl"]]
    : [["fe", "mo"], ["be", "db"], ["fe", "be"], ["mo", "db"], ["be", "hub"], ["db", "hub"], ["hub", "cl"]];

const EMPTY_GEO = { w: 0, h: 0, paths: [] };

export default function TechStack() {
  const rootRef = useRef(null);
  const svgRef = useRef(null);
  const nodeRefs = useRef({});
  const [selected, setSelected] = useState(null);
  const [hovered, setHovered] = useState(null);
  const [geo, setGeo] = useState(EMPTY_GEO);
  const [inView, setInView] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const [revealed, setRevealed] = useState(false);

  const active = selected ?? hovered;

  // Measure node positions and build SVG paths between them.
  const measure = () => {
    const root = rootRef.current;
    if (!root) return;
    const pos = (id) => {
      const el = nodeRefs.current[id];
      const l = el.offsetLeft, t = el.offsetTop, w = el.offsetWidth, h = el.offsetHeight;
      return { l, r: l + w, t, b: t + h, x: l + w / 2, y: t + h / 2 };
    };
    const mobile = window.matchMedia("(max-width: 760px)").matches;
    const paths = edgesFor(mobile).map(([a, b]) => {
      const A = pos(a), B = pos(b);
      let x1, y1, x2, y2, d;
      if (Math.abs(A.y - B.y) < 30) {
        x1 = A.r; y1 = A.y; x2 = B.l; y2 = A.y;
        d = `M${x1} ${y1}H${x2}`;
      } else {
        x1 = A.x; y1 = A.b; x2 = B.x; y2 = B.t;
        const m = (y1 + y2) / 2;
        d = Math.abs(x1 - x2) < 3 ? `M${x1} ${y1}V${y2}` : `M${x1} ${y1}C${x1} ${m} ${x2} ${m} ${x2} ${y2}`;
      }
      return { a, b, d, x1, y1, x2, y2 };
    });
    setGeo({ w: root.offsetWidth, h: root.offsetHeight, paths });
  };

  useLayoutEffect(() => {
    measure();
    const root = rootRef.current;
    const ro = new ResizeObserver(measure);
    if (root) ro.observe(root);
    window.addEventListener("load", measure);
    document.fonts?.ready.then(measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("load", measure);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Stroke length for the draw-on animation, set once per geometry change.
  useLayoutEffect(() => {
    svgRef.current?.querySelectorAll(".bg").forEach((p) => {
      p.style.setProperty("--L", Math.ceil(p.getTotalLength()) + 2);
    });
  }, [geo]);

  useEffect(() => {
    setReduceMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const el = rootRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setInView(true);
        setRevealed(true);
        observer.disconnect();
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const select = (id) => setSelected((prev) => (id !== "hub" && prev !== id ? id : null));

  const interactions = (id) => ({
    onMouseEnter: () => setHovered(id),
    onMouseLeave: () => setHovered(null),
    onFocus: () => setHovered(id),
    onBlur: () => setHovered(null),
    onClick: () => select(id),
  });

  const renderNode = (id, delayIndex) => {
    const n = NODES[id];
    const isSelected = selected === id;
    const dimmed = selected !== null && selected !== id;
    const className = ["tn", "rv", revealed && "in", isSelected && "sel", dimmed && "d"].filter(Boolean).join(" ");
    return (
      <button
        key={id}
        type="button"
        ref={(el) => (nodeRefs.current[id] = el)}
        className={className}
        id={`n-${id}`}
        data-id={id}
        style={{ "--c": n.color, transitionDelay: `${delayIndex * 0.12}s` }}
        aria-pressed={isSelected}
        {...interactions(id)}
      >
        <span className="th">
          <span className="ti">{n.icon}</span>
          <span>
            <b>{n.label}</b>
            <small>{`${n.tech.length} ${n.tech.length > 1 ? "technologies" : "technology"}`}</small>
          </span>
        </span>
        <span className="tcs">
          {n.tech.map((t) => (
            <span key={t} className="tc2">{t}</span>
          ))}
        </span>
      </button>
    );
  };

  const rootClass = ["tsw", selected !== null && "f", inView && "in"].filter(Boolean).join(" ");

  return (
    <div ref={rootRef} className={rootClass} id="tsw">
      <svg ref={svgRef} className="cn" id="cn" aria-hidden="true" width={geo.w} height={geo.h}>
        {geo.paths.map((p, i) => {
          const highlighted = active !== null && (p.a === active || p.b === active);
          return (
            <g key={`${p.a}-${p.b}`} className={highlighted ? "e hl" : "e"} data-a={p.a} data-b={p.b}>
              <path className="bg" d={p.d} />
              <path className="fl" d={p.d} />
              <circle className="nd" cx={p.x1} cy={p.y1} r="4" />
              <circle className="nd" cx={p.x2} cy={p.y2} r="4" />
              {reduceMotion ? null : (
                <circle className="mv" r="3.5">
                  <animateMotion
                    dur={`${3 + i * 0.4}s`}
                    begin={`${i * 0.5}s`}
                    repeatCount="indefinite"
                    path={p.d}
                  />
                </circle>
              )}
            </g>
          );
        })}
      </svg>

      <p className="ly">Layer 01 · Experience</p>
      <div className="tr">
        {renderNode("fe", 0)}
        {renderNode("mo", 1)}
      </div>

      <p className="ly">Layer 02 · Logic &amp; Data</p>
      <div className="tr">
        {renderNode("be", 2)}
        {renderNode("db", 3)}
      </div>

      <div className="hubw">
        <button
          type="button"
          ref={(el) => (nodeRefs.current.hub = el)}
          className={revealed ? "tn hub rv in" : "tn hub rv"}
          id="n-hub"
          data-id="hub"
          style={{ "--c": "#FBBC05", transitionDelay: ".5s" }}
          aria-label="Show all layers"
          {...interactions("hub")}
        >
          <span className="ti hi">
            <span>
              <span style={{ color: "#4285F4" }}>&lt;</span>
              <span style={{ color: "#EA4335" }}>/</span>
              <span style={{ color: "#34A853" }}>&gt;</span>
            </span>
          </span>
          <span>
            <b>Code Regime Engineering</b>
            <small>Click to show all layers</small>
          </span>
        </button>
      </div>

      <p className="ly lf">Layer 03 · Infrastructure</p>
      <div className="tr tr3">{renderNode("cl", 5)}</div>
    </div>
  );
}

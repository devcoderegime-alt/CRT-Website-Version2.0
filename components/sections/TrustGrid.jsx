import { SITE_URL, TRUST_POINTS } from "@/lib/content";

const ACCENT = ["#4285F4", "#34A853", "#FBBC05", "#EA4335"];

/* Small animated visual per card (pure CSS animation, no JS). */
const VISUALS = [
  <svg key="ring" viewBox="0 0 100 100" width="120" height="120" aria-hidden="true">
    <circle className="rp" cx="50" cy="50" r="12" />
    <circle className="rp" style={{ animationDelay: "-1s" }} cx="50" cy="50" r="12" />
    <circle className="rp" style={{ animationDelay: "-2s" }} cx="50" cy="50" r="12" />
    <circle cx="50" cy="50" r="7" fill="var(--c)" />
  </svg>,
  <div key="bars" className="vb" aria-hidden="true">
    {[30, 48, 40, 66, 58, 84, 100].map((h, i) => (
      <i key={h + "-" + i} style={{ height: `${h}%`, animationDelay: `${(i * 0.3).toFixed(1)}s` }}></i>
    ))}
  </div>,
  <svg key="check" viewBox="0 0 100 100" width="120" height="120" aria-hidden="true">
    <circle className="rot" cx="50" cy="50" r="36" fill="none" stroke="var(--c)" strokeWidth="5" strokeLinecap="round" strokeDasharray="70 40" />
    <path d="M36 52l10 10 20-22" fill="none" stroke="var(--c)" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>,
  <svg key="pulse" viewBox="0 0 100 60" width="150" height="90" aria-hidden="true">
    <polyline points="0,32 22,32 32,8 46,54 58,20 68,32 100,32" fill="none" stroke="color-mix(in srgb,var(--c) 30%,transparent)" strokeWidth="3.5" strokeLinejoin="round" />
    <polyline className="hb" points="0,32 22,32 32,8 46,54 58,20 68,32 100,32" fill="none" stroke="var(--c)" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>,
];

export default function TrustGrid() {
  return (
    <div className="tp" id="trust">
      {TRUST_POINTS.map(([icon, title, text], i) => (
        <article key={title} className="tpc rv" tabIndex={0} style={{ "--c": ACCENT[i] }}>
          <span className="tn0" aria-hidden="true">{`0${i + 1}`}</span>
          <div className="tvz">{VISUALS[i]}</div>
          <div>
            <div className="ic">{icon}</div>
            <h3>{title}</h3>
            <p>{text}</p>
          </div>
        </article>
      ))}
    </div>
  );
}

import { INDUSTRIES, SITE_URL } from "@/lib/content";

export default function IndustryGrid() {
  return (
    <div className="grid" id="ind">
      {INDUSTRIES.map(([icon, name, slug]) => (
        <article key={name} className="card ind rv">
          <div className="ic">{icon}</div>
          <h3>{name}</h3>
          <a className="more" href={slug ? SITE_URL + slug : "/portfolio"}>Explore Solutions →</a>
        </article>
      ))}
      <article className="card ind rv cta2">
        <h3>Don’t see your industry?</h3>
        <a className="more" href="/contact-us">Talk to our team →</a>
      </article>
    </div>
  );
}

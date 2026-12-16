import { SERVICES } from "@/lib/content";
import { serviceHref } from "@/lib/product-routes";

export default function ServiceGrid() {
  return (
    <div className="grid" id="svc">
      {SERVICES.map(([icon, title, text, slug]) => (
        <article key={slug} className="card svc rv">
          <div className="ic">{icon}</div>
          <h3>{title}</h3>
          <p>{text}</p>
          <a className="more" href={serviceHref(slug)}>Explore More →</a>
        </article>
      ))}
    </div>
  );
}

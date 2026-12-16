import { ACCENTS, REVIEW_LOGOS, REVIEW_PLATFORMS } from "@/lib/content";

const COPIES = 3;

export default function ReviewsMarquee() {
  return (
    <div className="aw">
      <h3 className="awh">Find us on leading review platforms</h3>
      <div className="awm">
        <div id="awt">
          <div className="awr">
            {Array.from({ length: COPIES }, (_, copy) =>
              REVIEW_PLATFORMS.map(([name, url], i) => (
                <a
                  key={`${copy}-${name}`}
                  className="al"
                  href={url}
                  style={{ "--c": ACCENTS[i % 4] }}
                  aria-label={copy === 0 ? `${name} reviews` : undefined}
                  aria-hidden={copy > 0 ? true : undefined}
                  tabIndex={copy > 0 ? -1 : undefined}
                >
                  <span className="lgo">
                    <img src={REVIEW_LOGOS[name]} alt={copy === 0 ? name : ""} loading="lazy" />
                  </span>
                  <span className="vp">View profile →</span>
                </a>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

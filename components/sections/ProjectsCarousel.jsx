"use client";

import { useEffect, useState } from "react";
import { ACCENTS, PROJECTS, SITE_URL } from "@/lib/content";

const viewportCount = () => (window.innerWidth > 980 ? 3 : 1);

export default function ProjectsCarousel() {
  const [index, setIndex] = useState(0);
  const [perView, setPerView] = useState(1);
  const count = PROJECTS.length;

  useEffect(() => {
    const sync = () => setPerView(viewportCount());
    sync();
    window.addEventListener("resize", sync);
    return () => window.removeEventListener("resize", sync);
  }, []);

  const go = (n) => setIndex(((n % count) + count) % count);

  // Keep the active card centred when showing three at once.
  const offset = Math.max(0, Math.min(index - (perView === 3 ? 1 : 0), count - perView));

  return (
    <>
      <div className="pcw">
        <div
          className="pct"
          id="pjt"
          style={{ "--n": perView, transform: `translateX(-${(offset * 100) / perView}%)` }}
        >
          {PROJECTS.map(([name, category, description, tags], i) => (
            <article
              key={name}
              className={i === index ? "pc on" : "pc"}
              style={{ "--c": ACCENTS[i % 4] }}
              onClick={(event) => {
                if (!event.target.closest("a")) go(i);
              }}
            >
              <div className="card pin">
                <div className="pcv">
                  <span>{name[0]}</span>
                  <div className="ptg">
                    {tags.map((tag) => (
                      <i key={tag}>{tag}</i>
                    ))}
                  </div>
                </div>
                <div className="pb">
                  <h3>{name}</h3>
                  <small>{category}</small>
                  <p>{description}</p>
                  <a className="more" href="/portfolio">View Case Study →</a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
      <div className="ctl">
        <button id="pjp" type="button" aria-label="Previous project" onClick={() => go(index - 1)}>←</button>
        <div className="dots" id="pjd">
          {PROJECTS.map(([name], i) => (
            <button
              key={name}
              type="button"
              aria-label={`Project ${i + 1}`}
              className={i === index ? "on" : undefined}
              onClick={() => go(i)}
            ></button>
          ))}
        </div>
        <button id="pjn" type="button" aria-label="Next project" onClick={() => go(index + 1)}>→</button>
      </div>
    </>
  );
}

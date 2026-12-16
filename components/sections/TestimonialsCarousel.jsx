"use client";

import { useEffect, useState } from "react";
import { TESTIMONIALS } from "@/lib/content";

export default function TestimonialsCarousel() {
  const [index, setIndex] = useState(0);
  const count = TESTIMONIALS.length;

  useEffect(() => {
    const timer = setInterval(() => setIndex((i) => (i + 1) % count), 8000);
    return () => clearInterval(timer);
  }, [count]);

  const go = (n) => setIndex(((n % count) + count) % count);

  return (
    <>
      <div className="car">
        <div className="trk" id="trk" style={{ transform: `translateX(-${index * 100}%)` }}>
          {TESTIMONIALS.map(([quote, name, company]) => (
            <div key={name} className="sl">
              <figure className="card tq" style={{ margin: "auto" }}>
                <div className="av">{name[0]}</div>
                <p>{quote}</p>
                <b>{name}</b>
                <small>{company}</small>
              </figure>
            </div>
          ))}
        </div>
      </div>
      <div className="ctl">
        <button id="pv" type="button" aria-label="Previous" onClick={() => go(index - 1)}>←</button>
        <button id="nx" type="button" aria-label="Next" onClick={() => go(index + 1)}>→</button>
      </div>
    </>
  );
}

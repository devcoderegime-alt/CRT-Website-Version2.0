"use client";

import { useState } from "react";
import { PROCESS_STEPS } from "@/lib/content";

export default function ProcessSteps() {
  const [active, setActive] = useState(0);
  const [title, description] = PROCESS_STEPS[active];

  return (
    <>
      <div className="steps" id="steps">
        {PROCESS_STEPS.map(([stepTitle], i) => (
          <button
            key={stepTitle}
            type="button"
            className={i === active ? "st on" : "st"}
            onClick={() => setActive(i)}
          >
            <i>{`0${i + 1}`}</i>
            <h3>{stepTitle}</h3>
          </button>
        ))}
      </div>
      <div className="card" id="sd" aria-live="polite">
        <h3>{`Step 0${active + 1} – ${title}`}</h3>
        <p>{description}</p>
      </div>
    </>
  );
}

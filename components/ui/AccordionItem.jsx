"use client";

import { useState } from "react";

export default function AccordionItem({ icon, title, children, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className={open ? "card acc open" : "card acc"}>
      <button type="button" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
        {icon ? <span className="ic">{icon}</span> : null}
        {title}
        <em>+</em>
      </button>
      <div className="pn">
        <div>
          <p>{children}</p>
        </div>
      </div>
    </div>
  );
}

"use client";

import { useEffect } from "react";

/**
 * Adds the `in` class to `.rv` blocks (and the process timeline) as they
 * scroll into view, which drives the CSS reveal transitions.
 */
export default function RevealObserver() {
  useEffect(() => {
    const targets = document.querySelectorAll(".rv, #steps");
    if (!targets.length || !("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("in"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("in");
          observer.unobserve(entry.target);
        }),
      { threshold: 0.05, rootMargin: "0px 0px -4% 0px" }
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return null;
}

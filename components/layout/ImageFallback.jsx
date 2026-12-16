"use client";

import { useEffect } from "react";

/**
 * Replaces inline onerror handlers in converted pages: an <img data-fallback> that fails to load
 * is hidden and its next sibling (the text fallback) is shown.
 */
export default function ImageFallback() {
  useEffect(() => {
    const onError = (event) => {
      const img = event.target;
      if (!(img instanceof HTMLImageElement) || !img.hasAttribute("data-fallback")) return;
      img.style.display = "none";
      if (img.nextElementSibling) img.nextElementSibling.style.display = "block";
    };
    document.addEventListener("error", onError, true);
    return () => document.removeEventListener("error", onError, true);
  }, []);
  return null;
}

"use client";

import { useRef } from "react";
import { productHref } from "@/lib/product-routes";

/** Product card with a pointer-driven 3D tilt on its preview mock. */
export default function ProductCard({ name, tagline, description, slug }) {
  const articleRef = useRef(null);
  const mockRef = useRef(null);

  const onMove = (event) => {
    const mock = mockRef.current;
    const article = articleRef.current;
    if (!mock || !article) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const r = article.getBoundingClientRect();
    const x = (event.clientX - r.left) / r.width - 0.5;
    const y = (event.clientY - r.top) / r.height - 0.5;
    mock.style.transform = `rotateY(${x * 30}deg) rotateX(${-y * 20}deg)`;
  };

  const onLeave = () => {
    if (mockRef.current) mockRef.current.style.transform = "";
  };

  return (
    <article ref={articleRef} className="card prod rv" onMouseMove={onMove} onMouseLeave={onLeave}>
      <div className="pm">
        <div ref={mockRef} className="m ph3">
          <i></i>
          {name}
          <u></u>
          <u></u>
          <u></u>
        </div>
      </div>
      <h3>{name}</h3>
      <p style={{ margin: "6px 0" }}>
        <b style={{ color: "var(--hd)" }}>{tagline}</b>
      </p>
      <p style={{ margin: "0 0 18px", fontSize: "15px" }}>{description}</p>
      <a className="btn p" href={productHref(slug)}>View Product</a>
    </article>
  );
}

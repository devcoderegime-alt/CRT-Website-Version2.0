import Link from "next/link";

export default function NotFound() {
  return (
    <main className="w" style={{ minHeight: "70vh", display: "grid", placeItems: "center", textAlign: "center", paddingTop: 140 }}>
      <div>
        <p className="eyebrow">404</p>
        <h1 style={{ fontSize: "clamp(32px, 5vw, 52px)", margin: "12px 0 16px" }}>Page not found</h1>
        <p>The page you are looking for does not exist or has moved.</p>
        <p style={{ marginTop: 24 }}>
          <Link className="btn p" href="/">Back to home →</Link>
        </p>
      </div>
    </main>
  );
}

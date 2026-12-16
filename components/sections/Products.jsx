import ProductGrid from "@/components/sections/ProductGrid";

export default function Products() {
  return (
    <section id="products" style={{"background": "linear-gradient(var(--bg),var(--bg2),var(--bg))"}}><div className="w"><div className="head rv"><span className="eyebrow">Our Products</span><h2>Launch Faster With <span>Ready-To-Scale Platforms</span></h2><p>Complete ecosystems with full source code, built for performance, security and flexibility.</p></div><ProductGrid /></div></section>
  );
}

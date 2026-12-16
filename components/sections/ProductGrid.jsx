import { PRODUCTS } from "@/lib/content";
import ProductCard from "@/components/sections/ProductCard";

export default function ProductGrid() {
  return (
    <div className="grid" id="prod">
      {PRODUCTS.map(([name, tagline, description, slug]) => (
        <ProductCard
          key={slug}
          name={name}
          tagline={tagline}
          description={description}
          slug={slug}
        />
      ))}
    </div>
  );
}

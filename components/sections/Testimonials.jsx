import TestimonialsCarousel from "@/components/sections/TestimonialsCarousel";
import ReviewsMarquee from "@/components/sections/ReviewsMarquee";

export default function Testimonials() {
  return (
    <section><div className="w"><div className="head rv"><span className="eyebrow">Client Testimonials</span><h2>Listen To <span>Our Clients</span></h2></div><TestimonialsCarousel /><ReviewsMarquee /></div></section>
  );
}

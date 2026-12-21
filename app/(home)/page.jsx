import Hero from "@/components/sections/Hero";
import StatsStrip from "@/components/sections/StatsStrip";
import About from "@/components/sections/About";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import WhyCode from "@/components/sections/WhyCode";
import Services from "@/components/sections/Services";
import Products from "@/components/sections/Products";
import Industries from "@/components/sections/Industries";
import Trust from "@/components/sections/Trust";
import Process from "@/components/sections/Process";
import Tech from "@/components/sections/Tech";
import Projects from "@/components/sections/Projects";
import Testimonials from "@/components/sections/Testimonials";
import Faq from "@/components/sections/Faq";
import CtaBanner from "@/components/sections/CtaBanner";

export const metadata = {
  alternates: { canonical: "https://www.coderegimetechnologies.com/" },
};

export default function HomePage() {
  return (
    <main id="home">
      <Hero />
      <StatsStrip />
      <About />
      <WhyChooseUs />
      <WhyCode />
      <Services />
      <Products />
      <Industries />
      <Trust />
      <Process />
      <Tech />
      <Projects />
      <Testimonials />
      <Faq />
      <CtaBanner />
    </main>
  );
}

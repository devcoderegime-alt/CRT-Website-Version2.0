import ProjectsCarousel from "@/components/sections/ProjectsCarousel";

export default function Projects() {
  return (
    <section id="projects"><div className="w"><div className="head rv"><span className="eyebrow">Our Work</span><h2>Selected <span>Projects</span></h2><p>Explore some of our featured projects where we’ve turned ideas into powerful digital solutions.</p></div><ProjectsCarousel /><p style={{"textAlign": "center", "marginTop": "24px"}}><a className="btn ob" href="/portfolio">View Full Portfolio →</a></p></div></section>
  );
}

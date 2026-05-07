import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Services from "@/components/sections/Services";
import Projects from "@/components/sections/Projects";
import Workflow from "@/components/sections/Workflow";
import TechStack from "@/components/sections/TechStack";
import Testimonials from "@/components/sections/Testimonials";
import CTA from "@/components/sections/CTA";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-off-white overflow-x-hidden">
      <Hero />
      <About />
      <Services />
      <Projects />
      <Workflow />
      <TechStack />
      <Testimonials />
      <CTA />
      <Footer />
    </main>
  );
}

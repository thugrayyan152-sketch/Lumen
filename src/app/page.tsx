import SmoothScroll from "@/lib/SmoothScroll";
import ScrollProgress from "@/components/ScrollProgress";
import FlowField from "@/components/FlowField";
import Cursor from "@/components/Cursor";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import About from "@/components/About";
import Services from "@/components/Services";
import Work from "@/components/Work";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <SmoothScroll>
      <ScrollProgress />
      <FlowField />
      <Cursor />
      <Navbar />
      <main id="main" className="relative z-10">
        <Hero />
        <Marquee />
        <About />
        <Services />
        <Work />
        <Testimonials />
        <Contact />
      </main>
    </SmoothScroll>
  );
}

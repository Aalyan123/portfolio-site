import { useEffect } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import Lenis from "@studio-freight/lenis";

import Herosection from "../sections/Herosection";
import LogosCorousel from "../sections/LogosCorousel";
import Features from "../sections/Features";
import Pricing from "../sections/Pricing";
import Feedback from "../sections/Feedback";
import CallToAction from "../sections/CallToAction";
import Footer from "../sections/Footer";

gsap.registerPlugin(ScrollTrigger);

const Homepage = () => {
  useEffect(() => {
    // Lenis
    const lenis = new Lenis({
      duration: 1.2,
      smoothWheel: true,
    });

    lenis.on("scroll", ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenis.raf(time * 6000);
    });

    gsap.ticker.lagSmoothing(0);

    // GSAP animation
    gsap.utils.toArray(".feature").forEach((el) => {
      gsap.fromTo(
        el,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 80%",
            once: true,
          },
        }
      );
    });

    // Cleanup
    return () => {
      lenis.destroy();
      ScrollTrigger.getAll().forEach((t) => t.kill());
      gsap.ticker.remove(() => {});
    };
  }, []);

  return (
    <div>
      <Herosection />
      <LogosCorousel />
      <Features />
      <Pricing />
      <Feedback />
      <CallToAction />
      <Footer />
    </div>
  );
};

export default Homepage;

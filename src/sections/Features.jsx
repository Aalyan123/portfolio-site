import { BarChart3, Wallet, ShieldCheck, ArrowUpDown } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import fit1 from "../assets/fit1.png";
import fit2 from "../assets/fit2.png";
import fit3 from "../assets/fit3.png";
import fit4 from "../assets/fit4.png";
import { motion, AnimatePresence } from "framer-motion";

const features = [
  { title: "Advanced Trading Interface", description: "Professional-grade trading tools with real-time market data and advanced charting capabilities.", icon: <BarChart3 className="w-6 h-6" />, image: fit1 },
  { title: "Portfolio Management", description: "Track your investments and monitor your gains.", icon: <Wallet className="w-6 h-6" />, image: fit2 },
  { title: "Security & Verification", description: "Industry-leading security measures.", icon: <ShieldCheck className="w-6 h-6" />, image: fit3 },
  { title: "Performance Analytics", description: "Detailed analytics to make informed decisions.", icon: <ArrowUpDown className="w-6 h-6" />, image: fit4 },
];

const Features = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const intervalRef = useRef(null);

  const handleHover = (index) => {
    setIsPaused(true);
    setActiveIndex(index);
  };

  const handleLeave = () => {
    setIsPaused(false);
  };

  useEffect(() => {
    if (!isPaused) {
      intervalRef.current = setInterval(() => {
        setActiveIndex((prev) => (prev + 1) % features.length);
      }, 2000);
    }

    return () => clearInterval(intervalRef.current);
  }, [isPaused]);

  return (
    <section className="bg-black mx-auto px-6 pt-40 pb-20">
      {/* Heading */}
      <div className="max-w-7xl mx-auto lg:mx-0 text-center lg:text-left mb-16">
        <p className="font-custom text-4xl md:text-6xl">Advanced Trading</p>
        <span className="font-custom text-4xl md:text-6xl bg-clip-text text-transparent bg-linear-to-tr from-indigo-200 to-indigo-300">
          Features & Tools
        </span>
        <p className="text-lg text-zinc-400 mt-4 max-w-2xl mx-auto lg:mx-0 font-['Poppins']">
          Experience professional-grade trading tools and features designed for both novice and experienced crypto traders.
        </p>
      </div>

      {/* Features + Image */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-8xl mx-auto">
        {/* Feature list */}
        <div className="flex flex-col gap-4">
          {features.map((feature, index) => (
            <div
              key={index}
              onMouseEnter={() => handleHover(index)}
              onMouseLeave={handleLeave}
              className={`flex items-start gap-4 p-4 rounded-xl border transition-all duration-300 cursor-pointer
                ${activeIndex === index ? "bg-indigo-500/10 border-indigo-400/40" : "border-transparent"}
                hover:bg-[#0e061b] hover:border-indigo-800/70`}
            >
              <div className="mt-4">{feature.icon}</div>
              <div>
                <h3 className="bg-clip-text text-transparent bg-linear-to-tr from-indigo-200 to-indigo-400 font-custom text-lg"
                  >
                  {feature.title}
                </h3>
                <p className={`text-md transition-colors duration-300
                  ${activeIndex === index ? "text-zinc-200" : "text-zinc-400"}`}>
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Feature image */}
        <div className="rounded-xl overflow-hidden bottom-10 w-full h-96 relative md:h-110">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              className="w-full h-full absolute inset-0"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
            >
              <img
                src={features[activeIndex].image}
                alt={features[activeIndex].title}
                className="w-full h-full object-contain"
              />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default Features;

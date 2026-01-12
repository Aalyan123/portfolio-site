import React from "react";
import { motion } from "framer-motion";
import logo1 from "../assets/log1.png";
import logo2 from "../assets/log2.png";
import logo3 from "../assets/log3.png";
import logo4 from "../assets/log4.png";
import logo5 from "../assets/log5.png";

const logos = [logo1, logo2, logo3, logo4, logo5];

const LogosCarousel = () => {
  return (
    <div className="overflow-hidden w-full">
      <motion.div
        className="flex gap-24 w-max mt-22"
        initial={{ x: 0 }}
        animate={{ x: "-50%" }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        {[...logos, ...logos].map((logo, i) => (
          <motion.img
            key={i}
            src={logo}
            
            className="h-12 object-contain"
            initial={{
                opacity: 0.5
            }}
            whileHover={{
                opacity: 1,
                scale: 1.05,
                transition:{duration: 0.2}
            }}
          />
        ))}
      </motion.div>
    </div>
  );
};

export default LogosCarousel;

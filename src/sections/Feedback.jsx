import React, { useState } from 'react'
import img1 from "../assets/av1.png"
import img2 from "../assets/av2.png"
import img3 from "../assets/av3.png"
import img4 from "../assets/av4.png"
import { motion, useAnimation } from 'framer-motion'

const Feedback = () => {
  const [isPaused, setIsPaused] = useState(false);

  const testimonials = [
    {
      name: "Michael Chen",
      role: "Professional Trader",
      image: img1,
      content:
        "The real-time market data and advanced trading features have significantly improved my trading performance. The platform's security measures give me peace of mind.",
    },
    {
      name: "Sarah Johnson",
      role: "Crypto Fund Manager",
      image: img2,
      content:
        "ForexTrade's institutional-grade tools have transformed our trading strategy. The API integration and automated features have saved us countless hours.",
    },
    {
      name: "David Wilson",
      role: "Early Forex Investor",
      image: img3,
      content:
        "The customer support is exceptional, and the platform's intuitive design made getting started with crypto trading seamless. A game-changer for both beginners and pros.",
    },
    {
      name: "Emily Zhang",
      role: "DeFi Developer",
      image: img4,
      content:
        "We've seen remarkable improvements in our trading efficiency since switching to ForexTrade. The smart order routing and liquidity aggregation are particularly impressive.",
    },
    {
      name: "James Rodriguez",
      role: "Forex Security Expert",
      image: img1,
      content:
        "The security features are robust and the regular updates keep us ahead of emerging threats. It's exactly what the Forex industry needed.",
    },
    {
      name: "Lisa Thompson",
      role: "Portfolio Manager",
      image: img3,
      content:
        "The platform's ability to handle complex trading strategies while maintaining simplicity in its interface is remarkable. It's been invaluable for our portfolio management.",
    },
  ];

  return (
     <div className="overflow-hidden px-4 sm:px-8">
      {/* Heading */}
      <div className="flex flex-col items-center text-center mt-10">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-custom">
          Trusted by Traders
        </h2>
        <p className="text-sm sm:text-base lg:text-lg text-zinc-400 mt-4 max-w-xl">
          Join thousands of satisfied traders on ForexTrade
        </p>
      </div>

      {/* Slider */}
      <motion.div
        className="flex gap-4 sm:gap-6 lg:gap-8 py-10"
        animate={{
          x: isPaused ? 0 : ['0%', '-50%'],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: 'linear',
        }}
      >
        {[...testimonials, ...testimonials].map((item, index) => (
          <motion.div
            key={index}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            whileHover={{ scale: 1.03 }}
            className="
              shrink-0
              rounded-2xl
              bg-gray-900/60
              border border-transparent
              hover:border-gray-800
              p-5 sm:p-6
              w-65
              sm:w-75
              lg:w-85
              cursor-pointer
            "
          >
            <div className="flex items-center gap-4">
              <img
                src={item.image}
                alt={item.name}
                className="w-10 h-10 sm:w-12 sm:h-12 rounded-full object-cover"
              />
              <div>
                <p className="text-sm sm:text-base font-semibold">
                  {item.name}
                </p>
                <p className="text-xs sm:text-sm text-zinc-400">
                  {item.role}
                </p>
              </div>
            </div>

            <p className="mt-4 text-sm sm:text-base text-gray-300 leading-relaxed">
              {item.content}
            </p>
          </motion.div>
        ))}
      </motion.div>
    </div>
  )
}
export default Feedback
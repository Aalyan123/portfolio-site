import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Command, Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = ["Features", "Prices", "Testimonials"];
  
  const mVar = {
    closed: { opacity: 0, scale: 0.95, transition: { staggerChildren: 0.05, staggerDirection: -1 } },
    open: { opacity: 1, scale: 1, transition: { staggerChildren: 0.1, delayChildren: 0.2 } }
  };
  const iVar = { closed: { opacity: 0, x: -10 }, open: { opacity: 1, x: 0 } };

  return (
    <header className="fixed top-3.5 left-1/2 -translate-x-1/2 z-50 w-full flex justify-center font-custom">
    <div 
  className={`transition-all ease-in-out py-3 rounded-full shadow-2xl backdrop-blur backdrop-invert-3 
  ${isScrolled 
    ? "bg-[#1b1b1b]/40 w-[97%] max-w-3xl border border-white/40 duration-200" 
    : "bg-[#1b1b1b]/80 w-[93%] max-w-4xl border border-white/10 duration-800"
  }`}
>

        <nav className="flex items-center justify-between px-6">
          <div className="flex items-center gap-2 hover:-translate-y-1 duration-200 cursor-pointer">
            <Command className="w-5 h-5 text-indigo-400" />
            <span className="font-bold text-lg text-white">ForexTrade</span>
          </div>

          <div className="hidden md:flex items-center gap-8 text-zinc-200">
            {links.map(l => (
              <a key={l} href={`#${l.toLowerCase()}`} className="hover:-translate-y-0.5 duration-200 hover:text-indigo-300 font-custom1">
                {l}
              </a>
            ))}
            <button className="bg-linear-to-r from-indigo-400 to-indigo-700 px-5 py-1.5 rounded-full hover:shadow-[0_0_20px_rgba(79,70,229,0.4)] hover:-translate-y-1 duration-200 shadow-lg text-white">
              Start Trading
            </button>
          </div>

          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-zinc-200">
            {isOpen ? <X /> : <Menu />}
          </button>
        </nav>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial="closed" 
            animate="open" 
            exit="closed" 
            variants={mVar} 
            className="absolute top-20 left-4 right-4 bg-[#1b1b1b] border border-white/10 rounded-xl p-6 flex flex-col gap-6 shadow-2xl md:hidden origin-top"
          >
            {links.map(l => (
              <motion.a key={l} variants={iVar} href={`#${l.toLowerCase()}`} onClick={() => setIsOpen(false)} className="text-xl font-medium text-zinc-300 hover:text-indigo-400 transition-colors">
                {l}
              </motion.a>
            ))}
            <motion.button variants={iVar} className="w-full bg-indigo-600 py-4 rounded-xl font-bold text-white shadow-lg active:scale-95 transition-transform">
              Start Trading
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;

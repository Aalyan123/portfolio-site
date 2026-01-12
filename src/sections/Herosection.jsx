import React from 'react';
import heroimg from "../assets/heroimg.png"
import { ArrowRight, Command } from 'lucide-react';

const Herosection = () => {
  return (
    <section className="relative container lex flex-col items-center mx-auto px-6 pt-40 pb-20 overflow-hidden">
      {/* Sub-title Badge */}
      <div className="inline-flex items-center gap-2 py-1.5 px-4 mb-6 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-colors cursor-pointer group">
        <Command className="w-4 h-4 text-indigo-400 group-hover:rotate-12 transition-transform" />
        <span className="text-zinc-300 text-sm font-medium font-custom">
          Next-gen forex trading platform
        </span>
      </div>

      {/* Hero Content */}
      <div className="max-w-auto">
        <h1 className="text-5xl md:text-7xl mb-6 tracking-tight  font-custom leading-[1.1]">
          <span className="bg-clip-text text-transparent bg-linear-to-tr from-indigo-200 to-indigo-400">
            Trade forex with
          </span>
          <br />
          <span className="text-zinc-50 font-medium">confidence and security</span>
        </h1>

        <p className="text-lg md:text-xl text-zinc-400 mb-10 max-w-3xl  font-['Poppins']">
          Experience seamless forex trading with advanced features, real-time analytics, and institutional-grade security.
          <span className="text-zinc-200">Start trading in minutes.</span>
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 items-center sm:items-start mb-16">
          <button className="w-full sm:w-auto bg-linear-to-r from-indigo-400 to-indigo-700 hover:bg-indigo-500 text-white px-8 py-4 rounded-full font-bold transition-all hover:-translate-y-1 shadow-lg shadow-indigo-500/20 active:scale-95 font-custom1 tracking-wide"> Start Trading Now
          </button>
          
          <button className="w-full sm:w-auto flex items-center justify-center gap-2 text-white border tracking-wide border-zinc-700 px-8 py-4 rounded-full font-bold hover:bg-[#1d2136] transition-all group font-custom1">
            View Markets
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Hero Image / Dashboard Preview */}
        <div className="relative mt-10 mx-auto max-w-5xl rounded-2xl border border-white/10 bg-zinc-900/50 p-2 shadow-2xl">
          <div className="rounded-xl overflow-hidden bg-zinc-950 border border-white/5">
            {/* Replace with your actual image path */}
            <img 
              src={heroimg} 
              alt="Trading Dashboard" 
              className="w-full h-auto object-cover opacity-80"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Herosection;

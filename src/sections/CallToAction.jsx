import React from 'react'
import crack from "../assets/crack.png"
import { ArrowRight } from 'lucide-react';


const CallToAction = () => {
  return (
    <div>
        <div className='relative flex items-center justify-center px-4 sm:px-6 lg:px-8'>
         <img 
         className='opacity-40 scale-85'
         src={crack} alt="crack" />
          <div className='absolute w-full max-w-[95vw] sm:max-w-3xl lg:max-w-4xl bg-black/50 px-6 sm:px-12 md:px-16 lg:px-20 py-6 sm:py-8 border border-white/15 rounded-2xl shadow-lg backdrop-blur backdrop-invert-7 backdrop-sepia-20'>
            <div className='flex flex-col  items-center'>
              <h2 className='text-3xl sm:text-4xl md:text-5xl font-custom text-center'>Ready to start trading?</h2>
              <p className='text-sm sm:text-base md:text-lg font-[poppins] text-center mt-3 sm:mt-5 text-zinc-300 max-w-xl px-2'>Join thousands of traders who have already discovered the power of our platform.</p>
          
             <button className="w-full flex items-center justify-center gap-2 mt-4 sm:mt-5 sm:w-auto bg-linear-to-r from-indigo-300 to-indigo-700 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full font-bold transition-all hover:-translate-y-1 shadow-lg shadow-indigo-500/20 font-custom1 text-sm sm:text-base"> 
               Start Trading Now
               <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
             </button>
            </div>
          </div>
        </div>
 
    </div>
  )
}

export default CallToAction
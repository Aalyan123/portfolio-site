import { div } from 'framer-motion/client';
import {useState} from 'react';



const PricingCard = ({ 
  isPopular, 
  title, 
  price, 
  period, 
  description, 
  features 
}) => {

  return (
    <div  className={`relative bg-zinc-900 rounded-xl p-8 ${isPopular ? 'border-2 border-blue-500' : 'border-2 border-zinc-700/50'}`}>
      {/* Popular Badge */}
      {isPopular && (
        <div className="absolute ">
          <span className="bg-indigo-400/30 text-white font-[poppins] px-4 py-1 rounded-full text-sm">
            Most Popular
          </span>
        </div>
      )}
      
      {/* Header */}
      <div className="mb-8">
        <h3 className={`text-white text-xl mb-4 font-custom tracking-wide ${isPopular? "mt-12": ""}`}>{title}</h3>
        <div className="flex items-baseline gap-1 mb-4">
          <span className={`text-5xl font-bold text-indigo-300 font-custom`}>
            {price}
          </span>
          {period && <span className="text-gray-400 text-xl font-custom">{period}</span>}
        </div>
        <p className="text-gray-400 font-[poppins]">{description}</p>
      </div>
      
      {/* Features */}
      <div className="mb-8 space-y-4 font-[poppins]">
        {features.map((feature, index) => (
          <div key={index} className="flex items-start gap-3">
            <svg className="w-5 h-5 text-blue-500 mt-0.5 shrink-" fill="none" viewBox="0 0 20 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <span className="text-gray-200 text-md">{feature}</span>
          </div>
        ))}
      </div>
      
      {/* Button */}
      <button className="w-full bg-indigo-500 hover:bg-indigo-400/10 ease-out duration-200 font-custom text-white text-lg py-4 rounded-full transition-colors">
        Start Trading
      </button>
    </div>
  );
};

const Pricing = () => {


  const pricingData = [
    {
      title: "Basic Trader",
      price: "$0",
      period: "/month",
      description: "Perfect for beginners starting their crypto journey",
      features: [
        "Basic spot trading",
        "Market & limit orders",
        "Basic market analysis",
        "Email support"
      ],
      isPopular: false
    },
    {
      title: "Pro Trader",
      price: "$29",
      period: "/month",
      description: "Advanced features for serious traders",
      features: [
        "Advanced trading tools",
        "Margin trading up to 10x",
        "Advanced technical analysis",
        "Priority support",
        "API access"
      ],
      isPopular: true
    },
    {
      title: "Institutional",
      price: "Custom",
      period: "",
      description: "Enterprise-grade solutions for institutions",
      features: [
        "Custom trading solutions",
        "Unlimited trading volume",
        "OTC desk access",
        "Dedicated account manager",
        "Custom API integration",
        "24/7 priority support"
      ],
      isPopular: false
    }
  ];

  return (
    <div>
     <div className="text-center pt-16">
        <h2 className="text-4xl md:text-6xl font-custom tracking-wide">
  <span className="text-white">
    Choose your
     <span className="bg-clip-text ml-2 text-transparent bg-linear-to-tr from-indigo-200 to-indigo-400">
      Trading
    </span>
  </span><br />
   <span className="inline-block bg-clip-text text-transparent bg-linear-to-tr from-indigo-200 to-indigo-400">
     Plan
  </span>
</h2>
<p className='text-lg text-center font-[poppins] text-zinc-400 mt-5'>  Select the perfect trading plan with advanced features and competitive fees</p>

      </div>
    <div className="min-h-screen bg-black p-8 flex items-center justify-center">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-7xl w-full">
        {pricingData.map((plan, index) => (
          <PricingCard key={index} {...plan} />
        ))}
      </div>
    </div>
    </div>
  );
};

export default Pricing;
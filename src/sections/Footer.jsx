import React from "react";
import { Command, Facebook, Instagram, Linkedin } from "lucide-react";

const Footer = () => {
  const footerLinks = {
    trading: [
      { label: "Markets", href: "#markets" },
      { label: "Trading Fees", href: "#fees" },
    ],
    resources: [
      { label: "Trading Guide", href: "#guide" },
      { label: "Market Analysis", href: "#analysis" },
    ],
    legal: [
      { label: "Privacy Policy", href: "#privacy" },
      { label: "Terms of Service", href: "#terms" },
    ],
  };

  const socialLinks = [
    { Icon: Facebook, label: "Facebook", href: "#facebook" },
    { Icon: Instagram, label: "Instagram", href: "#instagram" },
    { Icon: Linkedin, label: "LinkedIn", href: "#linkedin" },
  ];

  return (
    <footer className="border-t border-gray-600/30">
      <div className="container mx-auto px-4 py-8 md:py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 hover:-translate-y-1 duration-200 cursor-pointer w-fit">
              <Command className="w-5 h-5 text-indigo-400" />
              <span className="font-bold text-lg text-white font-custom1">
                ForexTrade
              </span>
            </div>
            <p className="text-sm md:text-base font-[poppins] mt-4 text-gray-400 max-w-sm">
              Empowering traders with advanced forex trading solutions.
            </p>
            <div className="flex gap-4 mt-6">
              {socialLinks.map(({ Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="hover:text-indigo-300 transition-all duration-200 hover:-translate-y-1 cursor-pointer"
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Trading Links */}
          <div>
            <h3 className="text-base md:text-lg font-custom font-semibold mb-4">
              Trading
            </h3>
            <ul className="space-y-3">
              {footerLinks.trading.map((link) => (
                <li
                  key={link.label}
                  className="hover:translate-x-2 transition-all duration-100"
                >
                  <a
                    href={link.href}
                    className="text-sm md:text-base text-gray-400 font-[poppins] hover:text-indigo-300 transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources Links */}
          <div>
            <h3 className="text-base md:text-lg font-custom font-semibold mb-4">
              Resources
            </h3>
            <ul className="space-y-3">
              {footerLinks.resources.map((link) => (
                <li
                  key={link.label}
                  className="hover:translate-x-2 transition-all duration-100"
                >
                  <a
                    href={link.href}
                    className="text-sm md:text-base text-gray-400 font-[poppins] hover:text-indigo-300 transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h3 className="text-base md:text-lg font-custom font-semibold mb-4">
              Legal
            </h3>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li
                  key={link.label}
                  className="hover:translate-x-2 transition-all duration-100"
                >
                  <a
                    href={link.href}
                    className="text-sm md:text-base text-gray-400 font-[poppins] hover:text-indigo-300 transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 pt-8 border-t border-gray-600/30 text-center">
          <p className="text-sm text-gray-400 font-[poppins]">
            © {new Date().getFullYear()} ForexTrade. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

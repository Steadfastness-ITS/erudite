"use client";

import React from 'react';
import { motion } from 'framer-motion';

const Partners: React.FC = () => {
  const logos = [
    { src: '/lg 4.PNG', alt: 'Figma' },
    { src: '/lg 2.PNG', alt: 'Adobe xd' },
    { src: '/lg 5.PNG', alt: 'Adobe Photoshop' },
    { src: '/lg 1.PNG', alt: 'Pics Art' },
    { src: '/lg 3.PNG', alt: 'Adobe Lightroom' },
  ];

  return (
    <section id="partner" className="py-20 px-8 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <h3 className="text-center text-xs font-bold tracking-[0.4em] uppercase text-gray-400 mb-25">
          PARTNERS
        </h3>
        
        {/* Animated Grid Container */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, staggerChildren: 0.2 }}
          className="flex flex-wrap justify-center items-center gap-24 lg:gap-48"
        >
          {logos.map((logo, index) => (
            <motion.img 
              key={index}
              whileHover={{ scale: 1.1 }}
              src={logo.src} 
              alt={logo.alt} 
              className="h-14 lg:h-14 grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-all cursor-pointer"
            />
          ))}
        </motion.div>

        {/* Pagination Dots */}
        <div className="flex justify-center gap-2 mt-12">
          <span className="w-2.5 h-2.5 rounded-full bg-brand-blue"></span>
          {[1, 2, 3].map((i) => (
            <span key={i} className="w-2.5 h-2.5 rounded-full bg-blue-100"></span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Partners;
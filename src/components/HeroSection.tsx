"use client";

import React, { useState } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const HeroSection: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  // Smooth scroll logic
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsOpen(false);
    }
  };

  return (
    <header id="home" className="relative w-full">
      {/* --- FIXED NAVBAR --- */}
      <nav className="fixed top-0 left-0 w-full z-[100] bg-white h-20 flex items-center px-6 lg:px-12">
        <div className="container-fluid flex justify-between items-center max-w-7xl mx-auto">
          {/* Logo */}
          <div className="text-2xl font-bold text-brand-blue cursor-pointer select-none">
            Erudite
          </div>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-10">
            {['Home', 'Partner', 'Services', 'Courses'].map((item) => (
              <button 
                key={item} 
                onClick={() => scrollToSection(item.toLowerCase())}
                className="text-sm font-medium hover:text-brand-blue transition-colors outline-none border-none"
              >
                {item}
              </button>
            ))}
            <button className="bg-brand-blue text-white px-8 py-2.5 !rounded-[16px] font-semibold hover:bg-opacity-90 transition-all">
              Sign up
            </button>
          </div>

          {/* Mobile Menu Toggle (Fixed, No Outline) */}
          <button 
            className="lg:hidden p-2 text-brand-blue outline-none border-none focus:ring-0" 
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Drawer (Right-aligned) */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Background Overlay */}
            <div 
              className="fixed inset-0 bg-black/5 z-[80] lg:hidden" 
              onClick={() => setIsOpen(false)} 
            />
            
            <motion.div 
              initial={{ x: '100%', opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: '100%', opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-20 right-0 w-[70%] max-w-[300px] h-500px bg-white z-[90] shadow-2xl lg:hidden border-l border-gray-100"
            >
              <div className="flex flex-col p-8 gap-8 items-end text-right">
                {['Home', 'Partner', 'Services', 'Courses'].map((item) => (
                  <button 
                    key={item} 
                    onClick={() => scrollToSection(item.toLowerCase())}
                    className="text-lg font-medium text-brand-blue outline-none border-none hover:text-brand-orange transition-colors"
                  >
                    {item}
                  </button>
                ))}
                
                {/* Scaled down Sign up button */}
                <button className="bg-brand-blue text-white px-4 py-2 !rounded-[16px] font-semibold text-sm outline-none border-none">
                  Sign up
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* --- HERO SECTION --- */}
      <div className="pt-32 lg:pt-16 pb-16 px-6 lg:px-12 max-w-8xl mx-auto flex flex-col lg:flex-row items-center gap-12 lg:gap-24">
        {/* Text Content */}
        <motion.div 
          initial={{ x: -50, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="lg:w-[65%]"
        >
          <div className="flex flex-col gap-4 lg:gap-5"> {/* This controls the overall spacing */}
  
            <h1 className="text-5xl md:text-6xl lg:!text-[4rem] font-black leading-[1.1] text-gray-900">
              Learning UI/UX Designs the <span className="text-brand-orange"> easy</span> way
            </h1>

            <p className="text-brand-gray text- lg:text-xl max-w-3xl leading-relaxed">
              Helping beginners and businesses build strong foundations in UI/UX design by combining practical skills and real-world principles.
            </p>

            <button className="w-fit bg-brand-blue text-white px-8 py-3 !rounded-[16px] flex items-center gap-3 font-semibold hover:shadow-xl transition-all group">
              Get Started <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>
            
          </div>
        </motion.div>

        {/* Image Content */}
        <motion.div 
          initial={{ x: 50, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="lg:w-1/2 flex justify-center"
        >
          <img src="IMG_4399.PNG" alt="Hero" className="w-full max-w-lg object-contain lg:scale-100 transition-transform" />
        </motion.div>
      </div>
    </header>
  );
};

export default HeroSection;
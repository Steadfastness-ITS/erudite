"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const Services: React.FC = () => {
  const services = [
    {
      title: "UI/UX Design",
      desc: "Helping beginners and businesses build strong foundations in UI/UX design.",
      color: "border-pink-200",
      iconBg: "bg-pink-500",
      textColor: "text-pink-500"
    },
    {
      title: "Strategy & Planning",
      desc: "Detailed roadmap and strategy to ensure your product meets user needs.",
      color: "border-orange-200",
      iconBg: "bg-orange-500",
      textColor: "text-orange-500",
      isOffset: true // This creates the staggered look from the UI
    },
    {
      title: "User Research",
      desc: "Understanding your users through interviews and data-driven insights.",
      color: "border-purple-200",
      iconBg: "bg-purple-500",
      textColor: "text-purple-500"
    }
  ];

  return (
    <section id="services" className="py-24 px-6 bg-white">
      <div className="container max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-20 animate__animated animate__fadeInUp">
          <h4 className="text-xs font-bold tracking-[0.4em] uppercase text-gray-900 mb-4">Our Services</h4>
          <p className="text-gray-500 max-w-2xl mx-auto text-xl leading-relaxed">
            Helping beginners and businesses build strong foundations in UI/UX design by combining practical skills, user centered thinking, and real world design principles.
          </p>
        </div>

        {/* Services Grid */}
        <div className="row g-4 justify-content-center align-items-start">
          {services.map((service, index) => (
            <div key={index} className={`col-12 col-md-6 col-lg-4 ${service.isOffset ? 'lg:mt-12' : ''}`}>
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
                className={`p-8 border-2 ${service.color} rounded-2xl bg-white hover:shadow-xl transition-all duration-500 min-h-[300px] flex flex-col`}
              >
                <div className={`w-12 h-12 ${service.iconBg} rounded-full flex items-center justify-center mb-8 shadow-lg`}>
                   <div className="w-5 h-5 border-2 border-white rounded-sm" />
                </div>
                <p className="text-gray-500 text-xl leading-relaxed mb-10">
                  {service.desc}
                </p>
                <button className={`mt-auto flex items-center gap-2 text-xs font-bold uppercase tracking-widest ${service.textColor} hover:gap-4 transition-all`}>
                  Learn More <ArrowRight size={14} />
                </button>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
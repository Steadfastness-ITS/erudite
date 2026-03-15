"use client";

import React from 'react';
import { motion } from 'framer-motion';

const Testimonials: React.FC = () => {
  const reviews = [
    {
      name: "Adebisi Abigail",
      role: "Erudite's Student",
      text: "Before this class, UI/UX seemed difficult. But now I can confidently use Figma to make currative designs. Thank you for making it so simple.",
      img: "/amg 1.jpeg" 
    },
    {
      name: "Ojo Sunday",
      role: "Erudite's Student",
      text: "I created my first landing page design in this class. That confidence boost was everything. Thanks!",
      img: "/amg 2.jpeg",
      isMiddle: true
    },
    {
      name: "Akintolu Alice",
      role: "Erudite's Student",
      text: "I really enjoyed the class. The explanations were very clear and easy to understand. I can boldy call myself a UI/UX designer",
      img: "/amg 3.jpeg"
    }
  ];

  return (
    <section id="testimonials" className="py-24 px-6 bg-white">
      <div className="container max-w-7xl mx-auto">
        <div className="text-center mb-16 animate__animated animate__fadeIn">
          <h4 className="text-xs font-bold tracking-[0.4em] uppercase text-gray-900 mb-4">Testimonials</h4>
          <p className="text-gray-500 max-w-2xl mx-auto text-xl leading-relaxed">
            Dont just take our word for it, hear what people have to say about it: Honest feedback from people who have seen results.
          </p>
        </div>

        <div className="row g-4 align-items-center">
          {reviews.map((item, index) => (
            <div key={index} className="col-12 col-md-4">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
                className={`p-8 bg-white rounded-xl border border-gray-50 shadow-sm hover:shadow-xl transition-shadow duration-500 ${item.isMiddle ? 'lg:scale-105 z-10' : ''}`}
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-full bg-gray-200 overflow-hidden">
                    <img src={item.img} alt={item.name} className="w-[100px] h-auto object-contain" />
                  </div>
                  <div>
                    <h5 className="text-sm font-bold text-gray-900">{item.name}</h5>
                    <p className="text-[12px] text-gray-400 font-medium tracking-wider">{item.role}</p>
                  </div>
                </div>
                <p className="text-gray-500 text-lg leading-relaxed italic">
                  "{item.text}"
                </p>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
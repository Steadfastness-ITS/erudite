"use client";

import React from 'react';
import { motion } from 'framer-motion';

const Blogs: React.FC = () => {
  const blogs = [
    {
      image: "/mg 1.jpeg", // Replace with your actual image names
      date: "23 April, 2022",
      title: "How to design your first mobile app interface in Figma."
    },
    {
      image: "/mg 3.jpeg",
      date: "5 June, 2024",
      title: "Top 10 UI design principles every beginner should know."
    },
    {
      image: "/mg 2.jpeg",
      date: "2 September, 2022",
      title: "UI/UX design made simple: A beginner's complete guide."
    }
  ];

  return (
    <section id="courses" className="py-24 px-6 bg-[#FDFDFD]">
      <div className="container max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h4 className="text-xs font-bold tracking-[0.4em] uppercase text-gray-900 mb-4">Blogs</h4>
          <p className="text-gray-500 max-w-2xl mx-auto text-xl">
            Discover simple, Effective strategies for earning money quickly and easily without complicated processes or big investments.
          </p>
        </div>

        {/* Blogs Grid */}
        <div className="row g-5">
          {blogs.map((blog, index) => (
            <div key={index} className="col-12 col-md-6 col-lg-4">
              <motion.div 
                whileHover={{ y: -10 }}
                className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all border border-gray-50"
              >
                <div className="aspect-[4/3] bg-gray-100 overflow-hidden">
                   <img src={blog.image} alt={blog.title} className="w-[500px] h-auto object-contain" />
                </div>
                <div className="p-8">
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-3">
                    📅 {blog.date}
                  </span>
                  <h3 className="text-lg font-bold text-gray-900 leading-tight">
                    {blog.title}
                  </h3>
                </div>
              </motion.div>
            </div>
          ))}
        </div>

        {/* Explore Button */}
        <div className="text-center mt-16">
          <button className="bg-brand-blue text-white px-10 py-2 !rounded-[16px] font-medium text-sm hover:bg-opacity-100 transition-all shadow-lg shadow-blue-900/20">
            Explore →
          </button>
        </div>
      </div>
    </section>
  );
};

export default Blogs;
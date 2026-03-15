"use client";

import React from 'react';
import { Facebook, Twitter, Linkedin } from 'lucide-react';
import { motion } from 'framer-motion';


const Footer: React.FC = () => {
  return (
    <footer>
      {/* Newsletter Bar */}
      <div className="bg-[#F8F9FA] py-16 px-6">
        <div className="container max-w-7xl mx-auto flex flex-col lg:flex-row justify-between items-center gap-8">
          <h2 className="text-2xl font-bold text-gray-900">Receive exclusive update,</h2>
          
          <div className="w-full lg:w-auto flex flex-row sm:flex-row gap-0 border border-brand-blue rounded-2xl overflow-hidden bg-white">
            <input 
              type="email" 
              placeholder="Email" 
              /* Changed py-4 to py-2.5 (height) and sm:w-80 to sm:w-64 (width) */
              className="px-4 py-2.5 w-full sm:w-64 outline-none text-sm"
            />
            <button 
              /* Changed py-4 to py-2.5 (height) and px-8 to px-6 (width) */
              className="bg-brand-blue text-white px-6 py-2.5 text-sm font-medium hover:bg-opacity-90 transition-all whitespace-nowrap"
            >
              Sign up &rarr;
            </button>
          </div>
        </div>
      </div>

      {/* Main Footer Section */}
      <div className="bg-brand-blue text-white py-20 px-6">
        <div className="container max-w-7xl mx-auto">
          <div className="row g-5">
            {/* Brand */}
            <div className="col-10 col-md-3">
              <h2 className="text-2xl font-bold mb-6">Erudite</h2>
            </div>

            {/* Quick Links */}
            <div className="col-6 col-md-2">
              <h6 className="text-sm font-bold uppercase tracking-widest mb-6 opacity-100">Quick links</h6>
              <ul className="space-y-4 text-[14px] font-light opacity-80">
                <li className="hover:text-brand-grey transition-colors">Home</li>
                <li className="hover:text-brand-grey transition-colors">Curriculum</li>
                <li className="hover:text-brand-grey transition-colors">Previous</li>
                <li className="hover:text-brand-grey transition-colors">Techies</li>
                <li className="hover:text-brand-grey transition-colors">FAQ</li>
              </ul>
            </div>

            {/* Address */}
            <div className="col-6 col-md-3">
              <h6 className="text-xs font-bold uppercase tracking-widest mb-6 opacity-100">Office address</h6>
              <p className="text-[14px] font-light leading-relaxed opacity-80">
                92 wolverine Avenue, <br />
                Ikeja, Lagos state, Nigeria.
              </p>
            </div>

            {/* Contact */}
            <div className="col-6 col-md-2">
              <h6 className="text-xs font-bold uppercase tracking-widest mb-6 opacity-100">Contact us</h6>
              <p className="text-[14px] font-light opacity-80 mb-8">helpdesk@erudite.ng</p>
            </div>

              {/* Follow Us */}
            <div className="col-6 col-md-2">
              <h6 className="text-xs font-bold uppercase tracking-widest mb-6 opacity-100">Follow us</h6>
              <div className="flex gap-4">
                <a 
                  href="#" 
                  className="w-10 h-8 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/40 hover:border-white transition-all text-white outline-none"
                  aria-label="Facebook"
                >
                  <Facebook size={18} />
                </a>

                <a 
                  href="#" 
                  className="w-10 h-8 rounded-full border border-white/20 flex items-center justify-center hover:bg-violet-800 hover:border-white transition-all text-white outline-none"
                  aria-label="Twitter"
                >
                  <Twitter size={18} />
                </a>

                <a 
                  href="#" 
                  className="w-10 h-8 rounded-full border border-white/20 flex items-center justify-center hover:bg-green-400 hover:border-white transition-all text-white outline-none"
                  aria-label="LinkedIn"
                >
                  <Linkedin size={18} />
                </a>
              </div>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-8 border-t border-white/10 text-center text-[15px] font-small tracking-widest opacity-40">
            &copy; 2023 Erudite.ng
          </div>
        </div>
    </footer>
  );
};

export default Footer;
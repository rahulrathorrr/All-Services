import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import logo from "../assets/logo.png";

const Footer = () => {
  const currentYear = new Date().getFullYear(); 

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="bg-[#050B14] text-[#FAF7F2] pt-24 pb-8 px-6 md:px-12 border-t border-gray-900 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* --- TOP GRID SECTION --- */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 pb-20"
        >
          
          {/* Brand & Address */}
          <motion.div variants={itemVariants} className="lg:col-span-5 flex flex-col gap-8 pr-0 lg:pr-12">
            
            {/* 🔥 Logo + Company Name */}
            <Link 
              to="/" 
              onClick={scrollToTop} 
              className="flex items-center gap-4"
            >
              <img 
                src={logo} 
                alt="Company Logo" 
                className="h-16 md:h-20 w-auto object-contain"
              />
              <div className="flex flex-col leading-tight">
                <span className="font-serif text-2xl md:text-3xl font-bold uppercase text-white">
                  ALLSERVICESDOTCOM
                </span>
                <span className="text-sm md:text-base tracking-widest font-sans font-medium text-gray-400 uppercase">
                  Private Limited
                </span>
              </div>
            </Link>
            
            <p className="text-gray-400 text-base md:text-lg leading-relaxed">
              Technology that fits the way you actually run your business. Honest IT services built in Kerala, serving clients everywhere.
            </p>

            <div className="text-gray-500 text-sm leading-relaxed mt-auto">
              <strong className="text-gray-300 block mb-2 uppercase tracking-widest text-xs">
                Registered Office:
              </strong>
              TC 97/969 Galaxy, Kizhakkumkaraka Kulathoor,<br />
              Karimanal, Thiruvananthapuram,<br />
              Kerala – 695583
            </div>
          </motion.div>

          {/* Company Links */}
          <motion.div variants={itemVariants} className="lg:col-span-2 flex flex-col gap-6">
            <h4 className="text-sm font-bold uppercase tracking-widest text-gray-500">Company</h4>
            <ul className="flex flex-col gap-4">
              {['Our Story', 'Careers', 'Insights', 'FAQs'].map((item) => (
                <li key={item}>
                  <Link 
                    to={`/${item.toLowerCase().replace(/\s+/g, '-')}`}
                    onClick={scrollToTop}
                    className="group flex items-center gap-2 text-gray-300 hover:text-white transition-colors text-base"
                  >
                    {item}
                    <ArrowUpRight size={14} className="opacity-0 -translate-x-2 translate-y-2 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 transition-all duration-300" />
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Services Links */}
          <motion.div variants={itemVariants} className="lg:col-span-2 flex flex-col gap-6">
            <h4 className="text-sm font-bold uppercase tracking-widest text-gray-500">Services</h4>
            <ul className="flex flex-col gap-4">
              {['What We Do', 'How We Work', 'Tech Stack'].map((item) => (
                <li key={item}>
                  <Link 
                    to={`/${item.toLowerCase().replace(/\s+/g, '-')}`}
                    onClick={scrollToTop}
                    className="group flex items-center gap-2 text-gray-300 hover:text-white transition-colors text-base"
                  >
                    {item}
                    <ArrowUpRight size={14} className="opacity-0 -translate-x-2 translate-y-2 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 transition-all duration-300" />
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* CTA */}
          <motion.div variants={itemVariants} className="lg:col-span-3 flex flex-col gap-6">
            <h4 className="text-sm font-bold uppercase tracking-widest text-gray-500">Ready to build?</h4>
            <p className="text-gray-400 text-base">
              If you have a project in mind, we would like to hear about it.
            </p>
            <Link 
              to="/start-a-project" 
              onClick={scrollToTop}
              className="inline-block border-b border-[#EAE2D6] text-[#EAE2D6] hover:text-white hover:border-white pb-1 w-fit font-medium transition-colors mt-2"
            >
              Start a Project
            </Link>
          </motion.div>

        </motion.div>

        {/* Bottom Bar */}
        <div className="flex flex-col lg:flex-row justify-between items-center gap-6 text-xs md:text-sm text-gray-600 border-t border-gray-900 pt-8">
          <p>
            © {currentYear} ALLSERVICESDOTCOM Private Limited. All rights reserved.
          </p>
          <div className="flex flex-wrap justify-center lg:justify-end gap-x-6 gap-y-3">
            <Link to="/privacy-policy" onClick={scrollToTop} className="hover:text-gray-400">Privacy Policy</Link>
            <Link to="/terms-of-service" onClick={scrollToTop} className="hover:text-gray-400">Terms of Service</Link>
            <Link to="/cookie-policy" onClick={scrollToTop} className="hover:text-gray-400">Cookie Policy</Link>
            <Link to="/disclaimer" onClick={scrollToTop} className="hover:text-gray-400">Disclaimer</Link>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
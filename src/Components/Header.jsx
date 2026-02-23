import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import logo from "../assets/logo.png";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'home', path: '/' },
    { name: 'what we do', path: '/what-we-do' },
    { name: 'our story', path: '/our-story' },
    { name: 'how we work', path: '/how-we-work' },
    { name: 'insights', path: '/insights' },
    { name: 'start a project', path: '/start-a-project' },
    { name: 'faqs', path: '/faqs' },
    { name: 'careers', path: '/careers' },
    { name: 'tech stack', path: '/tech-stack' },
  ];

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <motion.header 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="bg-[#FAF7F2] text-[#0A192F] py-5 px-6 md:px-12 w-full border-b border-[#E8E1D9] sticky top-0 z-50"
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        
        {/* Logo + Company Name */}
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
            <span className="font-serif text-2xl md:text-3xl font-bold uppercase tracking-tight">
              ALLSERVICESDOTCOM
            </span>
            <span className="text-sm md:text-base tracking-widest font-sans font-medium text-gray-600 uppercase">
              Private Limited
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex flex-wrap justify-end gap-x-6 gap-y-2 max-w-3xl">
          {navLinks.map((link, index) => (
            <Link 
              key={index} 
              to={link.path}
              onClick={scrollToTop}
              className="text-sm font-medium uppercase tracking-wider text-gray-700 hover:text-[#0A192F] transition-colors relative group"
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-[#0A192F] transition-all duration-300 group-hover:w-full"></span>
            </Link>
          ))}
        </nav>

        {/* Mobile Toggle */}
        <button 
          className="lg:hidden text-[#0A192F]"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.nav 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden mt-6 overflow-hidden flex flex-col gap-4 border-t border-[#E8E1D9] pt-4"
          >
            {navLinks.map((link, index) => (
              <Link 
                key={index} 
                to={link.path}
                onClick={() => {
                  setIsOpen(false);
                  scrollToTop();
                }}
                className="text-base font-medium uppercase tracking-wider text-gray-700 hover:text-[#0A192F] transition-colors block"
              >
                {link.name}
              </Link>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Header;
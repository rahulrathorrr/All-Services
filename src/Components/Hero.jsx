import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.3 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  return (
    <section className="bg-[#FAF7F2] text-[#0A192F] min-h-[90vh] flex items-center py-16 px-6 md:px-12 relative overflow-hidden">
      
      {/* Decorative Elements based on the image theme */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-[#F2E8DB] rounded-bl-full opacity-50 -z-10"></div>
      <div className="absolute top-20 left-10 w-32 h-32 border border-[#E8E1D9] rounded-full opacity-50 -z-10"></div>
      <div className="absolute bottom-10 left-1/2 w-48 h-48 bg-[#F2E8DB] opacity-30 -z-10"></div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center w-full">
        
        {/* Text Content */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col gap-8 z-10"
        >
          <motion.h1 
            variants={itemVariants}
            className="font-serif text-4xl md:text-5xl lg:text-6xl leading-tight text-[#0D1B2A]"
          >
            Technology that fits the way you actually run your business.
          </motion.h1>
          
          <motion.div variants={itemVariants} className="flex flex-col gap-6 text-gray-600 text-base md:text-lg leading-relaxed">
            <p>
              Most businesses do not need the most sophisticated tech stack in the room. They need software that works, a website that does not embarrass them, and an IT partner they can call when something breaks. That is what ALLSERVICESDOTCOM PRIVATE LIMITED was built to provide.
            </p>
            <p>
              We are a registered IT services startup operating out of Thiruvananthapuram, Kerala. We are at the beginning of our journey - which means every client we take on gets genuine attention, direct access to the people doing the work, and a team that treats the project as if the company's reputation depends on it. Because right now, it does.
            </p>
          </motion.div>

          {/* Action Links */}
          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-6 mt-4">
            <Link 
              to="/what-we-do" 
              className="group flex items-center gap-3 font-semibold text-[#0D1B2A] hover:text-gray-600 transition-colors uppercase tracking-widest text-sm"
            >
              <ArrowRight size={18} className="transform group-hover:translate-x-1 transition-transform" />
              See What We Do
            </Link>
            
            <Link 
              to="/start-a-project" 
              className="group flex items-center gap-3 font-semibold text-[#0D1B2A] hover:text-gray-600 transition-colors uppercase tracking-widest text-sm"
            >
              <ArrowRight size={18} className="transform group-hover:translate-x-1 transition-transform" />
              Start a Project
            </Link>
          </motion.div>
        </motion.div>

        {/* Image Content */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
          className="relative z-10 w-full h-[400px] lg:h-[600px]"
        >
          {/* Decorative Offset Box */}
          <div className="absolute top-6 -left-6 w-full h-full bg-[#EAE2D6] -z-10"></div>
          
          <img 
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
            alt="Team collaborating" 
            className="w-full h-full object-cover shadow-lg filter contrast-125 sepia-[0.1]"
          />
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;
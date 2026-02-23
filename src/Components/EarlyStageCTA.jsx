import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const EarlyStageCTA = () => {
  return (
    <section className="bg-[#050B14] text-[#FAF7F2] py-32 px-6 md:px-12 text-center">
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-3xl mx-auto flex flex-col items-center gap-8"
      >
        {/* Yahan se Early Stage wala text hata diya hai */}
        
        <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl leading-tight text-white">
          We are currently taking on our first clients.
        </h2>
        
        <div className="space-y-6 text-gray-300 text-lg md:text-xl leading-relaxed mt-2">
          <p>
            Early clients get something that grows harder to offer as a company scales - direct involvement from the founding team, honest conversations about what is and is not possible, and rates that reflect where we are in building our track record rather than where we plan to be in five years.
          </p>
          <p>
            If you have a project in mind, we would like to hear about it. There is no automated response on the other end of our contact form.
          </p>
        </div>

        <motion.div 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="mt-8"
        >
          <Link 
            to="/start-a-project" 
            className="group flex items-center justify-center gap-3 bg-[#FAF7F2] text-[#0A192F] px-8 py-4 font-bold uppercase tracking-widest text-sm transition-all hover:bg-white"
          >
            Start a Project
            <ArrowRight size={18} className="transform group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>

      </motion.div>
    </section>
  );
};

export default EarlyStageCTA;
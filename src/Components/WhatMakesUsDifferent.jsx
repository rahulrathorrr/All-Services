import React from 'react';
import { motion } from 'framer-motion';

const WhatMakesUsDifferent = () => {
  return (
    <section className="bg-[#FAF7F2] text-[#0A192F] py-24 px-6 md:px-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        {/* Image */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative w-full h-[500px]"
        >
          <div className="absolute -bottom-6 -right-6 w-full h-full bg-[#EAE2D6] -z-10"></div>
          <img 
            src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
            alt="Colleagues discussing a specific problem" 
            className="w-full h-full object-cover shadow-md grayscale-[30%]"
          />
        </motion.div>

        {/* Text */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="flex flex-col gap-6"
        >
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl leading-tight">
            We are not selling you a package. We are solving a specific problem.
          </h2>
          
          <div className="space-y-6 text-gray-700 text-base md:text-lg leading-relaxed mt-4">
            <p>
              There is a version of the IT services industry that operates on volume - take on as many clients as possible, deliver something that technically meets the brief, move on. We built this company specifically as a reaction to that model.
            </p>
            <p>
              We are selective about the projects we take on, because being selective is the only way to be genuinely useful. We ask a lot of questions before we propose anything. We push back when a requirement does not make sense. We tell you when a simpler solution would serve you better than the one you asked for.
            </p>
            <p>
              That approach means we will not be the fastest company to send you a quote. It also means that what we build is actually suited to your situation - not just technically delivered.
            </p>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default WhatMakesUsDifferent;
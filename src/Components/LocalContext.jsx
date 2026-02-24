import React from 'react';
import { motion } from 'framer-motion';

const LocalContext = () => {
  return (
    <section className="bg-white text-[#0A192F] py-24 px-6 md:px-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col-reverse lg:flex-row gap-16 items-center">
        
        {/* Text Section */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="lg:w-1/2 flex flex-col gap-6 z-10"
        >
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl leading-tight">
            Thiruvananthapuram-based. That is not incidental.
          </h2>
          
          <div className="space-y-6 text-gray-700 text-base md:text-lg leading-relaxed mt-4">
            <p>
              Kerala has a genuine and growing technology ecosystem, and Thiruvananthapuram sits at the centre of it. We chose to build this company here - not because it was the obvious move, but because there is a gap in the local market for small, focused, honest IT service providers.
            </p>
            <p>
              A large share of the businesses and entrepreneurs we speak to have had the same experience: they hired someone to build something, got a product that looked fine at handover, and then discovered it was difficult to maintain, impossible to update without the original developer, or simply not built the way they were told it would be.
            </p>
            <p>
              We are building a reputation in this city and in this industry. Every project we take on either builds that reputation or damages it. That accountability shapes how we work.
            </p>
          </div>

          <div className="mt-8 p-6 bg-[#FAF7F2] border-l-4 border-[#0A192F]">
            <p className="text-sm md:text-base text-gray-800 font-medium">
              <span className="font-bold">Our registered office:</span> TC 97/969 Galaxy, Kizhakkumkaraka Kulathoor, Karimanal, Thiruvananthapuram, Kerala – 695583
            </p>
          </div>
        </motion.div>

        {/* Image Section */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="lg:w-1/2 relative h-[400px] lg:h-[600px] w-full"
        >
          <img 
            // Nayi image jo tech + local trust ko represent karti hai
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" 
            alt="Modern collaborative workspace in Thiruvananthapuram" 
            className="w-full h-full object-cover shadow-2xl rounded-sm"
          />
          {/* Ek subtle overlay effect image ke upar depth ke liye */}
          <div className="absolute inset-0 bg-[#0A192F]/5 pointer-events-none"></div>
        </motion.div>

      </div>
    </section>
  );
};

export default LocalContext;
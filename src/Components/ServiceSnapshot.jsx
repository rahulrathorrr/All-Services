import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const ServiceSnapshot = () => {
  const services = [
    "Web development - built around how your business works, not around a template",
    "Mobile application development - Android, iOS, and cross-platform",
    "IT consulting - for businesses that want to think before they spend",
    "Cloud and infrastructure setup - done properly from the start",
    "UI/UX design - interfaces that people actually want to use",
    "Domain, hosting, and ongoing site management",
    "Software testing and quality assurance"
  ];

  return (
    <section className="bg-[#0A192F] text-[#FAF7F2] py-24 px-6 md:px-12">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16">
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="lg:w-1/3 flex flex-col gap-8"
        >
          {/* Yahan se Service Snapshot wala text hata diya hai */}
          <h2 className="font-serif text-3xl md:text-4xl leading-tight">
            A few areas we work in
          </h2>
          <p className="text-gray-300 text-lg leading-relaxed">
            We cover a specific range of IT services - chosen because they represent the areas where we can add real value at this stage of building the company:
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="lg:w-2/3 flex flex-col gap-10"
        >
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
            {services.map((service, index) => (
              <li key={index} className="flex items-start gap-4">
                <span className="w-1.5 h-1.5 rounded-full bg-[#EAE2D6] mt-2.5 flex-shrink-0"></span>
                <span className="text-gray-300 text-base md:text-lg">{service}</span>
              </li>
            ))}
          </ul>

          <div className="pt-8 border-t border-gray-700">
            <Link 
              to="/what-we-do" 
              className="group flex items-center gap-3 font-semibold text-[#FAF7F2] hover:text-[#EAE2D6] transition-colors uppercase tracking-widest text-sm w-fit"
            >
              <ArrowRight size={18} className="transform group-hover:translate-x-1 transition-transform" />
              Explore all services on the What We Do page
            </Link>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default ServiceSnapshot;
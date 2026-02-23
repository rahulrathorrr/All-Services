import React from 'react';
import { motion } from 'framer-motion';

const CookiePolicy = () => {
  const contentVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <main className="font-sans antialiased text-[#0A192F] bg-[#FAF7F2] min-h-screen pb-24">
      
      <section className="pt-24 pb-12 px-6 md:px-12">
        <motion.div 
          initial="hidden"
          animate="visible"
          variants={contentVariants}
          className="max-w-4xl mx-auto flex flex-col gap-6"
        >
          <div className="text-sm uppercase tracking-widest text-gray-500 font-semibold mb-2">Legal</div>
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl leading-tight text-[#0D1B2A]">
            Cookie Policy
          </h1>
          <p className="text-gray-500 text-sm md:text-base tracking-wider uppercase mt-2 border-b border-[#E8E1D9] pb-6">
            Effective Date: [Insert Date] &nbsp;|&nbsp; Last Updated: [Insert Date]
          </p>
        </motion.div>
      </section>

      <section className="px-6 md:px-12">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={contentVariants}
          className="max-w-4xl mx-auto bg-white p-8 md:p-12 lg:p-16 shadow-sm border border-[#E8E1D9] space-y-10"
        >
          <p className="text-gray-700 text-base md:text-lg leading-relaxed">
            This Cookie Policy explains how ALLSERVICESDOTCOM PRIVATE LIMITED uses cookies and similar tracking technologies on allservicesdotcompvtltd.in. By continuing to use this website, you consent to the use of cookies as described below.
          </p>

          <div className="space-y-4">
            <h2 className="font-serif text-2xl md:text-3xl text-[#0D1B2A]">What are cookies?</h2>
            <p className="text-gray-700 leading-relaxed">Cookies are small text files stored on your device when you visit a website. They allow a site to remember information about your visit - your preferences, how you navigated, and similar data. They are not programs and cannot carry viruses or access your files.</p>
          </div>

          <div className="space-y-4">
            <h2 className="font-serif text-2xl md:text-3xl text-[#0D1B2A]">Cookies we use</h2>
            
            <h3 className="font-bold text-gray-800 mt-4">Strictly necessary cookies</h3>
            <p className="text-gray-700 leading-relaxed">Essential for the website to function. These cannot be disabled. They do not store any personally identifiable information and are not used for marketing.</p>
            
            <h3 className="font-bold text-gray-800 mt-4">Analytics cookies</h3>
            <p className="text-gray-700 leading-relaxed">Help us understand how visitors use the site - which pages are visited, how long people stay, where they arrive from. Data is aggregated and anonymous. Used to improve the site over time.</p>
            
            <h3 className="font-bold text-gray-800 mt-4">Functionality cookies</h3>
            <p className="text-gray-700 leading-relaxed">Remember your preferences to provide a more consistent experience on return visits.</p>

            <h3 className="font-bold text-gray-800 mt-4">Marketing or targeting cookies</h3>
            <p className="text-gray-700 leading-relaxed">We do not currently use these. This policy will be updated if that changes.</p>
          </div>

          <div className="space-y-4">
            <h2 className="font-serif text-2xl md:text-3xl text-[#0D1B2A]">Third-party cookies</h2>
            <p className="text-gray-700 leading-relaxed">Some features may be served by third parties (analytics providers, embedded maps) which may set their own cookies. We do not control these. Please refer to the relevant third-party policies.</p>
          </div>

          <div className="space-y-4">
            <h2 className="font-serif text-2xl md:text-3xl text-[#0D1B2A]">Managing cookies</h2>
            <p className="text-gray-700 leading-relaxed">You can control cookies through your browser settings. Most browsers allow you to view, block, or delete cookies. Blocking certain cookies may affect site functionality. You can also use tools provided by analytics services to opt out of data collection from those services specifically.</p>
          </div>

          <div className="space-y-4">
            <h2 className="font-serif text-2xl md:text-3xl text-[#0D1B2A]">Changes to this policy</h2>
            <p className="text-gray-700 leading-relaxed">We may update this Cookie Policy as our use of cookies changes or as legislation requires. The current version is always available on this page.</p>
          </div>

          <div className="space-y-4 border-t border-[#E8E1D9] pt-8">
            <h2 className="font-serif text-2xl md:text-3xl text-[#0D1B2A]">Contact</h2>
            <ul className="space-y-2 text-gray-700 leading-relaxed">
              <li>• ALLSERVICESDOTCOM PRIVATE LIMITED</li>
              <li>• TC 97/969 Galaxy, Kizhakkumkaraka Kulathoor, Karimanal, Thiruvananthapuram, Kerala, India – 695583</li>
              <li>• Website: allservicesdotcompvtltd.in</li>
            </ul>
          </div>

        </motion.div>
      </section>
    </main>
  );
};

export default CookiePolicy;
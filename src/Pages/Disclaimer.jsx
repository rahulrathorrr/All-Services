import React from 'react';
import { motion } from 'framer-motion';

const Disclaimer = () => {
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
            Disclaimer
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
            The content on allservicesdotcompvtltd.in is provided for general informational purposes only. ALLSERVICESDOTCOM PRIVATE LIMITED makes reasonable efforts to keep the information accurate and current, but makes no representations or warranties - express or implied - regarding the completeness, accuracy, reliability, or suitability of any information on this website for any specific purpose.
          </p>

          <div className="space-y-4">
            <h2 className="font-serif text-2xl md:text-3xl text-[#0D1B2A]">No professional advice</h2>
            <p className="text-gray-700 leading-relaxed">Nothing published on this website constitutes legal, financial, technical, or any other form of professional advice. Decisions should not be made based solely on information found here without seeking independent qualified guidance appropriate to your situation.</p>
          </div>

          <div className="space-y-4">
            <h2 className="font-serif text-2xl md:text-3xl text-[#0D1B2A]">Service descriptions</h2>
            <p className="text-gray-700 leading-relaxed">Descriptions of services on this website are for general orientation. Specific capabilities, timelines, costs, and deliverables for any engagement are determined through direct consultation and documented in a written agreement. Website content does not constitute a guarantee of specific outcomes.</p>
          </div>

          <div className="space-y-4">
            <h2 className="font-serif text-2xl md:text-3xl text-[#0D1B2A]">External links</h2>
            <p className="text-gray-700 leading-relaxed">Where this website links to external sites, those links are provided for reference only. We have no control over the content or availability of external sites and are not responsible for anything found on them. A link does not imply endorsement.</p>
          </div>

          <div className="space-y-4">
            <h2 className="font-serif text-2xl md:text-3xl text-[#0D1B2A]">Website availability</h2>
            <p className="text-gray-700 leading-relaxed">We do not guarantee that this website will be available at all times, error-free, or uninterrupted. We reserve the right to modify, suspend, or discontinue any aspect of the website without notice.</p>
          </div>

          <div className="space-y-4">
            <h2 className="font-serif text-2xl md:text-3xl text-[#0D1B2A]">Early-stage company disclosure</h2>
            <p className="text-gray-700 leading-relaxed">ALLSERVICESDOTCOM PRIVATE LIMITED is a newly registered startup in its early operational phase. We are building our client base and delivery track record from the ground up. We are transparent about this context and encourage prospective clients to engage in direct, detailed conversation with our team about their specific requirements before entering into any commercial arrangement.</p>
          </div>

          <div className="space-y-4">
            <h2 className="font-serif text-2xl md:text-3xl text-[#0D1B2A]">Limitation of liability</h2>
            <p className="text-gray-700 leading-relaxed">To the extent permitted by applicable law, ALLSERVICESDOTCOM PRIVATE LIMITED excludes liability for any direct, indirect, or consequential loss or damage arising from your use of this website or reliance on information contained within it.</p>
          </div>

          <div className="space-y-4">
            <h2 className="font-serif text-2xl md:text-3xl text-[#0D1B2A]">Changes to this disclaimer</h2>
            <p className="text-gray-700 leading-relaxed">We may update this Disclaimer at any time. Continued use of the website following an update constitutes acceptance of the revised version.</p>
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

export default Disclaimer;
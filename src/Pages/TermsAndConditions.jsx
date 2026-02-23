import React from 'react';
import { motion } from 'framer-motion';

const TermsAndConditions = () => {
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
            Terms and Conditions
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
            These Terms and Conditions ("Terms") govern your use of the website allservicesdotcompvtltd.in and any services provided by ALLSERVICESDOTCOM PRIVATE LIMITED ("Company", "we", "us", "our"). By accessing this website or engaging our services, you agree to be bound by these Terms. If you do not agree, please discontinue use.
          </p>

          <div className="space-y-4">
            <h2 className="font-serif text-2xl md:text-3xl text-[#0D1B2A]">1. Use of This Website</h2>
            <p className="text-gray-700 leading-relaxed">You may use this website only for lawful purposes. You must not: use the site in a manner that violates applicable law or infringes on the rights of others; transmit harmful, offensive, or unsolicited material; attempt to gain unauthorised access to our systems; or introduce malicious code of any kind.</p>
          </div>

          <div className="space-y-4">
            <h2 className="font-serif text-2xl md:text-3xl text-[#0D1B2A]">2. Services</h2>
            <p className="text-gray-700 leading-relaxed">ALLSERVICESDOTCOM PRIVATE LIMITED provides IT services including web development, mobile application development, IT consulting, cloud infrastructure, UI/UX design, domain and hosting management, and software testing. Each engagement is governed by a separate written agreement or statement of work defining scope, deliverables, timeline, and fees. Nothing on this website constitutes a binding offer or guarantee.</p>
          </div>

          <div className="space-y-4">
            <h2 className="font-serif text-2xl md:text-3xl text-[#0D1B2A]">3. Intellectual Property</h2>
            <p className="text-gray-700 leading-relaxed">All website content - text, graphics, layout, code, and design - is owned by ALLSERVICESDOTCOM PRIVATE LIMITED or its licensors and protected under applicable law. You may not reproduce, distribute, or publicly display any content without our prior written consent. Intellectual property rights in project deliverables transfer to the client upon receipt of full payment, unless otherwise specified in the service agreement.</p>
          </div>

          <div className="space-y-4">
            <h2 className="font-serif text-2xl md:text-3xl text-[#0D1B2A]">4. Client Obligations</h2>
            <p className="text-gray-700 leading-relaxed">Clients engaging our services agree to provide accurate and timely project information, make agreed payments on schedule, participate in project reviews within agreed timeframes, and use deliverables only for lawful purposes.</p>
          </div>

          <div className="space-y-4">
            <h2 className="font-serif text-2xl md:text-3xl text-[#0D1B2A]">5. Payment</h2>
            <p className="text-gray-700 leading-relaxed">Payment terms are specified in individual service agreements or invoices. We typically require an upfront deposit before work commences. Late payments may result in work being paused and may attract additional charges as specified in the relevant agreement.</p>
          </div>

          <div className="space-y-4">
            <h2 className="font-serif text-2xl md:text-3xl text-[#0D1B2A]">6. Confidentiality</h2>
            <p className="text-gray-700 leading-relaxed">Both parties agree to maintain the confidentiality of sensitive information disclosed during an engagement. This obligation survives the conclusion of the project or business relationship.</p>
          </div>

          <div className="space-y-4">
            <h2 className="font-serif text-2xl md:text-3xl text-[#0D1B2A]">7. Limitation of Liability</h2>
            <p className="text-gray-700 leading-relaxed">To the fullest extent permitted by applicable law, ALLSERVICESDOTCOM PRIVATE LIMITED is not liable for any indirect, incidental, consequential, or punitive damages arising from your use of our website or services. Our total liability for any claim shall not exceed the amount paid for the specific service giving rise to the claim.</p>
          </div>

          <div className="space-y-4">
            <h2 className="font-serif text-2xl md:text-3xl text-[#0D1B2A]">8. Third-Party Tools</h2>
            <p className="text-gray-700 leading-relaxed">Projects may involve third-party software or platforms. We are not responsible for the performance or security of third-party services. Use of such services by clients is subject to those third parties' own terms.</p>
          </div>

          <div className="space-y-4">
            <h2 className="font-serif text-2xl md:text-3xl text-[#0D1B2A]">9. Termination</h2>
            <p className="text-gray-700 leading-relaxed">We reserve the right to suspend or terminate access to our website or services where these Terms have been violated. Termination of specific project engagements is governed by the relevant service agreement.</p>
          </div>

          <div className="space-y-4">
            <h2 className="font-serif text-2xl md:text-3xl text-[#0D1B2A]">10. Governing Law</h2>
            <p className="text-gray-700 leading-relaxed">These Terms are governed by the laws of India. Any disputes arising from these Terms or your use of our website shall fall under the exclusive jurisdiction of the courts in Thiruvananthapuram, Kerala.</p>
          </div>

          <div className="space-y-4">
            <h2 className="font-serif text-2xl md:text-3xl text-[#0D1B2A]">11. Updates</h2>
            <p className="text-gray-700 leading-relaxed">We may revise these Terms at any time. Updates will be posted on this page with a revised effective date. Continued use following changes constitutes acceptance.</p>
          </div>

          <div className="space-y-4 border-t border-[#E8E1D9] pt-8">
            <h2 className="font-serif text-2xl md:text-3xl text-[#0D1B2A]">12. Contact</h2>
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

export default TermsAndConditions;
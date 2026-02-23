import React from 'react';
import { motion } from 'framer-motion';

const PrivacyPolicy = () => {
  const contentVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <main className="font-sans antialiased text-[#0A192F] bg-[#FAF7F2] min-h-screen pb-24">
      
      {/* Hero Section */}
      <section className="pt-24 pb-12 px-6 md:px-12">
        <motion.div 
          initial="hidden"
          animate="visible"
          variants={contentVariants}
          className="max-w-4xl mx-auto flex flex-col gap-6"
        >
          <div className="text-sm uppercase tracking-widest text-gray-500 font-semibold mb-2">Legal</div>
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl leading-tight text-[#0D1B2A]">
            Privacy Policy
          </h1>
          <p className="text-gray-500 text-sm md:text-base tracking-wider uppercase mt-2 border-b border-[#E8E1D9] pb-6">
            Effective Date: [Insert Date] &nbsp;|&nbsp; Last Updated: [Insert Date]
          </p>
        </motion.div>
      </section>

      {/* Content Section */}
      <section className="px-6 md:px-12">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={contentVariants}
          className="max-w-4xl mx-auto bg-white p-8 md:p-12 lg:p-16 shadow-sm border border-[#E8E1D9] space-y-10"
        >
          <p className="text-gray-700 text-base md:text-lg leading-relaxed">
            ALLSERVICESDOTCOM PRIVATE LIMITED ("Company", "we", "us", "our") operates the website allservicesdotcompvtltd.in. This Privacy Policy explains what personal information we collect, why we collect it, how we use and protect it, and what rights you have in relation to it. By using our website or submitting an enquiry, you agree to the practices described in this policy.
          </p>

          <div className="space-y-4">
            <h2 className="font-serif text-2xl md:text-3xl text-[#0D1B2A]">1. Information We Collect</h2>
            
            <h3 className="font-bold text-gray-800 mt-4">Information you provide directly</h3>
            <p className="text-gray-700 leading-relaxed">When you submit a project enquiry or contact form, you may provide your name, email address, phone number, company name, and project details. We collect only what you choose to share.</p>
            
            <h3 className="font-bold text-gray-800 mt-4">Information collected automatically</h3>
            <p className="text-gray-700 leading-relaxed">When you visit our website, we may automatically collect your IP address, browser type and version, operating system, pages visited, time on site, and the referring URL. This data is collected through server logs and, where applicable, analytics tools.</p>
            
            <h3 className="font-bold text-gray-800 mt-4">Cookies</h3>
            <p className="text-gray-700 leading-relaxed">We use cookies to support website functionality and understand how visitors use the site. Please see our Cookie Policy for full details.</p>
          </div>

          <div className="space-y-4">
            <h2 className="font-serif text-2xl md:text-3xl text-[#0D1B2A]">2. How We Use Your Information</h2>
            <ul className="list-disc list-inside space-y-2 text-gray-700 leading-relaxed ml-2">
              <li>To respond to your enquiries and provide information about our services</li>
              <li>To communicate with you regarding a current or potential project engagement</li>
              <li>To improve the content and performance of our website</li>
              <li>To send relevant communications where you have explicitly consented</li>
              <li>To meet applicable legal obligations</li>
            </ul>
            <p className="text-gray-700 leading-relaxed">We do not use your personal data for automated decision-making or profiling.</p>
          </div>

          <div className="space-y-4">
            <h2 className="font-serif text-2xl md:text-3xl text-[#0D1B2A]">3. Legal Basis for Processing</h2>
            <p className="text-gray-700 leading-relaxed">We process personal data in accordance with the Information Technology Act, 2000 and the Information Technology (Reasonable Security Practices and Procedures and Sensitive Personal Data or Information) Rules, 2011. We also align our practices with internationally recognised standards, including the GDPR, where applicable. Our lawful bases include your consent, our legitimate interest in responding to business enquiries, and legal compliance.</p>
          </div>

          <div className="space-y-4">
            <h2 className="font-serif text-2xl md:text-3xl text-[#0D1B2A]">4. Data Sharing</h2>
            <p className="text-gray-700 leading-relaxed">We do not sell, trade, or share your personal data with third parties for their own marketing purposes. We may share data in the following limited circumstances:</p>
            <ul className="list-disc list-inside space-y-2 text-gray-700 leading-relaxed ml-2">
              <li>With service providers who assist in operating our website or delivering services, under confidentiality obligations</li>
              <li>Where required by applicable law or court order</li>
              <li>To protect the rights, property, or safety of the Company, our clients, or others</li>
              <li>In connection with a business restructuring, where the recipient agrees to honour this policy</li>
            </ul>
          </div>

          <div className="space-y-4">
            <h2 className="font-serif text-2xl md:text-3xl text-[#0D1B2A]">5. Data Retention</h2>
            <p className="text-gray-700 leading-relaxed">We retain personal data only for as long as necessary to fulfil the purpose for which it was collected, or as required by law. Enquiry data is typically retained for up to 24 months unless an ongoing engagement justifies longer retention.</p>
          </div>

          <div className="space-y-4">
            <h2 className="font-serif text-2xl md:text-3xl text-[#0D1B2A]">6. Security</h2>
            <p className="text-gray-700 leading-relaxed">We implement appropriate technical and organisational measures to protect your data - including HTTPS encryption, restricted access controls, and secure server infrastructure. No internet transmission is entirely risk-free, but we take reasonable precautions and will notify you promptly if a data breach occurs that affects your personal information.</p>
          </div>

          <div className="space-y-4">
            <h2 className="font-serif text-2xl md:text-3xl text-[#0D1B2A]">7. Your Rights</h2>
            <ul className="list-disc list-inside space-y-2 text-gray-700 leading-relaxed ml-2">
              <li>Access the personal data we hold about you</li>
              <li>Request correction of inaccurate or incomplete data</li>
              <li>Request deletion of your personal data, subject to legal retention requirements</li>
              <li>Withdraw consent at any time where processing is based on consent</li>
              <li>Object to processing for direct marketing purposes</li>
            </ul>
            <p className="text-gray-700 leading-relaxed">To exercise any of these rights, contact us through our Start a Project page or write to our registered address.</p>
          </div>

          <div className="space-y-4">
            <h2 className="font-serif text-2xl md:text-3xl text-[#0D1B2A]">8. Third-Party Links</h2>
            <p className="text-gray-700 leading-relaxed">Our website may link to external sites. We are not responsible for the content or privacy practices of those sites. We recommend reviewing their privacy policies separately.</p>
          </div>

          <div className="space-y-4">
            <h2 className="font-serif text-2xl md:text-3xl text-[#0D1B2A]">9. Children</h2>
            <p className="text-gray-700 leading-relaxed">Our website and services are not directed at individuals under 18. We do not knowingly collect data from minors. If you believe we have done so, contact us immediately.</p>
          </div>

          <div className="space-y-4">
            <h2 className="font-serif text-2xl md:text-3xl text-[#0D1B2A]">10. Changes to This Policy</h2>
            <p className="text-gray-700 leading-relaxed">We may update this policy from time to time. Changes will be posted on this page with an updated effective date. Please review periodically.</p>
          </div>

          <div className="space-y-4 border-t border-[#E8E1D9] pt-8">
            <h2 className="font-serif text-2xl md:text-3xl text-[#0D1B2A]">11. Contact</h2>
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

export default PrivacyPolicy;
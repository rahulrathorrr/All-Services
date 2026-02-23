import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, MapPin, Globe, Clock, Building2 } from 'lucide-react';

const StartAProject = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Yahan aap API call ya email service (jaise EmailJS) add kar sakte hain
    setIsSubmitted(true);
  };

  return (
    <main className="font-sans antialiased text-[#0A192F] bg-[#FAF7F2] min-h-screen">
      
      {/* --- HERO SECTION --- */}
      <section className="pt-24 pb-12 px-6 md:px-12 relative overflow-hidden">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-4xl mx-auto flex flex-col gap-6 text-center"
        >
          <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl leading-tight text-[#0D1B2A]">
            Start a Project
          </h1>
          <p className="text-gray-600 text-lg md:text-xl leading-relaxed mt-4 max-w-3xl mx-auto">
            There is no automated response on the other end of this form. When you submit it, the message goes to our founding team. We read it, think about your situation, and write back personally - usually within one business day.
          </p>
          <p className="text-gray-600 text-lg md:text-xl leading-relaxed max-w-3xl mx-auto">
            You do not need a fully formed brief. A rough description of the problem and what you are trying to achieve is enough to start a useful conversation.
          </p>
        </motion.div>
      </section>

      {/* --- MAIN CONTENT (FORM & INFO SPLIT) --- */}
      <section className="py-16 px-6 md:px-12">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 lg:gap-24">
          
          {/* LEFT: FORM AREA */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-full lg:w-3/5 bg-white p-8 md:p-12 shadow-sm border border-[#E8E1D9]"
          >
            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                <motion.form 
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, y: -20 }}
                  onSubmit={handleSubmit}
                  className="flex flex-col gap-8"
                >
                  <h2 className="font-serif text-2xl md:text-3xl text-[#0D1B2A] border-b border-[#E8E1D9] pb-4">
                    Tell us about your project
                  </h2>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Field 1: Name */}
                    <div className="flex flex-col gap-2">
                      <label htmlFor="name" className="text-sm font-bold uppercase tracking-widest text-gray-600">Your name *</label>
                      <input type="text" id="name" required className="border-b border-gray-300 bg-transparent py-2 focus:outline-none focus:border-[#0A192F] transition-colors" />
                    </div>

                    {/* Field 2: Email */}
                    <div className="flex flex-col gap-2">
                      <label htmlFor="email" className="text-sm font-bold uppercase tracking-widest text-gray-600">Email address *</label>
                      <input type="email" id="email" required className="border-b border-gray-300 bg-transparent py-2 focus:outline-none focus:border-[#0A192F] transition-colors" />
                    </div>

                    {/* Field 3: Phone */}
                    <div className="flex flex-col gap-2">
                      <label htmlFor="phone" className="text-sm font-bold uppercase tracking-widest text-gray-600">Phone number</label>
                      <input type="tel" id="phone" className="border-b border-gray-300 bg-transparent py-2 focus:outline-none focus:border-[#0A192F] transition-colors" />
                    </div>

                    {/* Field 4: Company */}
                    <div className="flex flex-col gap-2">
                      <label htmlFor="company" className="text-sm font-bold uppercase tracking-widest text-gray-600">Company or business name</label>
                      <input type="text" id="company" className="border-b border-gray-300 bg-transparent py-2 focus:outline-none focus:border-[#0A192F] transition-colors" />
                    </div>
                  </div>

                  {/* Field 5: Location */}
                  <div className="flex flex-col gap-2">
                    <label htmlFor="location" className="text-sm font-bold uppercase tracking-widest text-gray-600">Where are you based?</label>
                    <input type="text" id="location" className="border-b border-gray-300 bg-transparent py-2 focus:outline-none focus:border-[#0A192F] transition-colors" />
                  </div>

                  {/* Field 6: Project Type */}
                  <div className="flex flex-col gap-2">
                    <label htmlFor="projectType" className="text-sm font-bold uppercase tracking-widest text-gray-600">What kind of project is this? *</label>
                    <select id="projectType" required className="border-b border-gray-300 bg-transparent py-2 focus:outline-none focus:border-[#0A192F] transition-colors appearance-none cursor-pointer">
                      <option value="" disabled selected>Select an option</option>
                      <option value="web">Web development</option>
                      <option value="mobile">Mobile app</option>
                      <option value="consulting">IT consulting</option>
                      <option value="cloud">Cloud setup or infrastructure</option>
                      <option value="design">UI/UX design</option>
                      <option value="hosting">Domain, hosting, or site management</option>
                      <option value="testing">Software testing</option>
                      <option value="unsure">I am not sure yet</option>
                    </select>
                  </div>

                  {/* Field 7: Project Details */}
                  <div className="flex flex-col gap-2">
                    <label htmlFor="details" className="text-sm font-bold uppercase tracking-widest text-gray-600">Tell us about the project *</label>
                    <textarea 
                      id="details" 
                      required 
                      rows="4" 
                      placeholder="What does the project involve? What problem are you trying to solve? Any sense of budget or timeline? Plain language is completely fine."
                      className="border-b border-gray-300 bg-transparent py-2 focus:outline-none focus:border-[#0A192F] transition-colors resize-none placeholder:text-gray-400"
                    ></textarea>
                  </div>

                  {/* Field 8: How did you find us? */}
                  <div className="flex flex-col gap-2">
                    <label htmlFor="source" className="text-sm font-bold uppercase tracking-widest text-gray-600">How did you find us?</label>
                    <select id="source" className="border-b border-gray-300 bg-transparent py-2 focus:outline-none focus:border-[#0A192F] transition-colors appearance-none cursor-pointer">
                      <option value="" disabled selected>Select an option</option>
                      <option value="google">Google</option>
                      <option value="referral">Referral</option>
                      <option value="social">Social media</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  {/* Submit Button */}
                  <button 
                    type="submit" 
                    className="group mt-4 flex items-center justify-center gap-3 bg-[#0A192F] text-[#FAF7F2] px-8 py-4 font-bold uppercase tracking-widest text-sm transition-all hover:bg-[#1A2942] w-fit"
                  >
                    Send to the team
                    <ArrowRight size={18} className="transform group-hover:translate-x-1 transition-transform" />
                  </button>
                </motion.form>
              ) : (
                /* Success Message */
                <motion.div 
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center h-full min-h-[400px] text-center gap-6"
                >
                  <div className="w-16 h-16 bg-[#EAE2D6] rounded-full flex items-center justify-center mb-4">
                    <CheckSquare size={32} className="text-[#0A192F]" />
                  </div>
                  <h3 className="font-serif text-3xl text-[#0D1B2A]">Thank you</h3>
                  <p className="text-gray-600 text-lg md:text-xl">
                    Someone will read this and get back to you within one business day.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* RIGHT: INFO AREA */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="w-full lg:w-2/5 flex flex-col gap-16"
          >
            {/* Image */}
            <div className="w-full h-[250px] relative hidden lg:block">
              <div className="absolute top-4 -right-4 w-full h-full border border-[#E8E1D9] -z-10"></div>
              <img 
                src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                alt="Workspace" 
                className="w-full h-full object-cover shadow-md grayscale-[10%]"
              />
            </div>

            {/* What happens next */}
            <div className="flex flex-col gap-6">
              <h3 className="font-serif text-2xl md:text-3xl text-[#0D1B2A]">
                What happens after you send
              </h3>
              <ol className="space-y-4 text-gray-700 text-base md:text-lg leading-relaxed list-decimal list-outside ml-5">
                <li className="pl-2">We read the message and consider your situation before responding - not from a script.</li>
                <li className="pl-2">We come back with either a direct response, a question or two, or a suggested time to talk.</li>
                <li className="pl-2">If the project is a fit, we set up a call and begin the scoping process.</li>
                <li className="pl-2">Scope document drafted, reviewed by both sides, agreed in writing. Then work begins.</li>
              </ol>
            </div>

            {/* Direct Contact */}
            <div className="flex flex-col gap-6 bg-[#0A192F] text-[#FAF7F2] p-8 mt-auto">
              <h3 className="font-serif text-2xl text-white mb-2">
                Direct contact
              </h3>
              <p className="text-gray-300 mb-4">If you would rather reach out without a form:</p>
              
              <ul className="space-y-5 text-gray-300 text-sm md:text-base">
                <li className="flex items-start gap-4">
                  <Building2 size={20} className="text-[#EAE2D6] mt-0.5 flex-shrink-0" />
                  <span><strong>Company:</strong> ALLSERVICESDOTCOM PRIVATE LIMITED</span>
                </li>
                <li className="flex items-start gap-4">
                  <MapPin size={20} className="text-[#EAE2D6] mt-0.5 flex-shrink-0" />
                  <span><strong>Address:</strong> TC 97/969 Galaxy, Kizhakkumkaraka Kulathoor, Karimanal, Thiruvananthapuram, Kerala – 695583</span>
                </li>
                <li className="flex items-start gap-4">
                  <Globe size={20} className="text-[#EAE2D6] mt-0.5 flex-shrink-0" />
                  <span><strong>Website:</strong> allservicesdotcompvtltd.in</span>
                </li>
                <li className="flex items-start gap-4">
                  <Clock size={20} className="text-[#EAE2D6] mt-0.5 flex-shrink-0" />
                  <span><strong>Working hours:</strong><br/>Monday to Friday 9 AM – 6 PM IST<br/>Saturday 10 AM – 2 PM IST</span>
                </li>
              </ul>
            </div>

          </motion.div>

        </div>
      </section>

    </main>
  );
};

// CheckSquare icon needed for success message (importing here since it wasn't at the top)
import { CheckSquare } from 'lucide-react';

export default StartAProject;
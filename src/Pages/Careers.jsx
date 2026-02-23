import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, CircleDot } from 'lucide-react';

const Careers = () => {
  return (
    <main className="font-sans antialiased text-[#0A192F] bg-[#FAF7F2] min-h-screen">
      
      {/* --- HERO / INTRO SECTION --- */}
      <section className="pt-24 pb-20 px-6 md:px-12 relative overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="w-full lg:w-1/2 flex flex-col gap-6"
          >
            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl leading-tight text-[#0D1B2A]">
              Careers
            </h1>
            <p className="text-gray-600 text-xl md:text-2xl leading-relaxed mt-4 font-serif italic border-l-2 border-[#0A192F] pl-6">
              "We are building something from the ground up. The people who join early get to shape what it becomes - for better or worse, that cuts both ways."
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="w-full lg:w-1/2 h-[300px] md:h-[400px] relative"
          >
            <div className="absolute top-4 -right-4 w-full h-full bg-[#EAE2D6] -z-10"></div>
            <img 
              src="https://images.unsplash.com/photo-1521737852567-6949f3f9f2b5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
              alt="Team collaborating on a new project" 
              className="w-full h-full object-cover shadow-lg grayscale-[15%]"
            />
          </motion.div>
        </div>
      </section>

      {/* --- SECTION 1: WHAT IT ACTUALLY LOOKS LIKE (DARK THEME FOR EMPHASIS) --- */}
      <section className="bg-[#0A192F] text-[#FAF7F2] py-24 px-6 md:px-12">
        <div className="max-w-4xl mx-auto flex flex-col gap-8 text-center md:text-left">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-serif text-3xl md:text-4xl lg:text-5xl leading-tight text-white"
          >
            What this stage of the company actually looks like
          </motion.h2>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6 text-gray-300 text-lg leading-relaxed"
          >
            <p>
              We are not going to dress this up. Joining a startup in its early stage means working in an environment where not everything is defined, processes are still being built, and the work sometimes runs past what the role description said it would. There is no large team to absorb pressure, no established playbook for every situation, and no guarantee that the company's first year will go exactly as planned.
            </p>
            <p>
              If that sounds unappealing, we understand. Early-stage startups are not for everyone, and there is nothing wrong with preferring a more established environment.
            </p>
            <p className="text-white font-medium border-l-2 border-gray-600 pl-4 mt-6">
              If it sounds interesting - if you like the idea of being genuinely involved in building something, of having your work matter to the direction of the company, and of developing skills across a broader scope than a narrow job description usually allows - read on.
            </p>
          </motion.div>
        </div>
      </section>

      {/* --- SECTION 2: WHAT WE ARE LOOKING FOR --- */}
      <section className="bg-white py-24 px-6 md:px-12">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 items-start">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/3 sticky top-32"
          >
            <h2 className="font-serif text-3xl md:text-4xl leading-tight text-[#0D1B2A]">
              What we are looking for
            </h2>
            <p className="text-gray-600 mt-4 text-lg">
              We are not hiring for a list of roles right now. We are building a small, capable team. The things we care about most:
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-full lg:w-2/3 flex flex-col gap-10"
          >
            <ul className="space-y-8">
              {[
                "You are genuinely good at what you do. Not necessarily the most experienced person available - but someone who takes the craft seriously and can show their work.",
                "You communicate honestly. Including when there is a problem, when you do not know something, or when you disagree with a decision.",
                "You take ownership. The work has your name on it. You care about the output, not just completing the task.",
                "You are interested in building a company, not just filling a seat."
              ].map((item, index) => (
                <li key={index} className="flex items-start gap-4 bg-[#FAF7F2] p-6 rounded-sm border border-[#E8E1D9]">
                  <CircleDot size={24} className="text-[#0A192F] mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700 text-lg leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>

            <div className="p-6 bg-[#0D1B2A] text-[#FAF7F2] rounded-sm">
              <p className="text-lg leading-relaxed">
                <strong className="text-white tracking-widest uppercase text-sm block mb-2">Specific areas we are currently interested in:</strong> 
                software development (web and mobile), UI/UX design, and client-facing project coordination. If your background is adjacent and you think you bring something relevant, make the case.
              </p>
            </div>
          </motion.div>

        </div>
      </section>

      {/* --- SECTION 3: WHAT WE CAN OFFER --- */}
      <section className="bg-[#FAF7F2] py-24 px-6 md:px-12 border-t border-[#E8E1D9]">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row-reverse gap-16 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/2 flex flex-col gap-6"
          >
            <h2 className="font-serif text-3xl md:text-4xl leading-tight text-[#0D1B2A]">
              What we can offer at this stage
            </h2>
            <p className="text-gray-600 text-lg mb-4">
              We are honest about what an early-stage startup can and cannot provide.
            </p>

            <ul className="space-y-5">
              {[
                "Direct involvement in real projects from day one. You will not be in orientation for three months.",
                "Genuine input into how the company is built. Early team members shape culture in ways that later hires simply cannot.",
                "Work that is done well, not done quickly. We are not a volume shop.",
                "An honest feedback environment. We tell people what is working and what is not, and we expect the same in return.",
                "Growth opportunities that are real, not rhetorical - because the company's growth and your growth are the same thing at this stage."
              ].map((item, index) => (
                <li key={index} className="flex items-start gap-4">
                  <CheckCircle2 size={24} className="text-[#0A192F] mt-0.5 flex-shrink-0 opacity-80" />
                  <span className="text-gray-700 text-lg leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 border-l-4 border-gray-400 pl-6 py-2">
              <p className="text-gray-600 text-base italic leading-relaxed">
                What we cannot offer: the salary certainty of an established firm, a large team structure, or stability that comes from a decade of operations. We are transparent about this because we would rather have the right people who understand what they are stepping into than people who feel misled three months in.
              </p>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-full lg:w-1/2 h-[500px] relative"
          >
            <div className="absolute -bottom-6 -left-6 w-full h-full border border-[#E8E1D9] -z-10"></div>
            <img 
              src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
              alt="Honest discussion and planning" 
              className="w-full h-full object-cover shadow-md grayscale-[10%]"
            />
          </motion.div>

        </div>
      </section>

      {/* --- SECTION 4: HOW TO REACH US (CTA) --- */}
      <section className="bg-[#050B14] text-[#FAF7F2] py-24 px-6 md:px-12 text-center">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mx-auto flex flex-col items-center gap-8"
        >
          <div className="text-sm uppercase tracking-widest text-gray-400 font-semibold">Join the team</div>
          
          <h2 className="font-serif text-4xl md:text-5xl leading-tight text-white">
            How to reach us
          </h2>
          
          <p className="text-gray-300 text-lg md:text-xl leading-relaxed mt-2">
            We do not have a formal application system at this stage. Send a message through our Start a Project page, tell us who you are and what you do, and include something that shows your work. We read everything and we respond.
          </p>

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

    </main>
  );
};

export default Careers;
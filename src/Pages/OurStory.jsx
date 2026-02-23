import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

const OurStory = () => {
  return (
    <main className="font-sans antialiased text-[#0A192F] bg-[#FAF7F2] min-h-screen">
      
      {/* --- HERO / INTRO SECTION --- */}
      <section className="pt-24 pb-20 px-6 md:px-12 relative overflow-hidden">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-4xl mx-auto flex flex-col gap-6 text-center items-center"
        >
          <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl leading-tight text-[#0D1B2A]">
            Our Story
          </h1>
          <p className="text-gray-600 text-xl md:text-2xl leading-relaxed mt-4 max-w-3xl font-serif italic">
            "Every company starts somewhere. We started with a specific problem we kept seeing - and a decision to do something about it."
          </p>
        </motion.div>
      </section>

      {/* --- SECTION 1: THE GAP --- */}
      <section className="bg-white py-24 px-6 md:px-12">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="w-full lg:w-1/2 flex flex-col gap-6"
          >
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl leading-tight">
              The gap we kept seeing
            </h2>
            <div className="space-y-6 text-gray-700 text-base md:text-lg leading-relaxed mt-4">
              <p>
                Before ALLSERVICESDOTCOM PRIVATE LIMITED existed as a registered company, the idea for it came out of a recurring observation.
              </p>
              <p>
                Across small businesses, local shops, first-generation entrepreneurs, and independent professionals in and around Thiruvananthapuram - the story was strikingly consistent. Someone would hire a developer or a small agency to build a website or a system. The project would start with good intentions. At some point - usually about halfway through - communication would slow down. Deliveries would arrive late or incomplete. Questions would go unanswered. And at the end, the client would be handed something that looked roughly like what they asked for but came with no documentation, no handover process, no clarity on how to maintain it, and no one available when things broke.
              </p>
              <p>
                This was not an isolated experience. It was the dominant experience. And it was causing real harm - not catastrophic, headline-grabbing harm, but the slow, grinding kind that comes from having paid for something that does not work properly and not knowing what to do about it.
              </p>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="w-full lg:w-1/2 h-[400px] md:h-[500px] relative"
          >
            <div className="absolute -bottom-6 -right-6 w-full h-full bg-[#EAE2D6] -z-10"></div>
            <img 
              src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
              alt="Team discussing a problem" 
              className="w-full h-full object-cover shadow-lg grayscale-[20%]"
            />
          </motion.div>
        </div>
      </section>

      {/* --- SECTION 2: WHAT WE DECIDED TO BUILD --- */}
      <section className="bg-[#0A192F] text-[#FAF7F2] py-24 px-6 md:px-12">
        <div className="max-w-7xl mx-auto flex flex-col-reverse lg:flex-row gap-16 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="w-full lg:w-5/12 h-[500px] md:h-[650px] relative"
          >
            <div className="absolute -top-4 -left-4 w-full h-full border border-gray-600 -z-10"></div>
            <img 
              src="https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
              alt="Clean modern office architecture" 
              className="w-full h-full object-cover shadow-2xl opacity-90"
            />
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="w-full lg:w-7/12 flex flex-col gap-6"
          >
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl leading-tight text-white">
              What we decided to build
            </h2>
            <div className="space-y-6 text-gray-300 text-base md:text-lg leading-relaxed mt-4">
              <p>
                ALLSERVICESDOTCOM PRIVATE LIMITED was registered in Thiruvananthapuram, Kerala as a response to that pattern. We are incorporated as a Private Limited company under Indian company law, operating from our registered address at TC 97/969 Galaxy, Kizhakkumkaraka Kulathoor, Karimanal, Thiruvananthapuram, Kerala – 695583. Our domain is allservicesdotcompvtltd.in.
              </p>
              <p>
                The company was built around a set of very specific commitments - not values stated vaguely on a page, but operational decisions about how we would run projects:
              </p>
            </div>

            <ul className="space-y-5 mt-4">
              {[
                "Written scope before any work begins - no verbal agreements that can be remembered differently six weeks later",
                "Regular progress visibility - clients see what is happening throughout the project, not just at the end",
                "Real handovers - documentation, walkthrough, training where needed",
                "Availability after delivery - a support model that does not disappear when the invoice is paid",
                "Honest pricing - what we quote is what the project costs, explained clearly"
              ].map((item, index) => (
                <li key={index} className="flex items-start gap-4">
                  <CheckCircle2 size={24} className="text-[#EAE2D6] mt-1 flex-shrink-0" />
                  <span className="text-[#FAF7F2] text-lg">{item}</span>
                </li>
              ))}
            </ul>

            <p className="text-gray-400 text-base md:text-lg leading-relaxed mt-6 italic border-l-2 border-gray-600 pl-4">
              These sound like obvious things a professional services company should do. The fact that they are not standard is precisely why we thought there was a company to build here.
            </p>
          </motion.div>

        </div>
      </section>

      {/* --- SECTION 3: WHERE WE ARE NOW --- */}
      <section className="bg-[#FAF7F2] py-24 px-6 md:px-12">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col gap-6"
          >
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl leading-tight">
              Where we are now
            </h2>
            <div className="space-y-6 text-gray-700 text-base md:text-lg leading-relaxed mt-4 text-left md:text-center">
              <p>
                We are a startup. We are new. Our team is small. We are in the process of building our first client relationships and delivering our first projects. We have no decade-long track record to point to.
              </p>
              <p>
                What we do have is a founding team that came into this company with open eyes about what was broken in the industry, and a genuine commitment to not replicating those failures. We also have the specific advantage of being small enough that every project we take on gets direct attention from the people who built this company - not from a project manager three layers removed from the actual work.
              </p>
              <p className="font-medium text-[#0A192F]">
                That will change as we grow. But right now, being small is a feature, not a limitation.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* --- SECTION 4: WHAT DRIVES THE WORK --- */}
      <section className="bg-white py-24 px-6 md:px-12">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="w-full lg:w-1/2 flex flex-col gap-6"
          >
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl leading-tight">
              What drives the work
            </h2>
            <div className="space-y-6 text-gray-700 text-base md:text-lg leading-relaxed mt-4">
              <p>
                We are based in Kerala and we care about the local business ecosystem. There is a significant and growing community of entrepreneurs, independent professionals, and small business owners in this state who are trying to build something real - and who deserve access to IT support that actually serves them.
              </p>
              <p>
                We are not trying to build the largest IT company in Kerala. We are trying to build one that is genuinely trusted by the people it works with. We believe that if we do that consistently, the scale will follow.
              </p>
              <p>
                That belief shapes every decision we make, from which projects we take on to how we price them to how we communicate when something does not go according to plan.
              </p>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="w-full lg:w-1/2 h-[400px] md:h-[500px] relative"
          >
            <div className="absolute -top-4 -left-4 w-full h-full bg-[#EAE2D6] -z-10"></div>
            <img 
              src="https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
              alt="Kerala landscape representing local roots" 
              className="w-full h-full object-cover shadow-lg grayscale-[10%] sepia-[0.1]"
            />
          </motion.div>

        </div>
      </section>

    </main>
  );
};

export default OurStory;
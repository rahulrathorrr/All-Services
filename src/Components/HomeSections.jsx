import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowRight } from 'lucide-react';

// --- 1. HEADER SECTION ---
const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'home', path: '/' },
    { name: 'what we do', path: '/what-we-do' },
    { name: 'our story', path: '/our-story' },
    { name: 'how we work', path: '/how-we-work' },
    { name: 'insights', path: '/insights' },
    { name: 'start a project', path: '/start-a-project' },
    { name: 'faqs', path: '/faqs' },
    { name: 'careeers', path: '/careers' },
    { name: 'tech stack', path: '/tech-stack' },
  ];

  return (
    <motion.header 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="bg-[#FAF7F2] text-[#0A192F] py-6 px-6 md:px-12 w-full border-b border-[#E8E1D9] sticky top-0 z-50"
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <Link to="/" className="font-serif text-xl md:text-2xl font-bold tracking-tight uppercase">
          ALLSERVICESDOTCOM<br />
          <span className="text-sm md:text-base tracking-widest font-sans font-medium text-gray-600">Private Limited</span>
        </Link>

        <nav className="hidden lg:flex flex-wrap justify-end gap-x-6 gap-y-2 max-w-3xl">
          {navLinks.map((link, index) => (
            <Link 
              key={index} 
              to={link.path}
              className="text-sm font-medium uppercase tracking-wider text-gray-700 hover:text-[#0A192F] transition-colors relative group"
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-[#0A192F] transition-all duration-300 group-hover:w-full"></span>
            </Link>
          ))}
        </nav>

        <button 
          className="lg:hidden text-[#0A192F]"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.nav 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden mt-6 overflow-hidden flex flex-col gap-4 border-t border-[#E8E1D9] pt-4"
          >
            {navLinks.map((link, index) => (
              <Link 
                key={index} 
                to={link.path}
                onClick={() => setIsOpen(false)}
                className="text-base font-medium uppercase tracking-wider text-gray-700 hover:text-[#0A192F] transition-colors block"
              >
                {link.name}
              </Link>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

// --- 2. HERO SECTION ---
const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.3 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  return (
    <section className="bg-[#FAF7F2] text-[#0A192F] min-h-[90vh] flex items-center py-16 px-6 md:px-12 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-64 h-64 bg-[#F2E8DB] rounded-bl-full opacity-50 -z-10"></div>
      <div className="absolute top-20 left-10 w-32 h-32 border border-[#E8E1D9] rounded-full opacity-50 -z-10"></div>
      <div className="absolute bottom-10 left-1/2 w-48 h-48 bg-[#F2E8DB] opacity-30 -z-10"></div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center w-full">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col gap-8 z-10"
        >
          <motion.h1 
            variants={itemVariants}
            className="font-serif text-4xl md:text-5xl lg:text-6xl leading-tight text-[#0D1B2A]"
          >
            Technology that fits the way you actually run your business.
          </motion.h1>
          
          <motion.div variants={itemVariants} className="flex flex-col gap-6 text-gray-600 text-base md:text-lg leading-relaxed">
            <p>
              Most businesses do not need the most sophisticated tech stack in the room. They need software that works, a website that does not embarrass them, and an IT partner they can call when something breaks. That is what ALLSERVICESDOTCOM PRIVATE LIMITED was built to provide.
            </p>
            <p>
              We are a registered IT services startup operating out of Thiruvananthapuram, Kerala. We are at the beginning of our journey - which means every client we take on gets genuine attention, direct access to the people doing the work, and a team that treats the project as if the company's reputation depends on it. Because right now, it does.
            </p>
          </motion.div>

          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-6 mt-4">
            <Link 
              to="/what-we-do" 
              className="group flex items-center gap-3 font-semibold text-[#0D1B2A] hover:text-gray-600 transition-colors uppercase tracking-widest text-sm"
            >
              <ArrowRight size={18} className="transform group-hover:translate-x-1 transition-transform" />
              See What We Do
            </Link>
            <Link 
              to="/start-a-project" 
              className="group flex items-center gap-3 font-semibold text-[#0D1B2A] hover:text-gray-600 transition-colors uppercase tracking-widest text-sm"
            >
              <ArrowRight size={18} className="transform group-hover:translate-x-1 transition-transform" />
              Start a Project
            </Link>
          </motion.div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
          className="relative z-10 w-full h-[400px] lg:h-[600px]"
        >
          <div className="absolute top-6 -left-6 w-full h-full bg-[#EAE2D6] -z-10"></div>
          <img 
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
            alt="Team collaborating" 
            className="w-full h-full object-cover shadow-lg filter contrast-125 sepia-[0.1]"
          />
        </motion.div>
      </div>
    </section>
  );
};

// --- 3. WHAT MAKES US DIFFERENT ---
const WhatMakesUsDifferent = () => {
  return (
    <section className="bg-[#FAF7F2] text-[#0A192F] py-24 px-6 md:px-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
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

// --- 4. SERVICE SNAPSHOT ---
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
          <div className="text-sm uppercase tracking-widest text-[#EAE2D6] font-semibold">Service Snapshot</div>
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
          <ul className="flex flex-col gap-y-4">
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

// --- 5. LOCAL CONTEXT ---
const LocalContext = () => {
  return (
    <section className="bg-white text-[#0A192F] py-24 px-6 md:px-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col-reverse lg:flex-row gap-16 items-center">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="lg:w-1/2 flex flex-col gap-6 z-10"
        >
          <div className="text-sm uppercase tracking-widest text-gray-500 font-semibold mb-2">Local Context</div>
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

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="lg:w-1/2 relative h-[400px] lg:h-[600px] w-full"
        >
          <img 
            src="https://images.unsplash.com/photo-1590487988256-9ed24133863e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
            alt="Thiruvananthapuram architecture vibe" 
            className="w-full h-full object-cover shadow-xl"
          />
        </motion.div>
      </div>
    </section>
  );
};

// --- 6. EARLY STAGE CTA ---
const EarlyStageCTA = () => {
  return (
    <section className="bg-[#050B14] text-[#FAF7F2] py-32 px-6 md:px-12 text-center">
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-3xl mx-auto flex flex-col items-center gap-8"
      >
        <div className="text-sm uppercase tracking-widest text-gray-400 font-semibold">Early Stage</div>
        <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl leading-tight text-white">
          We are currently taking on our first clients.
        </h2>
        <div className="space-y-6 text-gray-300 text-lg md:text-xl leading-relaxed mt-2">
          <p>
            Early clients get something that grows harder to offer as a company scales - direct involvement from the founding team, honest conversations about what is and is not possible, and rates that reflect where we are in building our track record rather than where we plan to be in five years.
          </p>
          <p>
            If you have a project in mind, we would like to hear about it. There is no automated response on the other end of our contact form.
          </p>
        </div>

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
  );
};

// --- MAIN COMBINED COMPONENT ---
const Home = () => {
  return (
    <main className="font-sans antialiased text-[#0A192F] bg-[#FAF7F2] min-h-screen">
      <Header />
      <Hero />
      <WhatMakesUsDifferent />
      <ServiceSnapshot />
      <LocalContext />
      <EarlyStageCTA />
    </main>
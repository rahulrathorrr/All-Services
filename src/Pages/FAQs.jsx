import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';

const FAQItem = ({ question, answer, index }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="border-b border-[#E8E1D9] py-6 lg:py-8"
    >
      <button 
        onClick={() => setIsOpen(!isOpen)} 
        className="flex w-full justify-between items-center text-left group"
      >
        <h3 className="font-serif text-xl md:text-2xl text-[#0D1B2A] pr-8 group-hover:text-gray-600 transition-colors">
          {question}
        </h3>
        <div className="w-10 h-10 rounded-full bg-[#EAE2D6] flex items-center justify-center flex-shrink-0 transition-transform duration-300">
          {isOpen ? <Minus size={20} className="text-[#0A192F]" /> : <Plus size={20} className="text-[#0A192F]" />}
        </div>
      </button>
      
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <p className="text-gray-700 text-base md:text-lg leading-relaxed mt-6 pr-4 md:pr-12">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

const FAQs = () => {
  const faqData = [
    {
      question: "You are a new company. What assurance do I have that the work will be good?",
      answer: "That is the right question to ask, and we will not deflect it. We are new. We do not have a ten-year portfolio. What we can offer instead: a written scope that holds us to specific deliverables, a project structure with regular review points so problems surface early rather than late, direct access to the founding team throughout the project, and pricing that reflects our stage rather than charging for a reputation we have not yet built. We are also selective about what we take on - we will not accept a project we cannot deliver well."
    },
    {
      question: "Do you work with clients outside Thiruvananthapuram?",
      answer: "Yes. We are based in Thiruvananthapuram but the work is done remotely and geography is not a constraint. We work with clients anywhere in India. If an in-person meeting is needed and feasible, we can discuss it - but most projects do not require one."
    },
    {
      question: "What is the minimum project size you work with?",
      answer: "We do not have a fixed minimum. A small, well-scoped project can be the right fit. What matters is that the project is clearly defined enough for us to scope accurately and deliver well. Very vague or open-ended projects at early stages sometimes benefit from a consulting engagement first - which has its own structure and cost - before moving into development."
    },
    {
      question: "How do you handle changes during a project?",
      answer: "Changes to scope happen. We expect them and we have a process for them. Any change request gets documented, assessed for impact on timeline and cost, and agreed in writing by both sides before it is implemented. Nothing gets added silently to a project and invoiced later without prior discussion."
    },
    {
      question: "What happens if the project is late?",
      answer: "We will tell you before the deadline, not after it. If something on our side is causing a delay, we identify it early, communicate it honestly, and give you a revised timeline with an explanation. We do not tell you everything is on track when it is not."
    },
    {
      question: "Do you offer support after the project is delivered?",
      answer: "Yes. For websites and applications we build, we offer ongoing maintenance and support arrangements. These are discussed and agreed at the project stage, not retrospectively. The arrangement defines what is included, what the response times are, and what falls outside the scope of the arrangement."
    },
    {
      question: "Can I bring a half-formed idea and work through it with you?",
      answer: "Yes, and this is more common than people think. Some of our most productive early conversations started with something like 'I have this rough idea and I do not know whether it is viable or what it would take to build.' That is a legitimate starting point. We can help shape an idea into something buildable and give you an honest view on the cost and complexity before any commitment is made."
    },
    {
      question: "Will you sign an NDA?",
      answer: "Yes, without hesitation. If your project involves sensitive business information, tell us and we will sign a mutual NDA before the detailed conversation begins."
    },
    {
      question: "How do payments work?",
      answer: "Payment structure is defined in the scope document for each project. We typically require an upfront deposit before work begins - the percentage depends on project size - with subsequent payments tied to milestones or a schedule agreed in advance. We do not ask for full payment upfront, and we do not request final payment before delivery."
    }
  ];

  return (
    <main className="font-sans antialiased text-[#0A192F] bg-[#FAF7F2] min-h-screen">
      
      {/* --- HERO / INTRO SECTION --- */}
      <section className="pt-24 pb-16 px-6 md:px-12 relative overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="w-full lg:w-1/2 flex flex-col gap-6"
          >
            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl leading-tight text-[#0D1B2A]">
              Frequently Asked Questions
            </h1>
            <p className="text-gray-600 text-lg md:text-xl leading-relaxed mt-4">
              Genuine answers to the things people ask us most often. If something you want to know is not here, ask us directly.
            </p>
          </motion.div>

          {/* Decorative Minimalist Image - CHANGED URL HERE */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="w-full lg:w-1/2 h-[250px] md:h-[350px] relative hidden md:block"
          >
            <div className="absolute top-4 -left-4 w-full h-full bg-[#EAE2D6] -z-10"></div>
            <img 
              src="https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
              alt="Clean workspace and focus" 
              className="w-full h-full object-cover shadow-lg grayscale-[20%]"
            />
          </motion.div>
        </div>
      </section>

      {/* --- FAQ ACCORDION SECTION --- */}
      <section className="py-16 pb-32 px-6 md:px-12 bg-white">
        <div className="max-w-4xl mx-auto">
          {faqData.map((faq, index) => (
            <FAQItem 
              key={index} 
              index={index}
              question={faq.question} 
              answer={faq.answer} 
            />
          ))}
        </div>
      </section>

    </main>
  );
};

export default FAQs;
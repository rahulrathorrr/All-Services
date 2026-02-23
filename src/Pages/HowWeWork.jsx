import React from 'react';
import { motion } from 'framer-motion';
import { MessageSquare, FileText, Code2, CheckSquare, PackageOpen, LifeBuoy, ArrowRight } from 'lucide-react';

const HowWeWork = () => {
  const steps = [
    {
      step: "Step 1",
      title: "The first conversation",
      icon: <MessageSquare size={32} strokeWidth={1.5} className="text-[#0A192F]" />,
      content: [
        "Before we talk about solutions, we talk about the problem. Not in a sales call way - in a genuinely diagnostic way. What is the business? What is the specific thing that needs to change or be built? What has already been tried? What does success look like, and what does failure look like?",
        "We ask these questions because the answers change what we recommend. A business that needs its first website has different needs from one that is rebuilding a platform it has already outgrown. We want to understand which situation we are actually in.",
        "If after this conversation we do not think we are the right fit - because of the project scope, the timeline, the budget, or our current capabilities - we will say so directly. An honest early conversation saves both sides time and money."
      ]
    },
    {
      step: "Step 2",
      title: "Scoping",
      icon: <FileText size={32} strokeWidth={1.5} className="text-[#0A192F]" />,
      content: [
        "If the first conversation suggests a good fit, we move to scoping. This is where we get specific.",
        "A scope document is not a long legal contract. It is a clear, plain-language description of: what we are building and what we are not building, how the project will be structured and what the milestones are, what the timeline looks like and what assumptions that timeline is based on, what the cost is and how payments are structured, and how changes to scope will be handled if requirements shift.",
        "We do not begin any work without a signed scope document. This protects you from unexpected cost increases and protects us from scope creep that makes the project unviable. Both outcomes are worth a few days of scoping."
      ]
    },
    {
      step: "Step 3",
      title: "Active development with regular updates",
      icon: <Code2 size={32} strokeWidth={1.5} className="text-[#0A192F]" />,
      content: [
        "Once the scope is agreed and the initial payment is received, work begins. During the project, you will not be left in the dark.",
        "Depending on the project type and length, we provide weekly written progress updates, access to staging environments so you can see work in progress, and structured review points at key milestones where we present work, gather feedback, and adjust before moving forward. Feedback at a milestone is significantly less expensive than changes requested after a project is considered complete.",
        "We use written communication for updates and decisions - not because we are impersonal, but because written records prevent misunderstandings and give both sides something to refer back to."
      ]
    },
    {
      step: "Step 4",
      title: "Testing",
      icon: <CheckSquare size={32} strokeWidth={1.5} className="text-[#0A192F]" />,
      content: [
        "Before we present anything for final review, it goes through our internal testing process. This is not a casual check - it is a structured review of functionality, compatibility, and performance.",
        "We document what we tested, what passed, and what failed. Known limitations or deferred items are disclosed clearly rather than buried. You will know exactly what you are receiving at the point of delivery."
      ]
    },
    {
      step: "Step 5",
      title: "Delivery and handover",
      icon: <PackageOpen size={32} strokeWidth={1.5} className="text-[#0A192F]" />,
      content: [
        "Delivery is not just sending over a file or pushing to a live server. It is a proper handover.",
        "This means walking you through what was built and how it works. Providing documentation for anything that requires ongoing management. Explaining what you can update yourself and what requires technical involvement. Training your team on any systems or tools they need to manage.",
        "We close a project only when you have what you need to manage it going forward - not just the product, but the understanding of it."
      ]
    },
    {
      step: "Step 6",
      title: "After delivery",
      icon: <LifeBuoy size={32} strokeWidth={1.5} className="text-[#0A192F]" />,
      content: [
        "We do not disappear after a project closes. We offer post-delivery support arrangements that are defined clearly at the start of an engagement - what is included, what is not, and what the response time commitments are.",
        "For clients on maintenance arrangements, we proactively monitor systems, handle updates, and flag potential issues before they become urgent. For clients without formal arrangements, we remain available for ad hoc support at agreed rates.",
        "We are a small company and we intend to stay genuinely reachable by every client we work with."
      ]
    }
  ];

  const finalNotes = [
    "We respond to all client messages within one business day. If something is urgent, tell us and we will treat it that way.",
    "We do not start work without a signed scope. If a project is time-sensitive, the fastest way to move is to complete scoping quickly - not to skip it.",
    "Changes to scope during a project are normal. We handle them through a simple change request process - discussed, agreed in writing, and priced before implementation.",
    "If something goes wrong on our side, we tell you, we take responsibility, and we fix it. We do not obscure problems or hope they resolve themselves."
  ];

  return (
    <main className="font-sans antialiased text-[#0A192F] bg-[#FAF7F2] min-h-screen">
      
      {/* --- HERO SECTION --- */}
      <section className="pt-24 pb-16 px-6 md:px-12 relative overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="w-full lg:w-1/2 flex flex-col gap-6"
          >
            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl leading-tight text-[#0D1B2A]">
              How We Work
            </h1>
            <p className="text-gray-600 text-lg md:text-xl leading-relaxed mt-4">
              This page exists because one of the most common frustrations people have with IT service providers is not knowing what is happening - or what to expect when something changes. We think that transparency about process is part of the service. So here is exactly how an engagement with us works, from start to finish.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="w-full lg:w-1/2 h-[300px] md:h-[400px] relative"
          >
            <div className="absolute top-4 -right-4 w-full h-full border border-[#E8E1D9] -z-10"></div>
            <img 
              src="https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
              alt="Team planning and process" 
              className="w-full h-full object-cover shadow-lg grayscale-[15%]"
            />
          </motion.div>
        </div>
      </section>

      {/* --- STEPS / PROCESS SECTION --- */}
      <section className="py-24 px-6 md:px-12 bg-white">
        <div className="max-w-6xl mx-auto flex flex-col gap-0">
          {steps.map((item, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className={`flex flex-col md:flex-row gap-8 md:gap-16 py-16 ${index !== steps.length - 1 ? 'border-b border-[#E8E1D9]' : ''}`}
            >
              {/* Left Side: Step Number & Title */}
              <div className="w-full md:w-1/3 flex flex-col gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#FAF7F2] flex items-center justify-center flex-shrink-0">
                    {item.icon}
                  </div>
                  <span className="text-sm font-bold uppercase tracking-widest text-gray-500">
                    {item.step}
                  </span>
                </div>
                <h2 className="font-serif text-2xl md:text-3xl leading-tight text-[#0D1B2A] mt-2">
                  {item.title}
                </h2>
              </div>

              {/* Right Side: Content */}
              <div className="w-full md:w-2/3 space-y-6 text-gray-700 text-base md:text-lg leading-relaxed">
                {item.content.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* --- FINAL NOTES SECTION (DARK THEME) --- */}
      <section className="bg-[#0A192F] text-[#FAF7F2] py-24 px-6 md:px-12">
        <div className="max-w-5xl mx-auto flex flex-col gap-12">
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl leading-tight text-white text-center md:text-left">
              A few things worth knowing before you engage us
            </h2>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10"
          >
            {finalNotes.map((note, index) => (
              <div key={index} className="flex items-start gap-4 bg-[#0D1B2A] p-6 border border-gray-800 rounded-sm">
                <ArrowRight size={24} className="text-[#EAE2D6] mt-1 flex-shrink-0" />
                <p className="text-gray-300 text-base md:text-lg leading-relaxed">
                  {note}
                </p>
              </div>
            ))}
          </motion.div>

        </div>
      </section>

    </main>
  );
};

export default HowWeWork;
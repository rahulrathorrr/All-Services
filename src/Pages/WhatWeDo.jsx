import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

const WhatWeDo = () => {
  const services = [
    {
      title: "Web Development",
      description: [
        "We build websites and web-based tools that have a clear job to do - and are built to do it well. That means clean architecture, code that another developer can read and maintain, interfaces that load fast and work on every device, and content that can be updated without calling us every time.",
        "We do not work from off-the-shelf themes unless a theme genuinely suits the project. Most businesses have specific requirements that a theme handles poorly - and the shortcuts taken at the build stage tend to become expensive problems six months later."
      ],
      covers: [
        "Corporate and business websites",
        "Service and product landing pages",
        "Web portals, dashboards, and internal tools",
        "E-commerce platforms with payment gateway integration",
        "Website rebuilds for businesses that have outgrown their current site",
        "Performance optimisation for slow or poorly structured existing sites",
        "Ongoing content updates and technical maintenance"
      ],
      image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
    },
    {
      title: "Mobile Application Development",
      description: [
        "We develop mobile apps when a mobile app is actually the right solution - which is not always the case. If a responsive web application would serve your users just as well, we will say so. When a native or cross-platform app is warranted, we build it properly: user flows mapped out before a line of code is written, tested on real devices before delivery."
      ],
      covers: [
        "Android and iOS application development",
        "Cross-platform development using React Native",
        "App UI/UX design and interactive prototyping",
        "API integration with existing business systems",
        "App Store and Play Store submission and deployment",
        "Post-launch maintenance and feature updates"
      ],
      image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
    },
    {
      title: "IT Consulting",
      description: [
        "Sometimes the most useful thing we can offer is a conversation before any money is spent. A lot of businesses come to us having already decided what they want to build - and in a significant number of cases, what they have described is not the most efficient solution to the underlying problem.",
        "IT consulting engagements can be as short as a single structured conversation or as extended as an ongoing advisory arrangement. The goal is always the same: help you make better technology decisions with the information you have."
      ],
      covers: [
        "Technology assessment of your current setup",
        "Digital strategy planning for new or growing businesses",
        "Pre-development scoping to avoid expensive misdirection",
        "Software selection and vendor evaluation",
        "IT roadmapping for startups with limited internal technical expertise"
      ],
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
    },
    {
      title: "Cloud and Infrastructure Setup",
      description: [
        "How your systems are set up at the infrastructure level has a long-term impact on your reliability, your costs, and your ability to scale. Getting it right from the start is significantly cheaper than fixing it later.",
        "We help businesses set up cloud environments that are sized appropriately for their current needs, structured to grow without expensive rearchitecting, and configured with proper backups and monitoring from day one."
      ],
      covers: [
        "Cloud environment setup and server provisioning",
        "Storage configuration and data backup schedules",
        "Performance monitoring and uptime alerting",
        "Disaster recovery planning and setup",
        "Ongoing server management and maintenance",
        "Migration from legacy or on-premise infrastructure to cloud"
      ],
      image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
    },
    {
      title: "UI/UX Design",
      description: [
        "Interfaces that frustrate people cost businesses money - in abandoned purchases, in support queries, in staff time lost to systems that are harder to use than they should be. Good design is not primarily aesthetic; it is functional. The aesthetic part matters, but it follows from understanding how people actually navigate a task.",
        "We approach every design engagement by understanding the user and the workflow first. The visual design comes after."
      ],
      covers: [
        "User research and workflow mapping",
        "Wireframing and low-fidelity prototyping",
        "High-fidelity UI design for web and mobile",
        "Interactive prototypes for stakeholder review and testing",
        "Design systems and brand visual guidelines",
        "Usability review and redesign of existing interfaces"
      ],
      image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
    },
    {
      title: "Domain, Hosting, and Site Management",
      description: [
        "The technical infrastructure behind a website - domain registration, hosting, SSL certificates, DNS configuration, email hosting - tends to be invisible until something breaks. At that point, if it is not set up and documented properly, it can take significant time and cost to fix.",
        "We handle this end to end: initial setup done correctly, documentation provided to the client, and ongoing management available if needed."
      ],
      covers: [
        "Domain registration and renewal management",
        "Hosting selection, setup, and configuration",
        "SSL certificate installation and renewal",
        "Business email hosting setup",
        "DNS configuration and management",
        "Scheduled backups and restore testing",
        "Website monitoring and technical maintenance"
      ],
      image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
    },
    {
      title: "Software Testing and QA",
      description: [
        "Releasing software with untested assumptions is one of the most reliable ways to damage your relationship with users quickly. Testing is not a final checkbox - it is an ongoing discipline that should be built into the development process rather than bolted on at the end.",
        "We run structured QA processes across functionality, performance, and compatibility. When we find issues, we document them clearly so they can be addressed systematically rather than reactively."
      ],
      covers: [
        "Functional testing across all user flows and features",
        "Cross-browser and cross-device compatibility testing",
        "Performance and load testing",
        "Regression testing following updates or changes",
        "Bug documentation with clear reproduction steps and priority ratings"
      ],
      image: "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
    }
  ];

  return (
    <main className="font-sans antialiased text-[#0A192F] bg-[#FAF7F2] min-h-screen">
      
      {/* --- HERO / INTRO SECTION --- */}
      <section className="pt-24 pb-16 px-6 md:px-12 relative overflow-hidden">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-4xl mx-auto flex flex-col gap-6"
        >
          <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl leading-tight text-[#0D1B2A]">
            What We Do
          </h1>
          
          <p className="text-gray-600 text-lg md:text-xl leading-relaxed mt-4">
            We offer a focused set of IT services - not because we are limited, but because focus is what allows us to do each of them well. Below is an honest breakdown of what we currently build, support, and advise on. If your requirement falls outside this list, tell us anyway - we will let you know if we can genuinely help.
          </p>
        </motion.div>
      </section>

      {/* --- SERVICES LIST --- */}
      <div className="pb-24">
        {services.map((service, index) => {
          const isEven = index % 2 === 0;
          return (
            <section 
              key={index} 
              className={`py-20 px-6 md:px-12 ${isEven ? 'bg-white' : 'bg-[#FAF7F2]'}`}
            >
              <div className={`max-w-7xl mx-auto flex flex-col gap-12 lg:gap-20 ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center`}>
                
                {/* Image Side */}
                <motion.div 
                  initial={{ opacity: 0, x: isEven ? -40 : 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  className="w-full lg:w-1/2 h-[400px] md:h-[500px] relative"
                >
                  <div className={`absolute ${isEven ? '-bottom-4 -left-4' : '-bottom-4 -right-4'} w-full h-full bg-[#EAE2D6] -z-10`}></div>
                  <img 
                    src={service.image} 
                    alt={service.title} 
                    className="w-full h-full object-cover shadow-lg grayscale-[20%]"
                  />
                </motion.div>

                {/* Text Side */}
                <motion.div 
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                  className="w-full lg:w-1/2 flex flex-col gap-6"
                >
                  <h2 className="font-serif text-3xl md:text-4xl leading-tight text-[#0D1B2A]">
                    {service.title}
                  </h2>
                  
                  <div className="space-y-4 text-gray-700 text-base md:text-lg leading-relaxed">
                    {service.description.map((para, i) => (
                      <p key={i}>{para}</p>
                    ))}
                  </div>

                  <div className="mt-6">
                    <h3 className="text-sm uppercase tracking-widest font-bold text-[#0A192F] mb-4">
                      What this covers:
                    </h3>
                    <ul className="space-y-3">
                      {service.covers.map((item, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <CheckCircle2 size={18} className="text-[#0A192F] mt-1 flex-shrink-0 opacity-70" />
                          <span className="text-gray-600 text-base">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>

              </div>
            </section>
          );
        })}
      </div>

      {/* --- FOOTER CTA SECTION --- */}
      <section className="bg-[#050B14] text-[#FAF7F2] py-24 px-6 md:px-12 text-center">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mx-auto flex flex-col items-center gap-8"
        >
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl leading-tight text-white">
            Not sure where your project fits?
          </h2>
          
          <p className="text-gray-300 text-lg md:text-xl leading-relaxed">
            Most people do not arrive with a neat brief that maps perfectly onto a service category. If you know the problem you are trying to solve but are not sure which of these services applies, start a conversation on our contact page. We will help you figure out the right approach.
          </p>

          <motion.div 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="mt-6"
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

export default WhatWeDo;
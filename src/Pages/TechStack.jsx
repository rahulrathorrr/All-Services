import React from 'react';
import { motion } from 'framer-motion';
import { Layout, Server, Smartphone, Database, Cloud, Wrench, CheckCircle2 } from 'lucide-react';

const TechStack = () => {
  const stackData = [
    {
      category: "Frontend",
      icon: <Layout size={28} className="text-[#0A192F]" />,
      items: [
        "HTML5, CSS3, JavaScript (ES6+) - the foundation everything else sits on",
        "React.js - component-based interfaces, suited to dynamic and interactive web applications",
        "Next.js - server-side rendering and static generation for performance and SEO",
        "Tailwind CSS - utility-first styling that keeps design consistent and maintainable",
        "Figma - design, wireframing, prototyping, and developer handoff"
      ]
    },
    {
      category: "Backend",
      icon: <Server size={28} className="text-[#0A192F]" />,
      items: [
        "Node.js with Express - lightweight, fast API development",
        "Python - scripting, automation, and data processing",
        "RESTful API architecture - for clear, maintainable service communication",
        "Basic GraphQL - for flexible data querying where appropriate"
      ]
    },
    {
      category: "Mobile",
      icon: <Smartphone size={28} className="text-[#0A192F]" />,
      items: [
        "React Native - cross-platform Android and iOS from a shared codebase",
        "Android Studio - native Android development where required"
      ]
    },
    {
      category: "Databases",
      icon: <Database size={28} className="text-[#0A192F]" />,
      items: [
        "MySQL - relational data with strong integrity requirements",
        "PostgreSQL - complex queries and high data reliability",
        "MongoDB - document-based structures with flexible schemas",
        "Firebase - real-time data sync for mobile and web applications"
      ]
    },
    {
      category: "Infrastructure and Deployment",
      icon: <Cloud size={28} className="text-[#0A192F]" />,
      items: [
        "Linux server environments (Ubuntu)",
        "Nginx - web server configuration and reverse proxying",
        "Docker - containerisation for consistent development and deployment environments",
        "SSL configuration, DNS management, domain setup",
        "Server monitoring and alerting tools"
      ]
    },
    {
      category: "Tools and Workflow",
      icon: <Wrench size={28} className="text-[#0A192F]" />,
      items: [
        "Git and GitHub - version control and collaborative code management",
        "VS Code - primary development environment",
        "Postman - API testing and documentation",
        "Notion - project documentation and internal knowledge management",
        "Trello - task tracking for smaller, faster-moving projects",
        "Google Workspace - communication, documents, scheduling"
      ]
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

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
              Our Tech Stack
            </h1>
            <p className="text-gray-600 text-lg md:text-xl leading-relaxed mt-4">
              The technologies we currently work with. We keep this page current. Every item on this list is something we understand well enough to build with, advise on, and support after delivery. We do not include things we have only read about.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="w-full lg:w-1/2 h-[250px] md:h-[350px] relative hidden lg:block"
          >
            <div className="absolute top-4 -right-4 w-full h-full border border-[#E8E1D9] -z-10"></div>
            <img 
              src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
              alt="Code and programming setup" 
              className="w-full h-full object-cover shadow-lg grayscale-[20%]"
            />
          </motion.div>
        </div>
      </section>

      {/* --- TECH STACK GRID SECTION --- */}
      <section className="py-16 px-6 md:px-12 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16"
          >
            {stackData.map((category, index) => (
              <motion.div 
                key={index} 
                variants={itemVariants}
                className="flex flex-col gap-6"
              >
                <div className="flex items-center gap-4 border-b border-[#E8E1D9] pb-4">
                  <div className="w-12 h-12 rounded-sm bg-[#FAF7F2] flex items-center justify-center flex-shrink-0">
                    {category.icon}
                  </div>
                  <h2 className="font-serif text-2xl md:text-3xl text-[#0D1B2A]">
                    {category.category}
                  </h2>
                </div>
                
                <ul className="space-y-4">
                  {category.items.map((item, i) => {
                    const [tool, desc] = item.split(' - ');
                    return (
                      <li key={i} className="flex items-start gap-3">
                        <CheckCircle2 size={18} className="text-[#0A192F] mt-1 flex-shrink-0 opacity-70" />
                        <span className="text-gray-700 text-base md:text-lg leading-relaxed">
                          {desc ? (
                            <>
                              <strong className="text-[#0A192F] font-semibold">{tool}</strong> - {desc}
                            </>
                          ) : (
                            item
                          )}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* --- HONEST NOTE SECTION (DARK THEME) --- */}
      <section className="bg-[#050B14] text-[#FAF7F2] py-24 px-6 md:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto flex flex-col gap-8 text-center md:text-left"
        >
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl leading-tight text-white">
            An honest note on this list
          </h2>
          
          <div className="space-y-6 text-gray-300 text-lg md:text-xl leading-relaxed">
            <p>
              We are a new company and we are not claiming years of production experience across every technology listed here. What we are claiming is working proficiency - enough to build with correctly, enough to make sensible architectural decisions, and enough to know where our limits are and communicate them rather than discovering them at a client's expense.
            </p>
            <p>
              This stack will grow and evolve. We will update this page when it does.
            </p>
          </div>
        </motion.div>
      </section>

    </main>
  );
};

export default TechStack;
import React from 'react';
import { motion } from 'framer-motion';
import { Clock, Tag } from 'lucide-react';

const Insights = () => {
  const articles = [
    {
      title: "The software you were sold is not always the software you need",
      category: "IT Strategy",
      readTime: "6 min read",
      image: "https://images.unsplash.com/photo-1573164713988-8665fc963095?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      content: [
        "There is a particular type of sales call that happens thousands of times a day across the IT industry. A business owner describes a problem. A salesperson or developer listens, nods, and begins outlining a solution. The solution usually involves more technology than the problem actually requires.",
        "This is not always intentional. Sometimes the person on the other side genuinely believes the complex solution is necessary. Sometimes they have built careers around a particular type of product and naturally see every problem as a nail that needs their specific hammer. And sometimes, yes, they are simply selling what generates the highest invoice.",
        "The result is the same regardless of intent: businesses end up owning and paying to maintain software that is significantly more sophisticated than their situation demands - and significantly harder to use than it should be.",
        "We have spoken with a restaurant owner who purchased an enterprise-level inventory management system for a business with twelve tables and a staff of five. A freelance designer who was sold a project management platform built for teams of thirty. A local retailer whose new e-commerce platform had features that would take them three years to grow into, implemented in a way that made the basic features harder to use than necessary.",
        "In each case, the person selling the solution was not lying. Everything they described was technically possible. The problem was that possibility and necessity are not the same thing.",
        "Before spending on any technology, the question to ask is not 'can this system do what I need?' Almost any system can do what almost any small business needs, at least partially. The better questions are: Does it do it simply? Does it require significant training? What does it cost to maintain, not just to purchase? What happens if I need to move away from it in two years? Does the person recommending this have an incentive that might not fully align with mine?",
        "The businesses that manage their technology spending well are not the ones that bought the most sophisticated tools. They are the ones that bought tools that matched the stage of their business and grew with it deliberately.",
        "The right solution is the simplest one that actually solves the problem - not the most impressive one that could theoretically solve it."
      ]
    },
    {
      title: "Why your next hire should probably understand technology, even if the role is not technical",
      category: "Business & Startups",
      readTime: "5 min read",
      image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      content: [
        "Most small businesses have a clear mental model of what a 'technical' hire looks like: a developer, a data analyst, an IT manager. Everyone else is assumed to be a non-technical person who uses the tools but does not need to understand them.",
        "This model worked reasonably well when software was simpler and business operations were more isolated from technology. It does not work well now.",
        "The reality of running a business in 2024 is that almost every operational role - sales, customer service, administration, marketing, operations - involves working with software systems, making decisions that affect data, and communicating requirements to technical people. When the people doing those jobs have no foundation in how the technology around them actually works, a specific set of problems follows predictably.",
        "Requirements get communicated poorly. 'The system should automatically do this when that happens' is not the same instruction as a clear description of the trigger, the condition, and the desired output. Developers build to what was described, which is often not what was meant.",
        "Technology decisions get made without adequate input from the people who will use the tools daily. The operations manager who will live inside a new inventory system for eight hours a day is often consulted last, if at all, about its selection.",
        "And small technical problems go unreported because staff do not know whether what they are experiencing is a bug, a configuration issue, or user error - so they work around it rather than flag it.",
        "None of this requires hiring engineers into non-technical roles. It requires hiring people who are curious about the tools around them, willing to understand the basics of how systems work, and comfortable asking technical questions when something does not make sense.",
        "That combination is worth explicitly looking for in your next hire, even if the job description has nothing to do with technology."
      ]
    },
    {
      title: "The hidden cost of a website nobody updates",
      category: "Digital Presence",
      readTime: "4 min read",
      image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      content: [
        "A static website - one that was built at a point in time and has not been meaningfully updated since - has a lifespan. That lifespan is shorter than most business owners realise.",
        "The visible problems are obvious: outdated service descriptions, old pricing, team members who no longer work at the company, a phone number that rings an old office. Any of these can cause a potential customer to question whether the business is still operating the way the site describes.",
        "The less visible problems are more significant. Security vulnerabilities accumulate in website software that is not kept current. A site running on a WordPress version from two years ago, with plugins that have not been updated, is a target - not because anyone is specifically targeting that business, but because automated bots scan for known vulnerabilities at scale and exploit them indiscriminately. The business owner who discovers their website has been redirecting visitors to an unrelated service for three weeks has typically lost far more than the cost of a maintenance contract would have been.",
        "Then there is the SEO dimension. Search engines favour regularly updated, relevant content. A site that has not changed in eighteen months sends a signal that the business is either inactive or indifferent to its online presence. Both are damaging in terms of visibility.",
        "The fix is not complex. A basic maintenance arrangement - security updates, regular backups, periodic content reviews - costs a fraction of what it costs to recover from a site compromise or rebuild a site from scratch because an old, unsupported version of something critical can no longer be updated safely.",
        "Treat your website the way you treat any operational asset. It needs regular attention to remain reliable."
      ]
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
            Insights
          </h1>
          <p className="text-gray-600 text-lg md:text-xl leading-relaxed mt-4">
            We write when we have something worth saying - patterns we keep encountering in the industry, decisions businesses get wrong repeatedly, or practical frameworks that might help someone make a better call. These are not press releases or content for its own sake.
          </p>
        </motion.div>
      </section>

      {/* --- ARTICLES SECTION --- */}
      <div className="pb-24">
        {articles.map((article, index) => {
          const isEven = index % 2 === 0;
          return (
            <section 
              key={index} 
              className={`py-20 px-6 md:px-12 ${isEven ? 'bg-white' : 'bg-[#FAF7F2]'}`}
            >
              <div className={`max-w-7xl mx-auto flex flex-col gap-12 lg:gap-20 ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-start`}>
                
                {/* Image Side */}
                <motion.div 
                  initial={{ opacity: 0, x: isEven ? -40 : 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  className="w-full lg:w-5/12 sticky top-32"
                >
                  <div className="relative h-[300px] md:h-[450px] w-full">
                    <div className={`absolute ${isEven ? '-bottom-4 -left-4' : '-bottom-4 -right-4'} w-full h-full bg-[#EAE2D6] -z-10`}></div>
                    <img 
                      src={article.image} 
                      alt={article.category} 
                      className="w-full h-full object-cover shadow-md grayscale-[20%]"
                    />
                  </div>
                </motion.div>

                {/* Content Side */}
                <motion.div 
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                  className="w-full lg:w-7/12 flex flex-col gap-8"
                >
                  <div className="flex flex-col gap-4 border-b border-[#E8E1D9] pb-6">
                    <div className="flex items-center gap-6 text-sm font-bold uppercase tracking-widest text-gray-500">
                      <span className="flex items-center gap-2"><Tag size={16} /> {article.category}</span>
                      <span className="flex items-center gap-2"><Clock size={16} /> {article.readTime}</span>
                    </div>
                    <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl leading-tight text-[#0D1B2A]">
                      {article.title}
                    </h2>
                  </div>
                  
                  <div className="space-y-6 text-gray-700 text-base md:text-lg leading-relaxed">
                    {article.content.map((para, i) => (
                      <p key={i}>{para}</p>
                    ))}
                  </div>
                </motion.div>

              </div>
            </section>
          );
        })}
      </div>

      {/* --- FOOTER / PHILOSOPHY SECTION --- */}
      <section className="bg-[#0A192F] text-[#FAF7F2] py-24 px-6 md:px-12 text-center border-t border-gray-800">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mx-auto flex flex-col items-center gap-8"
        >
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl leading-tight text-white">
            We write about what we actually encounter.
          </h2>
          
          <p className="text-gray-300 text-lg md:text-xl leading-relaxed">
            No content calendars, no topics chosen for search volume. When something comes up repeatedly in client conversations or in our own work that seems worth thinking through in writing, we put it here. New pieces go up every few weeks.
          </p>
        </motion.div>
      </section>

    </main>
  );
};

export default Insights;
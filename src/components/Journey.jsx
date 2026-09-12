import { motion } from 'framer-motion';

const Journey = () => {
  const timeline = [
    {
      title: "Programming Foundations",
      description: "Learned programming fundamentals through C, Java and C#.",
      year: "Start"
    },
    {
      title: "Database Development",
      description: "Worked with SQL Server and MySQL and learned database concepts.",
      year: "Phase 1"
    },
    {
      title: "Web Development",
      description: "Explored frontend and backend development.",
      year: "Phase 2"
    },
    {
      title: "Full-Stack Development",
      description: "Started building complete applications using React, Node.js, Express and databases.",
      year: "Phase 3"
    },
    {
      title: "AI Integration",
      description: "Started exploring AI-powered application development and API integration.",
      year: "Phase 4"
    },
    {
      title: "Real-World Projects",
      description: "Built RAGGUARD as a practical safety-focused full-stack application.",
      year: "Current",
      highlight: true
    }
  ];

  return (
    <section id="journey" className="py-24 relative">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">My Journey <span className="text-gradient">So Far</span></h2>
          <p className="text-gray-400 text-lg">A continuous path of learning, building, and solving problems.</p>
        </div>

        <div className="max-w-4xl mx-auto relative">
          {/* Vertical Line */}
          <div className="absolute left-4 md:left-1/2 md:-ml-[1px] top-0 bottom-0 w-[2px] bg-white/10"></div>

          <div className="space-y-12">
            {timeline.map((item, index) => {
              const isEven = index % 2 === 0;
              return (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className={`relative flex flex-col md:flex-row items-start ${isEven ? 'md:flex-row-reverse' : ''}`}
                >
                  {/* Dot */}
                  <div className="absolute left-4 md:left-1/2 w-4 h-4 rounded-full bg-dark-900 border-4 border-primary-500 transform -translate-x-1.5 md:-translate-x-2 mt-1.5 z-10 shadow-[0_0_15px_rgba(139,92,246,0.5)]"></div>
                  
                  {/* Content Box */}
                  <div className={`ml-12 md:ml-0 md:w-1/2 ${isEven ? 'md:pl-12' : 'md:pr-12'}`}>
                    <div className={`glass-card p-6 rounded-2xl border-white/5 relative ${item.highlight ? 'ring-1 ring-primary-500/50 bg-primary-500/5' : ''}`}>
                      <span className="text-primary-400 font-semibold text-sm mb-2 block">{item.year}</span>
                      <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                      <p className="text-gray-400">{item.description}</p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Journey;

import { motion } from 'framer-motion';
import { skills } from '../data/skills';

const Skills = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <section id="skills" className="py-24 relative bg-dark-800/30">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">My Development <span className="text-gradient">Toolkit</span></h2>
          <p className="text-gray-400 text-lg">Technologies and tools I use to bring ideas to life.</p>
        </div>

        <motion.div 
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {skills.map((category, index) => (
            <motion.div key={index} variants={itemVariants} className="glass-card rounded-2xl p-6 border-white/5">
              <h3 className="text-xl font-semibold mb-6 text-white pb-2 border-b border-white/10">
                {category.category}
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {category.items.map((skill, skillIndex) => {
                  const Icon = skill.icon;
                  return (
                    <div key={skillIndex} className="flex flex-col items-center p-3 rounded-xl hover:bg-white/5 transition-colors cursor-default">
                      <Icon className={`text-3xl mb-3 ${skill.color}`} />
                      <span className="text-sm text-gray-300 font-medium text-center">{skill.name}</span>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;

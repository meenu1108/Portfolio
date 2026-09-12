import { motion } from 'framer-motion';
import { services } from '../data/services';

const Services = () => {
  return (
    <section id="services" className="py-24 relative">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">What I Can <span className="text-gradient">Build For You</span></h2>
            <p className="text-gray-400 text-lg">Freelance services tailored to bring your digital ideas to life.</p>
          </div>
          <a href="#contact" className="px-6 py-2.5 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 text-white font-medium transition-colors shrink-0">
            Start a Project
          </a>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div 
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-card p-8 rounded-2xl group relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-primary-500/10 rounded-full blur-2xl group-hover:bg-primary-500/20 transition-all duration-500"></div>
              
              <div className="text-5xl font-black text-white/5 mb-6 group-hover:text-primary-500/10 transition-colors duration-500">
                {service.id}
              </div>
              <h3 className="text-xl font-bold text-white mb-4 group-hover:text-primary-400 transition-colors duration-300">
                {service.title}
              </h3>
              <p className="text-gray-400 leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-16 text-center">
          <div className="inline-block p-[1px] rounded-full bg-gradient-to-r from-primary-500/50 to-accent-500/50">
            <div className="px-8 py-4 bg-dark-900 rounded-full flex items-center space-x-3">
              <span className="text-white font-medium">Have an idea? Let's build it.</span>
              <a href="#contact" className="text-primary-400 font-bold hover:text-primary-300 transition-colors">Start a Conversation →</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;

import { motion } from 'framer-motion';
import { HiOutlineLightBulb, HiOutlineCode, HiOutlineGlobeAlt, HiOutlineBookOpen } from 'react-icons/hi';

const WhyWorkWithMe = () => {
  const reasons = [
    {
      icon: HiOutlineLightBulb,
      title: "Problem Solving",
      description: "I focus on understanding the problem before building the solution."
    },
    {
      icon: HiOutlineCode,
      title: "Full-Stack Thinking",
      description: "I can work across frontend, backend and database layers."
    },
    {
      icon: HiOutlineGlobeAlt,
      title: "Real-World Focus",
      description: "I enjoy creating applications that solve practical problems."
    },
    {
      icon: HiOutlineBookOpen,
      title: "Continuous Learning",
      description: "As a Computer Science student, I'm continuously learning and experimenting with new technologies."
    }
  ];

  return (
    <section className="py-24 relative">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Why <span className="text-gradient">Work With Me?</span></h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-24">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="glass-card p-6 rounded-2xl border-t-2 border-t-primary-500/50 hover:bg-dark-800/80 transition-colors"
              >
                <div className="w-12 h-12 bg-primary-500/10 rounded-xl flex items-center justify-center mb-6 text-primary-400">
                  <Icon size={24} />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{reason.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{reason.description}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Freelancer CTA */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative rounded-3xl overflow-hidden glass p-10 md:p-16 text-center border border-primary-500/30"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-primary-500/10 to-accent-500/10 mix-blend-overlay"></div>
          
          <div className="relative z-10 max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Have an Idea? <span className="text-primary-400">Let's Build It.</span></h2>
            <p className="text-lg text-gray-300 mb-10 leading-relaxed">
              Whether you need a responsive website, a custom web application, a dashboard or an AI-powered solution, I'm interested in turning your idea into a working product.
            </p>
            
            <div className="flex flex-wrap justify-center gap-4 mb-6">
              <a href="#contact" className="px-8 py-3.5 rounded-full bg-primary-500 text-white font-medium hover:bg-primary-600 transition-colors shadow-lg shadow-primary-500/25">
                Start a Conversation
              </a>
              <a href="#projects" className="px-8 py-3.5 rounded-full bg-white/10 text-white font-medium hover:bg-white/20 transition-colors border border-white/10">
                View My Projects
              </a>
            </div>
            
            <p className="text-sm text-primary-300 font-medium tracking-wide uppercase">
              Available for freelance projects and collaborations.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default WhyWorkWithMe;

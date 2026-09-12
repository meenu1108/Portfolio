import { motion, AnimatePresence } from 'framer-motion';
import { HiX } from 'react-icons/hi';
import { FaGithub, FaExternalLinkAlt, FaTimes } from 'react-icons/fa';

const ProjectDetails = ({ project, onClose }) => {
  if (!project) return null;

  return (
    <AnimatePresence>
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 md:p-12"
      >
        <div className="absolute inset-0 bg-dark-900/90 backdrop-blur-md" onClick={onClose}></div>
        
        <motion.div 
          initial={{ y: 50, opacity: 0, scale: 0.95 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          exit={{ y: 50, opacity: 0, scale: 0.95 }}
          transition={{ type: "spring", bounce: 0, duration: 0.4 }}
          className="relative w-full max-w-5xl max-h-[90vh] bg-dark-800 rounded-3xl shadow-2xl border border-white/10 overflow-hidden flex flex-col z-10"
        >
          {/* Header */}
          <div className="sticky top-0 z-20 flex justify-between items-center p-6 border-b border-white/10 bg-dark-800/80 backdrop-blur-md">
            <div>
              <span className="text-primary-400 text-sm font-semibold uppercase tracking-wider">{project.category}</span>
              <h2 className="text-2xl font-bold text-white mt-1">{project.title}</h2>
            </div>
            <button 
              onClick={onClose}
              className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
            >
              <HiX size={24} />
            </button>
          </div>

          {/* Content Scrollable Area */}
          <div className="overflow-y-auto p-6 md:p-10 custom-scrollbar">
            
            <div className="rounded-2xl overflow-hidden mb-10 border border-white/5">
              <img src={project.image} alt={project.title} className="w-full object-cover max-h-[400px]" />
            </div>

            <div className="grid md:grid-cols-3 gap-10">
              {/* Main Content */}
              <div className="md:col-span-2 space-y-8">
                <section>
                  <h3 className="text-xl font-bold text-white mb-3">The Problem</h3>
                  <p className="text-gray-400 leading-relaxed">{project.problem}</p>
                </section>

                <section>
                  <h3 className="text-xl font-bold text-white mb-3">The Solution</h3>
                  <p className="text-gray-400 leading-relaxed">{project.solution}</p>
                </section>
                
                {project.challenge && (
                  <section>
                    <h3 className="text-xl font-bold text-white mb-3">Key Challenge</h3>
                    <p className="text-gray-400 leading-relaxed">{project.challenge}</p>
                  </section>
                )}

                {project.features && (
                  <section>
                    <h3 className="text-xl font-bold text-white mb-4">Key Features</h3>
                    <ul className="grid sm:grid-cols-2 gap-3">
                      {project.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start space-x-2 text-gray-300">
                          <span className="text-primary-500 mt-1">•</span>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </section>
                )}
                
                {project.outcome && (
                  <section>
                    <h3 className="text-xl font-bold text-white mb-3">Outcome</h3>
                    <p className="text-gray-400 leading-relaxed">{project.outcome}</p>
                  </section>
                )}
              </div>

              {/* Sidebar info */}
              <div className="space-y-8">
                <div className="p-6 rounded-2xl glass-card border-white/5">
                  <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-2">My Role</h4>
                  <p className="text-white font-medium">{project.role || 'Developer'}</p>
                </div>

                {project.architecture && (
                  <div className="p-6 rounded-2xl glass-card border-white/5">
                    <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4">Architecture</h4>
                    <div className="space-y-4">
                      {Object.entries(project.architecture).map(([key, value]) => (
                        <div key={key}>
                          <span className="block text-xs text-primary-400 uppercase font-medium mb-1">{key}</span>
                          <span className="block text-sm text-gray-300">{value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="space-y-3">
                  {project.github && (
                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center space-x-2 w-full py-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 text-white font-medium transition-colors">
                      <FaGithub /> <span>View Source Code</span>
                    </a>
                  )}
                  {project.liveDemo && (
                    <a href={project.liveDemo} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center space-x-2 w-full py-3 rounded-xl bg-gradient-primary text-white font-medium hover:opacity-90 transition-opacity shadow-lg shadow-primary-500/20">
                      <FaExternalLinkAlt size={14} /> <span>Live Demo</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default ProjectDetails;

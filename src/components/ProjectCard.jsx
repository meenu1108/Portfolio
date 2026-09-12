import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt, FaArrowRight } from 'react-icons/fa';

const ProjectCard = ({ project, onClick }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6 }}
      className={`glass-card rounded-3xl overflow-hidden group flex flex-col ${project.featured ? 'md:flex-row md:col-span-2 lg:col-span-3' : 'col-span-1'}`}
    >
      <div className={`relative overflow-hidden ${project.featured ? 'md:w-1/2' : 'w-full aspect-video'}`}>
        <img 
          src={project.image} 
          alt={project.title} 
          className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-dark-900/20 group-hover:bg-transparent transition-colors duration-500"></div>
        <div className="absolute top-4 left-4">
          <span className="px-3 py-1 bg-dark-900/80 backdrop-blur-md rounded-full text-xs font-semibold text-primary-400 border border-primary-500/20">
            {project.category}
          </span>
        </div>
      </div>

      <div className={`p-8 flex flex-col justify-center ${project.featured ? 'md:w-1/2' : 'w-full'}`}>
        <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-primary-400 transition-colors">
          {project.title}
        </h3>
        
        <p className="text-gray-400 mb-6 flex-grow">
          {project.shortDescription}
        </p>

        <div className="flex flex-wrap gap-2 mb-8">
          {project.technologies.slice(0, 5).map((tech, idx) => (
            <span key={idx} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs text-gray-300">
              {tech}
            </span>
          ))}
          {project.technologies.length > 5 && (
            <span className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs text-gray-500">
              +{project.technologies.length - 5}
            </span>
          )}
        </div>

        <div className="flex items-center gap-4 mt-auto pt-4 border-t border-white/5">
          <button 
            onClick={() => onClick(project)}
            className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-primary-500/10 hover:bg-primary-500/20 text-primary-400 rounded-xl transition-colors font-medium text-sm"
          >
            View Case Study <FaArrowRight size={12} />
          </button>
          
          <div className="flex gap-2">
            {project.github && (
              <a href={project.github} target="_blank" rel="noopener noreferrer" className="p-2.5 bg-white/5 hover:bg-white/10 rounded-xl text-gray-300 hover:text-white transition-colors" title="View Source">
                <FaGithub size={18} />
              </a>
            )}
            {project.liveDemo && (
              <a href={project.liveDemo} target="_blank" rel="noopener noreferrer" className="p-2.5 bg-white/5 hover:bg-white/10 rounded-xl text-gray-300 hover:text-white transition-colors" title="Live Demo">
                <FaExternalLinkAlt size={16} />
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectCard;

import { useState } from 'react';
import { motion } from 'framer-motion';
import { projects } from '../data/projects';
import ProjectCard from './ProjectCard';
import ProjectDetails from '../pages/ProjectDetails';

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  const handleOpenProject = (project) => {
    setSelectedProject(project);
    document.body.style.overflow = 'hidden';
  };

  const handleCloseProject = () => {
    setSelectedProject(null);
    document.body.style.overflow = 'auto';
  };

  return (
    <section id="projects" className="py-24 relative bg-dark-800/30">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Projects That <span className="text-gradient">Solve Real Problems</span></h2>
          <p className="text-gray-400 text-lg">A selection of my recent work focusing on practical solutions and modern technologies.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <ProjectCard 
              key={project.id} 
              project={project} 
              onClick={handleOpenProject} 
            />
          ))}
        </div>
      </div>

      {selectedProject && (
        <ProjectDetails project={selectedProject} onClose={handleCloseProject} />
      )}
    </section>
  );
};

export default Projects;

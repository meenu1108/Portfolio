import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="py-12 border-t border-white/5 bg-dark-900">
      <div className="container mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-6">
        
        <div className="text-center md:text-left">
          <a href="#home" className="text-xl font-bold text-white block mb-2">
            Meenakshi RS<span className="text-primary-500">.</span>
          </a>
          <p className="text-sm text-gray-500">
            Full-Stack Developer • Freelancer • Computer Science Student
          </p>
        </div>

        <div className="flex space-x-6 text-sm font-medium text-gray-400">
          <a href="#home" className="hover:text-primary-400 transition-colors">Home</a>
          <a href="#about" className="hover:text-primary-400 transition-colors">About</a>
          <a href="#skills" className="hover:text-primary-400 transition-colors">Skills</a>
          <a href="#projects" className="hover:text-primary-400 transition-colors">Projects</a>
        </div>

        <div className="flex space-x-4">
          <a href="https://github.com/placeholder" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-white transition-colors p-2">
            <FaGithub size={20} />
          </a>
          <a href="https://linkedin.com/in/placeholder" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-white transition-colors p-2">
            <FaLinkedin size={20} />
          </a>
          <a href="mailto:placeholder@email.com" className="text-gray-500 hover:text-white transition-colors p-2">
            <FaEnvelope size={20} />
          </a>
        </div>

      </div>
      <div className="container mx-auto px-6 md:px-12 mt-8 pt-8 border-t border-white/5 text-center text-xs text-gray-600">
        &copy; {new Date().getFullYear()} Meenakshi RS. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;

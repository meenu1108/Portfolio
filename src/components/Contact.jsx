import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: '',
    message: ''
  });
  const [status, setStatus] = useState('idle'); // idle, loading, success, error

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('loading');
    
    // Mock submission for frontend-only state
    setTimeout(() => {
      setStatus('success');
      setFormData({ name: '', email: '', projectType: '', message: '' });
      
      // Reset status after a few seconds
      setTimeout(() => setStatus('idle'), 5000);
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 relative bg-dark-900">
      <div className="container mx-auto px-6 md:px-12">
        
        <div className="grid lg:grid-cols-2 gap-16">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col justify-center"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Let's <span className="text-gradient">Connect</span></h2>
            <p className="text-gray-400 text-lg mb-10 max-w-md">
              Looking to build something great together? Drop me a message and I'll get back to you as soon as possible.
            </p>

            <div className="space-y-6 mb-12">
              <a href="mailto:placeholder@email.com" className="flex items-center space-x-4 group">
                <div className="w-12 h-12 rounded-full glass-card flex items-center justify-center text-primary-400 group-hover:bg-primary-500/20 transition-colors">
                  <FaEnvelope size={20} />
                </div>
                <div>
                  <span className="block text-sm text-gray-500">Email</span>
                  <span className="text-white group-hover:text-primary-300 transition-colors">hello@meenakshi.dev</span>
                </div>
              </a>
              <a href="https://github.com/placeholder" target="_blank" rel="noopener noreferrer" className="flex items-center space-x-4 group">
                <div className="w-12 h-12 rounded-full glass-card flex items-center justify-center text-white group-hover:bg-white/20 transition-colors">
                  <FaGithub size={20} />
                </div>
                <div>
                  <span className="block text-sm text-gray-500">GitHub</span>
                  <span className="text-white group-hover:text-gray-300 transition-colors">github.com/meenakshi</span>
                </div>
              </a>
              <a href="https://linkedin.com/in/placeholder" target="_blank" rel="noopener noreferrer" className="flex items-center space-x-4 group">
                <div className="w-12 h-12 rounded-full glass-card flex items-center justify-center text-blue-500 group-hover:bg-blue-500/20 transition-colors">
                  <FaLinkedin size={20} />
                </div>
                <div>
                  <span className="block text-sm text-gray-500">LinkedIn</span>
                  <span className="text-white group-hover:text-blue-400 transition-colors">linkedin.com/in/meenakshi</span>
                </div>
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <form onSubmit={handleSubmit} className="glass-card p-8 md:p-10 rounded-3xl border-white/5 shadow-2xl relative overflow-hidden">
              {/* Form glowing background */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary-500/10 rounded-full blur-3xl -z-10 transform translate-x-1/2 -translate-y-1/2"></div>
              
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-400 mb-2">Name</label>
                  <input 
                    type="text" 
                    id="name" 
                    name="name" 
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full bg-dark-900/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-colors"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-400 mb-2">Email</label>
                  <input 
                    type="email" 
                    id="email" 
                    name="email" 
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full bg-dark-900/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-colors"
                    placeholder="john@example.com"
                  />
                </div>
              </div>

              <div className="mb-6">
                <label htmlFor="projectType" className="block text-sm font-medium text-gray-400 mb-2">Project Type</label>
                <select 
                  id="projectType" 
                  name="projectType" 
                  value={formData.projectType}
                  onChange={handleChange}
                  className="w-full bg-dark-900/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-colors appearance-none"
                >
                  <option value="" disabled className="text-gray-500">Select an option...</option>
                  <option value="web">Web Application</option>
                  <option value="freelance">Freelance Website</option>
                  <option value="collaboration">Collaboration</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div className="mb-8">
                <label htmlFor="message" className="block text-sm font-medium text-gray-400 mb-2">Message</label>
                <textarea 
                  id="message" 
                  name="message" 
                  rows="4" 
                  required
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full bg-dark-900/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-colors resize-none"
                  placeholder="Tell me about your project..."
                ></textarea>
              </div>

              <button 
                type="submit" 
                disabled={status === 'loading'}
                className="w-full py-4 rounded-xl bg-gradient-primary text-white font-bold tracking-wide hover:opacity-90 transition-opacity disabled:opacity-50 relative overflow-hidden"
              >
                {status === 'loading' ? (
                  <span className="flex items-center justify-center">
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Sending...
                  </span>
                ) : (
                  'Send Message'
                )}
              </button>
              
              {status === 'success' && (
                <div className="mt-4 p-3 rounded-lg bg-green-500/20 border border-green-500/30 text-green-400 text-sm text-center">
                  Message sent successfully! I'll be in touch soon.
                </div>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

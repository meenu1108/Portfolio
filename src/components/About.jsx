import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-gradient-primary rounded-3xl blur-2xl opacity-20"></div>
            <div className="relative rounded-3xl overflow-hidden glass-card aspect-[4/5] max-h-[600px]">
              {/* Using the user's actual image */}
              <img 
                src="/Meenu.png" 
                alt="Meenakshi RS" 
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.src = "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=2072&auto=format&fit=crop"; // Fallback professional laptop image
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-transparent to-transparent"></div>
              <div className="absolute bottom-6 left-6 right-6">
                <h3 className="text-xl font-bold text-white">Meenakshi RS</h3>
                <p className="text-primary-400">Full-Stack Developer</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              A Student Who Builds Like a <span className="text-gradient">Developer.</span>
            </h2>
            
            <div className="space-y-6 text-gray-400 leading-relaxed text-lg">
              <p>
                I'm Meenakshi RS, a B.Sc Computer Science student passionate about software development and real-world problem solving.
              </p>
              <p>
                My journey started with programming fundamentals and gradually expanded into full-stack development. I enjoy working across the frontend, backend and database layers to turn ideas into complete applications.
              </p>
              <p>
                I have explored technologies including React, Node.js, Express.js, MySQL, Java, C, C#, ASP.NET MVC and SQL Server. I'm especially interested in building applications that are not only visually appealing but also useful, functional and scalable.
              </p>
              
              <div className="p-4 glass rounded-xl border-l-4 border-l-primary-500 mt-8">
                <p className="text-white font-medium">
                  Currently open to freelance opportunities, collaborations and developer opportunities.
                </p>
              </div>
              
              <div className="pt-6">
                <a href="#contact" className="inline-flex items-center space-x-2 text-primary-400 font-semibold hover:text-primary-300 transition-colors">
                  <span>Let's talk about your next project</span>
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </a>
              </div>
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
};

export default About;

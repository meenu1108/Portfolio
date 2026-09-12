import { motion } from 'framer-motion';

const Education = () => {
  return (
    <section className="py-24 relative bg-dark-800/30">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-2 gap-12">
          
          {/* Education */}
          <div>
            <h2 className="text-3xl font-bold mb-8 text-white">Education</h2>
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass-card p-8 rounded-2xl border-l-4 border-l-primary-500"
            >
              <h3 className="text-2xl font-bold text-white mb-2">B.Sc Computer Science</h3>
              <p className="text-primary-400 font-medium mb-4">Computer Science</p>
              <div className="inline-block px-3 py-1 rounded-full bg-white/5 text-sm text-gray-400 border border-white/10">
                Currently pursuing
              </div>
            </motion.div>
          </div>

          {/* Continuous Learning (Certifications) */}
          <div>
            <h2 className="text-3xl font-bold mb-8 text-white">Continuous Learning</h2>
            <div className="space-y-6">
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="glass-card p-6 rounded-2xl border border-white/5"
              >
                {/* Editable Placeholder for Courses/Certificates */}
                <h3 className="text-lg font-bold text-white mb-1">[Course / Certificate Name]</h3>
                <p className="text-accent-400 text-sm mb-3">[Platform / Issuer]</p>
                <div className="flex flex-wrap gap-2 mb-3">
                  <span className="px-2 py-1 bg-white/5 rounded text-xs text-gray-400">[Skill 1]</span>
                  <span className="px-2 py-1 bg-white/5 rounded text-xs text-gray-400">[Skill 2]</span>
                </div>
                <div className="text-xs text-gray-500">[Completion Status / Date]</div>
              </motion.div>
              
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="glass-card p-6 rounded-2xl border border-white/5 opacity-70"
              >
                <p className="text-gray-400 italic text-sm text-center">More certifications will be added as I continue exploring new technologies.</p>
              </motion.div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Education;

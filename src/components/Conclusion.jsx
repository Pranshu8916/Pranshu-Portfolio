import React from 'react';
import { motion } from 'framer-motion';

const Conclusion = () => {
  return (
    <section id="conclusion" className="py-20 relative z-10 bg-slate-900/50">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500">Conclusion & Self-Assessment</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full"></div>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative group"
          >
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
            <div className="relative glass p-8 md:p-12 rounded-xl text-center">
              <p className="text-gray-300 text-lg leading-relaxed mb-6">
                Reflecting on my journey so far, my passion for technology has been driven by an insatiable curiosity and a constant desire to learn. Starting from foundational concepts in computer science to diving deep into Data Structures and Algorithms, I have always strived for excellence. My problem-solving skills have not only helped me achieve high ratings on coding platforms but have also shaped my mindset to approach real-world software engineering challenges logically and efficiently.
              </p>
              <p className="text-gray-300 text-lg leading-relaxed">
                As a fast learner and a dedicated team player, I continually seek opportunities to build impactful solutions and contribute meaningfully to the tech community. I believe that my strong academic background, coupled with practical project experience and an unyielding work ethic, makes me well-prepared to take on challenging roles and grow as an exceptional software engineer in the ever-evolving tech industry.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Conclusion;

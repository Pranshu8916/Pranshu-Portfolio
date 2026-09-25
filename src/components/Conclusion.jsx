import React from 'react';
import { motion } from 'framer-motion';

const Conclusion = () => {
  return (
    <section id="conclusion" className="py-20 bg-[#0A0B0E] relative">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <span className="text-xs font-extrabold uppercase tracking-widest text-slate-300 bg-slate-800 px-3.5 py-1.5 rounded-full border border-slate-700">
            Reflection & Vision
          </span>
          <h2 className="text-3xl md:text-5xl font-black text-white mt-3 mb-4">
            Conclusion & Self-Assessment
          </h2>
          <div className="w-16 h-1 bg-slate-600 mx-auto rounded-full"></div>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="bg-[#14161C] border border-slate-700/80 p-8 md:p-12 rounded-3xl shadow-lg relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-slate-700 via-gray-500 to-slate-800"></div>

            <p className="text-slate-300 text-base md:text-lg leading-relaxed mb-6">
              Reflecting on my journey so far, my passion for technology has been driven by an insatiable curiosity and a constant desire to learn. Starting from foundational concepts in computer science to diving deep into Data Structures and Algorithms, I have always strived for excellence. My problem-solving skills have not only helped me achieve high ratings on coding platforms but have also shaped my mindset to approach real-world software engineering challenges logically and efficiently.
            </p>
            <p className="text-slate-300 text-base md:text-lg leading-relaxed font-medium">
              As a fast learner and a dedicated team player, I continually seek opportunities to build impactful solutions and contribute meaningfully to the tech community. I believe that my strong academic background, coupled with practical project experience and an unyielding work ethic, makes me well-prepared to take on challenging roles and grow as an exceptional software engineer in the ever-evolving tech industry.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Conclusion;

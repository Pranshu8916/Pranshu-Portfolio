import React from 'react';
import { motion } from 'framer-motion';
import { FaGraduationCap } from 'react-icons/fa';

const educationData = [
  {
    institution: 'Pandit Deendayal Energy University (PDEU)',
    degree: 'B.Tech in Computer Engineering',
    duration: '2024 – 2028',
    location: 'Gandhinagar, Gujarat',
    score: 'CPI: 9.25 / 10',
    description: 'Specializing in Computer Engineering core concepts including Data Structures & Algorithms (DSA), OOP, Operating Systems (OS), Computer Networks (CN), and AI/ML.'
  }
];

const Education = () => {
  return (
    <section id="education" className="py-12 bg-[#F8FBFF] relative">
      <div className="container mx-auto px-6 md:px-12">
        <div className="max-w-3xl mx-auto">
          {educationData.map((edu, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-white border border-[#D9ECFF] p-8 rounded-2xl shadow-xs hover:border-[#9BC8FF] transition-all duration-300 relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#3B78C8] via-[#9BC8FF] to-[#1A2340]"></div>

              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <div className="flex items-center space-x-3">
                  <div className="p-3 bg-[#D9ECFF] text-[#1A2340] rounded-xl border border-[#9BC8FF]">
                    <FaGraduationCap size={22} />
                  </div>
                  <div>
                    <h3 className="text-2xl font-black text-[#1A2340]">{edu.institution}</h3>
                    <p className="text-xs font-bold text-[#3B78C8] uppercase tracking-wider">{edu.location}</p>
                  </div>
                </div>

                <div className="flex flex-col items-end">
                  <span className="text-xs font-extrabold text-[#1A2340] bg-[#D9ECFF] px-3 py-1 rounded-full border border-[#9BC8FF] uppercase tracking-wider mb-1">
                    {edu.duration}
                  </span>
                  <span className="text-sm font-black text-white bg-[#3B78C8] px-3 py-1 rounded-full border border-[#3B78C8]">
                    {edu.score}
                  </span>
                </div>
              </div>

              <h4 className="text-lg font-bold text-[#1A2340] mb-3">{edu.degree}</h4>
              <p className="text-[#1A2340]/80 text-sm leading-relaxed font-medium">
                {edu.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;

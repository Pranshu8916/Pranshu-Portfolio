import React from 'react';
import { motion } from 'framer-motion';

const statsData = [
  { label: 'DSA PROBLEMS', value: '800+' },
  { label: 'LEETCODE RATING', value: '1680' },
  { label: 'CODECHEF RATING', value: '1813' },
  { label: 'CPI (PDEU)', value: '9.25/10' },
];

const About = () => {
  return (
    <section id="about" className="py-20 bg-[#F8FBFF] border-y border-[#D9ECFF] relative">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="text-xs font-extrabold uppercase tracking-widest text-[#1A2340] bg-[#D9ECFF] px-3.5 py-1.5 rounded-full border border-[#9BC8FF]">
            Background & Metrics
          </span>
          <h2 className="text-3xl md:text-5xl font-black text-[#1A2340] mt-3 mb-4">
            About Me
          </h2>
          <div className="w-16 h-1 bg-[#3B78C8] mx-auto rounded-full"></div>
        </motion.div>

        <div className="flex flex-col lg:flex-row items-stretch gap-12 lg:gap-16">
          
          {/* Editorial Narrative */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="w-full lg:w-3/5 flex flex-col justify-between"
          >
            <div className="bg-white border border-[#D9ECFF] p-8 md:p-10 rounded-2xl shadow-xs h-full flex flex-col justify-center">
              <p className="text-[#1A2340]/90 text-base md:text-lg leading-relaxed mb-6 font-medium">
                I am a Computer Engineering student at <strong className="text-[#1A2340] font-black">Pandit Deendayal Energy University (PDEU)</strong> pursuing my B.Tech (2024–2028) with an academic CPI of <strong className="text-[#3B78C8] font-black">9.25 / 10</strong>. I specialize in Data Structures & Algorithms, AI/ML & Forensics, and Full-Stack Web Technologies.
              </p>
              <p className="text-[#1A2340]/90 text-base md:text-lg leading-relaxed mb-6 font-medium">
                My core strength lies in algorithmic problem-solving and computer science fundamentals. Solved over <strong className="text-[#1A2340] font-black">800+ DSA problems</strong> across major competitive platforms, achieving a LeetCode rating of <strong className="text-[#3B78C8] font-black">1680</strong> and CodeChef 4-Star (<strong className="text-[#3B78C8] font-black">1813</strong>).
              </p>
              <p className="text-[#1A2340]/90 text-base md:text-lg leading-relaxed font-medium">
                Beyond competitive programming, I have hands-on experience building AI-driven security systems (Trinetra), interactive algorithms visualizers, and civic data management systems. I actively contribute as a Doubt Solver in Codeforces and local coding communities, helping peers understand complex data structures and debugging logic.
              </p>
            </div>
          </motion.div>

          {/* Minimalist Metrics Grid */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="w-full lg:w-2/5 flex items-center"
          >
            <div className="grid grid-cols-2 gap-4 w-full">
              {statsData.map((stat, idx) => (
                <div 
                  key={idx} 
                  className="bg-white border border-[#D9ECFF] p-6 rounded-2xl shadow-xs hover:border-[#9BC8FF] hover:shadow-md transition-all duration-300 flex flex-col items-center justify-center text-center group"
                >
                  <h3 className="text-2xl md:text-3xl font-black text-[#1A2340] mb-1 group-hover:scale-105 transition-transform group-hover:text-[#3B78C8]">
                    {stat.value}
                  </h3>
                  <p className="text-[#3B78C8] font-bold text-xs uppercase tracking-wider">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;

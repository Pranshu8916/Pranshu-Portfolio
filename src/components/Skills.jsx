import React from 'react';
import { motion } from 'framer-motion';

const skillsData = [
  { 
    category: 'Programming Languages', 
    items: [
      { name: 'C++', level: 90 },
      { name: 'C', level: 85 },
      { name: 'Python', level: 85 },
      { name: 'JavaScript', level: 80 },
    ]
  },
  { 
    category: 'Core Computer Science', 
    items: [
      { name: 'Data Structures & Algorithms (DSA)', level: 95 },
      { name: 'Object-Oriented Programming (OOP)', level: 85 },
      { name: 'Operating Systems (OS) & Networks', level: 80 },
    ]
  },
  { 
    category: 'AI/ML & Web Technologies', 
    items: [
      { name: 'Next.js & ReactJS', level: 80 },
      { name: 'NodeJS & FastAPI', level: 75 },
      { name: 'HTML5, CSS3 & Tailwind CSS', level: 85 },
      { name: 'PyTorch, OpenCV & FaceNet', level: 75 },
    ]
  },
  { 
    category: 'Databases & Tools', 
    items: [
      { name: 'MongoDB', level: 75 },
      { name: 'Git & GitHub', level: 85 },
      { name: 'Vercel & VS Code', level: 85 },
    ]
  },
];

const SkillBar = ({ name, level }) => {
  return (
    <div className="mb-5 last:mb-0">
      <div className="flex justify-between items-center mb-1.5">
        <span className="text-[#1A2340] font-bold text-sm">{name}</span>
        <span className="text-[#1A2340] font-bold text-xs bg-[#D9ECFF] px-2.5 py-0.5 rounded border border-[#9BC8FF]">{level}%</span>
      </div>
      <div className="w-full bg-[#D9ECFF] rounded-full h-2.5 overflow-hidden border border-[#9BC8FF]/60">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="h-full rounded-full bg-[#3B78C8]"
        ></motion.div>
      </div>
    </div>
  );
};

const Skills = () => {
  return (
    <section id="skills" className="py-12 bg-[#F8FBFF] relative">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {skillsData.map((skillGroup, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-white border border-[#D9ECFF] p-7 sm:p-8 rounded-2xl shadow-xs hover:border-[#9BC8FF] transition-all duration-300"
            >
              <h3 className="text-lg font-black text-[#1A2340] mb-6 pb-3 border-b border-[#D9ECFF] flex items-center justify-between">
                <span>{skillGroup.category}</span>
                <span className="w-2.5 h-2.5 rounded-full bg-[#3B78C8]"></span>
              </h3>
              <div>
                {skillGroup.items.map((skill, i) => (
                  <SkillBar key={i} name={skill.name} level={skill.level} />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;

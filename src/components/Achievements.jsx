import React from 'react';
import { motion } from 'framer-motion';
import { FaTrophy, FaMedal, FaUsers, FaArrowRight } from 'react-icons/fa';

const achievements = [
  {
    icon: <FaMedal className="text-[#3B78C8] text-2xl" />,
    title: 'Global Standings',
    description: 'Secured a Global Rank of 241 and Country Rank of 232 out of thousands of participants in competitive CodeChef DSA challenges.',
    badge: 'Global Rank #241'
  },
  {
    icon: <FaTrophy className="text-[#3B78C8] text-2xl" />,
    title: 'Hackathons',
    description: 'Participated in Smart India Hackathon (SIH) & HACKOUT’25 (DA-IICT), rapidly prototyping software solutions under strict 48-hour constraints.',
    link: '/hackout-certificate.jpg',
    badge: 'SIH & HACKOUT'
  },
  {
    icon: <FaUsers className="text-[#3B78C8] text-2xl" />,
    title: 'Community Doubt Solver',
    description: 'Actively contributed as a Doubt Solver in Codeforces and local coding communities, mentoring peers in data structures and debugging logic.',
    badge: 'Mentorship'
  }
];

const Achievements = () => {
  return (
    <section id="achievements" className="py-20 bg-[#F8FBFF] relative">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="text-xs font-extrabold uppercase tracking-widest text-[#3B78C8] bg-[#D9ECFF] px-3.5 py-1.5 rounded-full border border-[#9BC8FF]">
            Honors & Accomplishments
          </span>
          <h2 className="text-3xl md:text-5xl font-black text-[#1A2340] mt-3 mb-4">
            Achievements
          </h2>
          <div className="w-16 h-1 bg-[#3B78C8] mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {achievements.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-white border border-[#9BC8FF]/60 p-6 sm:p-7 rounded-2xl shadow-md hover:shadow-xl hover:border-[#3B78C8] transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-[#D9ECFF] border border-[#9BC8FF] flex items-center justify-center shadow-xs">
                    {item.icon}
                  </div>
                  <span className="text-[10px] font-extrabold uppercase tracking-wider bg-[#D9ECFF] text-[#3B78C8] px-2.5 py-1 rounded-full border border-[#9BC8FF]">
                    {item.badge}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-[#1A2340] mb-2 group-hover:text-[#3B78C8] transition-colors">
                  {item.title}
                </h3>
                <p className="text-[#1A2340]/80 text-sm leading-relaxed mb-4">
                  {item.description}
                </p>
              </div>

              {item.link && (
                <a 
                  href={item.link} 
                  target="_blank" 
                  rel="noreferrer" 
                  className="inline-flex items-center text-xs font-bold uppercase tracking-wider text-[#3B78C8] hover:text-[#1A2340] pt-3 border-t border-[#D9ECFF] transition-colors"
                >
                  View Certificate <FaArrowRight className="ml-1.5 text-[10px]" />
                </a>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;

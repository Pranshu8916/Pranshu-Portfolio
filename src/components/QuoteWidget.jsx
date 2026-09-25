import React from 'react';
import { motion } from 'framer-motion';
import { FaQuoteLeft, FaCode, FaLightbulb } from 'react-icons/fa';

const instructionsAndHighlights = [
  {
    type: 'Favorite Quote',
    content: '"The only way to learn a new programming language is by writing programs in it."',
    author: 'Dennis Ritchie',
    icon: <FaQuoteLeft className="text-[#3B78C8]" />
  },
  {
    type: 'Current Focus',
    content: 'Mastering Advanced Dynamic Programming & Graph Algorithms on LeetCode & Codeforces.',
    author: 'DSA Journey 2026',
    icon: <FaCode className="text-[#3B78C8]" />
  },
  {
    type: 'Core Philosophy',
    content: '"Simplicity is prerequisite for reliability. Write clean, efficient, and readable code."',
    author: 'Edsger W. Dijkstra',
    icon: <FaLightbulb className="text-[#3B78C8]" />
  }
];

const QuoteWidget = () => {
  return (
    <div className="container mx-auto px-6 md:px-12 my-10">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
        {instructionsAndHighlights.map((item, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.15 }}
            className="bg-white border border-[#D9ECFF] rounded-2xl p-6 shadow-sm relative overflow-hidden flex flex-col justify-between group hover:border-[#9BC8FF] hover:shadow-md transition-all duration-300"
          >
            {/* Top Border Accent */}
            <div className="absolute left-0 top-0 right-0 h-1 bg-gradient-to-r from-[#3B78C8] via-[#9BC8FF] to-[#1A2340]"></div>

            <div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="p-2.5 bg-[#D9ECFF] rounded-xl text-[#1A2340] border border-[#9BC8FF]">
                  {item.icon}
                </div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#1A2340] bg-[#D9ECFF] px-3 py-1 rounded-full border border-[#9BC8FF]">
                  {item.type}
                </span>
              </div>

              <p className="text-[#1A2340] text-sm md:text-base font-medium leading-relaxed italic mb-4">
                {item.content}
              </p>
            </div>

            <p className="text-[#3B78C8] text-xs font-bold tracking-wide uppercase pt-3 border-t border-[#D9ECFF]">
              — {item.author}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default QuoteWidget;

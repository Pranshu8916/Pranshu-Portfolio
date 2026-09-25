import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaChevronDown, FaDownload, FaGraduationCap, FaBriefcase, FaTrophy, FaTools } from 'react-icons/fa';
import Skills from '../components/Skills';
import Education from '../components/Education';
import Experience from '../components/Experience';
import Achievements from '../components/Achievements';

const ResumePage = () => {
  // All sections closed by default as requested
  const [openSections, setOpenSections] = useState({
    education: false,
    skills: false,
    experience: false,
    achievements: false,
  });

  const toggleSection = (section) => {
    setOpenSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  return (
    <div className="pt-28 pb-20 bg-[#F8FBFF] min-h-screen text-[#1A2340]">
      <div className="container mx-auto px-6 md:px-12 max-w-4xl">
        
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-10 border-b border-[#9BC8FF]/40 pb-6"
        >
          <div>
            <h1 className="text-3xl sm:text-5xl font-black text-[#1A2340] tracking-tight mb-1">
              My Resume
            </h1>
            <p className="text-[#3B78C8] text-xs font-semibold uppercase tracking-wider">
              PRANSHU BODARA — COMPUTER ENGINEERING STUDENT
            </p>
          </div>

          <a
            href="/resume.pdf"
            download="Pranshu_Bodara_CV.pdf"
            className="inline-flex items-center bg-[#1A2340] hover:bg-[#3B78C8] text-white font-bold px-5 py-2.5 rounded-xl shadow-md transition-all text-xs tracking-wide"
          >
            <FaDownload className="mr-2 text-xs" /> Download PDF Resume
          </a>
        </motion.div>

        {/* Sleek & Compact Accordion List in Order: Education -> Technical Skills -> Work Experience -> Leadership & Extracurriculars */}
        <div className="space-y-4">
          
          {/* 1. Education Accordion */}
          <div className="bg-white border border-[#9BC8FF]/60 rounded-xl overflow-hidden shadow-md">
            <button
              onClick={() => toggleSection('education')}
              className="w-full flex items-center justify-between p-4 sm:p-5 text-left hover:bg-[#D9ECFF]/50 transition-colors"
            >
              <div className="flex items-center space-x-3.5">
                <div className="p-2.5 bg-[#D9ECFF] rounded-lg text-[#3B78C8] border border-[#9BC8FF]">
                  <FaGraduationCap size={18} />
                </div>
                <h2 className="text-lg sm:text-xl font-bold text-[#1A2340] tracking-wide">Education</h2>
              </div>
              <FaChevronDown
                className={`text-[#3B78C8] transition-transform duration-300 ${
                  openSections.education ? 'transform rotate-180' : ''
                }`}
                size={16}
              />
            </button>
            <AnimatePresence>
              {openSections.education && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="border-t border-[#D9ECFF]"
                >
                  <Education />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* 2. Technical Skills Accordion */}
          <div className="bg-white border border-[#9BC8FF]/60 rounded-xl overflow-hidden shadow-md">
            <button
              onClick={() => toggleSection('skills')}
              className="w-full flex items-center justify-between p-4 sm:p-5 text-left hover:bg-[#D9ECFF]/50 transition-colors"
            >
              <div className="flex items-center space-x-3.5">
                <div className="p-2.5 bg-[#D9ECFF] rounded-lg text-[#3B78C8] border border-[#9BC8FF]">
                  <FaTools size={18} />
                </div>
                <h2 className="text-lg sm:text-xl font-bold text-[#1A2340] tracking-wide">Technical Skills</h2>
              </div>
              <FaChevronDown
                className={`text-[#3B78C8] transition-transform duration-300 ${
                  openSections.skills ? 'transform rotate-180' : ''
                }`}
                size={16}
              />
            </button>
            <AnimatePresence>
              {openSections.skills && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="border-t border-[#D9ECFF]"
                >
                  <Skills />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* 3. Work Experience Accordion */}
          <div className="bg-white border border-[#9BC8FF]/60 rounded-xl overflow-hidden shadow-md">
            <button
              onClick={() => toggleSection('experience')}
              className="w-full flex items-center justify-between p-4 sm:p-5 text-left hover:bg-[#D9ECFF]/50 transition-colors"
            >
              <div className="flex items-center space-x-3.5">
                <div className="p-2.5 bg-[#D9ECFF] rounded-lg text-[#3B78C8] border border-[#9BC8FF]">
                  <FaBriefcase size={18} />
                </div>
                <h2 className="text-lg sm:text-xl font-bold text-[#1A2340] tracking-wide">Work Experience</h2>
              </div>
              <FaChevronDown
                className={`text-[#3B78C8] transition-transform duration-300 ${
                  openSections.experience ? 'transform rotate-180' : ''
                }`}
                size={16}
              />
            </button>
            <AnimatePresence>
              {openSections.experience && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="border-t border-[#D9ECFF]"
                >
                  <Experience />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* 4. Leadership & Extracurriculars (Achievements) Accordion */}
          <div className="bg-white border border-[#9BC8FF]/60 rounded-xl overflow-hidden shadow-md">
            <button
              onClick={() => toggleSection('achievements')}
              className="w-full flex items-center justify-between p-4 sm:p-5 text-left hover:bg-[#D9ECFF]/50 transition-colors"
            >
              <div className="flex items-center space-x-3.5">
                <div className="p-2.5 bg-[#D9ECFF] rounded-lg text-[#3B78C8] border border-[#9BC8FF]">
                  <FaTrophy size={18} />
                </div>
                <h2 className="text-lg sm:text-xl font-bold text-[#1A2340] tracking-wide">Leadership & Extracurriculars</h2>
              </div>
              <FaChevronDown
                className={`text-[#3B78C8] transition-transform duration-300 ${
                  openSections.achievements ? 'transform rotate-180' : ''
                }`}
                size={16}
              />
            </button>
            <AnimatePresence>
              {openSections.achievements && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="border-t border-[#D9ECFF]"
                >
                  <Achievements />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ResumePage;

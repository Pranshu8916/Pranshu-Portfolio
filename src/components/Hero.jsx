import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Typewriter } from 'react-simple-typewriter';
import { FaGithub, FaLinkedin, FaArrowRight } from 'react-icons/fa';
import { SiLeetcode, SiCodeforces } from 'react-icons/si';

const Hero = () => {
  return (
    <section id="home" className="pt-32 pb-16 md:pt-40 md:pb-24 relative overflow-hidden bg-gradient-to-b from-[#F8FBFF] via-[#D9ECFF]/40 to-[#F8FBFF]">
      {/* Subtle ice blue background accents */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#9BC8FF]/20 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-[#D9ECFF]/30 rounded-full blur-3xl pointer-events-none"></div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-16">
          
          {/* Text Content */}
          <motion.div
            className="flex-1 order-2 lg:order-1 text-center lg:text-left"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {/* Status Badge */}
            <div className="inline-flex items-center space-x-2 bg-[#D9ECFF] border border-[#9BC8FF] px-3.5 py-1.5 rounded-full mb-6 text-xs font-bold text-[#1A2340] tracking-wide uppercase">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span>Available for Opportunities</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-[#1A2340] tracking-tight leading-[1.1] mb-6">
              Hi, I'm <span className="text-[#3B78C8] underline decoration-[#9BC8FF] underline-offset-8">Pranshu Bodara</span>
            </h1>
            
            {/* Typewriter - Only "Computer Engineering Student" */}
            <div className="text-lg sm:text-xl md:text-2xl text-[#3B78C8] font-semibold mb-6 h-8 flex items-center justify-center lg:justify-start">
              <Typewriter
                words={['Computer Engineering Student']}
                loop={true}
                cursor
                cursorStyle='|'
                typeSpeed={70}
                deleteSpeed={50}
                delaySpeed={2000}
              />
            </div>

            <p className="text-[#1A2340]/80 text-base md:text-lg leading-relaxed mb-10 max-w-2xl font-medium">
              B.Tech in Computer Engineering student at Pandit Deendayal Energy University (PDEU) maintaining a <strong className="text-[#1A2340] font-bold">CPI of 9.25 / 10</strong>. 
              Passionate about Data Structures & Algorithms, AI/ML, and building scalable full-stack applications.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-10">
              <Link 
                to="/projects" 
                className="w-full sm:w-auto inline-flex items-center justify-center bg-[#1A2340] hover:bg-[#3B78C8] text-white font-bold px-7 py-3.5 rounded-xl shadow-md transition-all duration-200 text-sm tracking-wide"
              >
                View My Work <FaArrowRight className="ml-2 text-xs" />
              </Link>
              <Link 
                to="/resume" 
                className="w-full sm:w-auto inline-flex items-center justify-center bg-white hover:bg-[#D9ECFF]/50 text-[#1A2340] font-bold px-7 py-3.5 rounded-xl border border-[#9BC8FF] shadow-xs transition-all duration-200 text-sm tracking-wide"
              >
                View Resume
              </Link>
            </div>

            {/* Social Links */}
            <div className="flex items-center justify-center lg:justify-start space-x-5 text-[#3B78C8]">
              <span className="text-xs font-bold uppercase tracking-wider text-[#1A2340] mr-1">Profiles:</span>
              <a 
                href="https://github.com/Pranshu8916" 
                target="_blank" 
                rel="noreferrer" 
                className="p-2.5 bg-white border border-[#D9ECFF] rounded-xl text-[#1A2340] hover:text-[#3B78C8] hover:border-[#9BC8FF] shadow-xs transition-all"
                title="GitHub"
              >
                <FaGithub size={18} />
              </a>
              <a 
                href="https://linkedin.com/in/pranshu-bodara" 
                target="_blank" 
                rel="noreferrer" 
                className="p-2.5 bg-white border border-[#D9ECFF] rounded-xl text-[#1A2340] hover:text-[#3B78C8] hover:border-[#9BC8FF] shadow-xs transition-all"
                title="LinkedIn"
              >
                <FaLinkedin size={18} />
              </a>
              <a 
                href="https://leetcode.com/u/Pranshu_2007/" 
                target="_blank" 
                rel="noreferrer" 
                className="p-2.5 bg-white border border-[#D9ECFF] rounded-xl text-[#1A2340] hover:text-[#3B78C8] hover:border-[#9BC8FF] shadow-xs transition-all"
                title="LeetCode"
              >
                <SiLeetcode size={18} />
              </a>
              <a 
                href="https://codeforces.com/profile/_Pranshu5811" 
                target="_blank" 
                rel="noreferrer" 
                className="p-2.5 bg-white border border-[#D9ECFF] rounded-xl text-[#1A2340] hover:text-[#3B78C8] hover:border-[#9BC8FF] shadow-xs transition-all"
                title="Codeforces"
              >
                <SiCodeforces size={18} />
              </a>
            </div>
          </motion.div>

          {/* Profile Picture */}
          <motion.div
            className="flex-1 order-1 lg:order-2 flex flex-col items-center"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="relative w-72 h-80 sm:w-80 sm:h-96">
              {/* Outer decorative ice blue border shadow */}
              <div className="absolute -inset-3 bg-gradient-to-tr from-[#9BC8FF]/40 via-[#D9ECFF]/50 to-[#3B78C8]/30 rounded-3xl blur-md"></div>
              
              {/* Rectangular Image Frame with Banded Rounded Corners */}
              <div className="relative w-full h-full rounded-2xl md:rounded-3xl overflow-hidden border-4 border-white shadow-xl bg-white">
                <img 
                  src="/profile.jpg" 
                  alt="Pranshu Bodara" 
                  className="w-full h-full object-cover object-center transform hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>

            <div className="mt-5 text-center">
              <h2 className="text-xl font-bold text-[#1A2340]">Pranshu Bodara</h2>
              <p className="text-xs font-bold text-[#3B78C8] uppercase tracking-widest mt-0.5">Computer Engineering Student</p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Hero;

import React from 'react';
import { FaGithub, FaLinkedin, FaHeart } from 'react-icons/fa';
import { SiLeetcode, SiCodeforces } from 'react-icons/si';

const Footer = () => {
  return (
    <footer className="bg-[#1A2340] border-t border-[#3B78C8]/30 py-6">
      <div className="container mx-auto px-6 md:px-12 flex flex-col items-center">
        
        {/* Social Icons */}
        <div className="flex items-center space-x-3.5 mb-3">
          <a 
            href="https://github.com/Pranshu8916" 
            target="_blank" 
            rel="noreferrer" 
            className="p-2 bg-[#3B78C8]/20 border border-[#9BC8FF] rounded-xl text-white hover:bg-[#3B78C8] hover:border-white transition-all"
            title="GitHub"
          >
            <FaGithub size={16} />
          </a>
          <a 
            href="https://linkedin.com/in/pranshu-bodara" 
            target="_blank" 
            rel="noreferrer" 
            className="p-2 bg-[#3B78C8]/20 border border-[#9BC8FF] rounded-xl text-white hover:bg-[#3B78C8] hover:border-white transition-all"
            title="LinkedIn"
          >
            <FaLinkedin size={16} />
          </a>
          <a 
            href="https://leetcode.com/u/Pranshu_2007/" 
            target="_blank" 
            rel="noreferrer" 
            className="p-2 bg-[#3B78C8]/20 border border-[#9BC8FF] rounded-xl text-white hover:bg-[#3B78C8] hover:border-white transition-all"
            title="LeetCode"
          >
            <SiLeetcode size={16} />
          </a>
          <a 
            href="https://codeforces.com/profile/_Pranshu5811" 
            target="_blank" 
            rel="noreferrer" 
            className="p-2 bg-[#3B78C8]/20 border border-[#9BC8FF] rounded-xl text-white hover:bg-[#3B78C8] hover:border-white transition-all"
            title="Codeforces"
          >
            <SiCodeforces size={16} />
          </a>
        </div>
        
        <p className="text-[#D9ECFF] text-xs font-semibold flex items-center">
          Designed & Built with <FaHeart className="text-rose-400 mx-1 text-[11px]" /> by Pranshu Bodara
        </p>
        <p className="text-[#9BC8FF] text-[11px] font-medium mt-0.5">
          &copy; {new Date().getFullYear()} All Rights Reserved. Modern responsive portfolio.
        </p>
      </div>
    </footer>
  );
};

export default Footer;

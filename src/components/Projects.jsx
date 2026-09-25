import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt, FaShieldAlt, FaChartBar, FaGlobe } from 'react-icons/fa';

const projectsData = [
  {
    title: 'TRINETRA – AI Border Security System',
    category: 'AI / Computer Vision & Full-Stack',
    tech: ['Python', 'FastAPI', 'Next.js', 'PyTorch', 'OpenCV', 'FaceNet', 'EasyOCR'],
    icon: <FaShieldAlt className="text-slate-200" size={22} />,
    github: 'https://github.com/Pranshu8916/Trinetra_Project',
    live: 'https://trinetra-project-ten.vercel.app/',
    bullets: [
      'Built a multi-modal AI border screening workstation executing OCR parsing, ELA document tampering detection, and 1:1 facial verification using FaceNet (MTCNN + InceptionResNetV1) in a 1.2s pipeline.',
      'Engineered a Dual-Layer Spatial Trust Engine featuring Geofenced Checkpoints and a Geo-Velocity Anomaly Engine (V = Δd/Δt) to block stolen ID reuse across remote border sectors.',
      'Integrated 2D FFT Moiré passive liveness, deepfake noise analysis, sub-10ms offline RAM caching for 6,400+ Interpol Red Notices, and court-admissible SHA-256 blockchain audit logging.'
    ],
    featured: true
  },
  {
    title: 'DSA Visualizer',
    category: 'Web Development & Visualization',
    tech: ['ReactJS', 'JavaScript', 'NodeJS', 'CSS3'],
    icon: <FaChartBar className="text-slate-200" size={22} />,
    github: 'https://github.com/Pranshu8916/DSA-Visualizer',
    live: 'https://dsa-visualizer-basic.vercel.app/',
    bullets: [
      'Engineered a React-based interactive visualizer demonstrating step-by-step execution of 6+ sorting algorithms, including Merge Sort and Quick Sort.',
      'Implemented modular component architecture and managed complex state using React Hooks (useState, useEffect) to dynamically control animation speed and array generation.',
      'Designed a responsive UI that improved user engagement and provided an intuitive learning platform for university students studying algorithms.'
    ],
    featured: true
  },
  {
    title: 'Personal Portfolio Website',
    category: 'Full-Stack Web Engineering',
    tech: ['ReactJS', 'JavaScript', 'Tailwind CSS', 'Vite'],
    icon: <FaGlobe className="text-slate-200" size={22} />,
    github: 'https://github.com/Pranshu8916/Pranshu-Portfolio',
    live: 'https://pranshu-portfolio-rho.vercel.app/',
    bullets: [
      'Designed and developed a responsive single-page portfolio utilizing modern CSS Flexbox and CSS Grid architectures for a seamless mobile-first user experience.',
      'Achieved a 95+ score on Google Lighthouse for performance, accessibility, and SEO by optimizing image assets and minifying core JavaScript bundles.',
      'Configured continuous integration and deployment (CI/CD) pipelines using Vercel, allowing for instant updates upon pushing to the main GitHub branch.'
    ],
    featured: true
  }
];

const Projects = () => {
  return (
    <section id="projects" className="py-20 bg-[#F8FBFF] border-y border-[#9BC8FF]/40 relative">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="text-xs font-extrabold uppercase tracking-widest text-[#3B78C8] bg-[#D9ECFF] px-3.5 py-1.5 rounded-full border border-[#9BC8FF]">
            Selected Engineering Works
          </span>
          <h2 className="text-3xl md:text-5xl font-black text-[#1A2340] mt-3 mb-4">
            Featured Projects
          </h2>
          <div className="w-16 h-1 bg-[#3B78C8] mx-auto rounded-full"></div>
        </motion.div>

        <div className="space-y-8 max-w-5xl mx-auto">
          {projectsData.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              className="bg-white border border-[#9BC8FF]/60 rounded-2xl p-7 md:p-8 shadow-xl hover:border-[#3B78C8] transition-all duration-300 relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#3B78C8] via-[#9BC8FF] to-[#3B78C8]"></div>

              <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                <div className="flex items-center space-x-3">
                  <div className="p-3 bg-[#D9ECFF] text-[#3B78C8] rounded-xl border border-[#9BC8FF]">
                    {project.icon}
                  </div>
                  <div>
                    <h3 className="text-2xl font-black text-[#1A2340]">{project.title}</h3>
                    <p className="text-xs font-bold text-[#3B78C8] uppercase tracking-wider">{project.category}</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3 text-xs font-bold uppercase tracking-wider">
                  {project.github && project.github !== '#' && (
                    <a 
                      href={project.github} 
                      target="_blank" 
                      rel="noreferrer" 
                      className="inline-flex items-center text-[#1A2340] hover:text-[#3B78C8] bg-[#D9ECFF] px-3.5 py-2 rounded-xl border border-[#9BC8FF] transition-colors"
                    >
                      <FaGithub className="mr-1.5 text-[#3B78C8]" size={14} /> GitHub
                    </a>
                  )}
                  {project.live && project.live !== '#' && (
                    <a 
                      href={project.live} 
                      target="_blank" 
                      rel="noreferrer" 
                      className="inline-flex items-center text-[#1A2340] hover:text-[#3B78C8] bg-[#D9ECFF] px-3.5 py-2 rounded-xl border border-[#9BC8FF] transition-colors"
                    >
                      <FaExternalLinkAlt className="mr-1.5 text-[#3B78C8]" size={12} /> Live Demo
                    </a>
                  )}
                </div>
              </div>

              {/* Bullets */}
              <ul className="space-y-2.5 mb-6 text-[#1A2340]/80 text-sm leading-relaxed">
                {project.bullets.map((bullet, bulletIdx) => (
                  <li key={bulletIdx} className="flex items-start">
                    <span className="text-[#3B78C8] font-bold mr-2.5">•</span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              {/* Tech Badges */}
              <div className="flex flex-wrap gap-2 pt-4 border-t border-[#D9ECFF]">
                {project.tech.map((t, tIdx) => (
                  <span key={tIdx} className="text-xs font-semibold px-3 py-1 bg-[#D9ECFF] text-[#1A2340] rounded-lg border border-[#9BC8FF]">
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;

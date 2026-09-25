import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt, FaShieldAlt, FaChartBar, FaGlobe } from 'react-icons/fa';

const projects = [
  {
    id: 'trinetra',
    title: 'TRINETRA – AI Border Security System',
    role: 'AI / Computer Vision & Full-Stack Engineer',
    category: 'AI & Security',
    tech: ['Python', 'FastAPI', 'Next.js', 'PyTorch', 'OpenCV', 'FaceNet', 'EasyOCR'],
    icon: <FaShieldAlt className="text-[#1A2340]" size={24} />,
    github: 'https://github.com/Pranshu8916/Trinetra_Project',
    live: 'https://trinetra-project-ten.vercel.app/',
    description: 'A multi-modal AI border screening workstation built for high-stakes security environments.',
    bullets: [
      'Built a multi-modal AI border screening workstation executing OCR parsing, ELA document tampering detection, and 1:1 facial verification using FaceNet (MTCNN + InceptionResNetV1) in a 1.2s pipeline.',
      'Engineered a Dual-Layer Spatial Trust Engine featuring Geofenced Checkpoints and a Geo-Velocity Anomaly Engine (V = Δd/Δt) to block stolen ID reuse across remote border sectors.',
      'Integrated 2D FFT Moiré passive liveness, deepfake noise analysis, sub-10ms offline RAM caching for 6,400+ Interpol Red Notices, and court-admissible SHA-256 blockchain audit logging.'
    ]
  },
  {
    id: 'dsa-visualizer',
    title: 'DSA Visualizer',
    role: 'Frontend & Algorithm Visualization Creator',
    category: 'Interactive Web Tool',
    tech: ['ReactJS', 'JavaScript', 'NodeJS', 'CSS3'],
    icon: <FaChartBar className="text-[#1A2340]" size={24} />,
    github: 'https://github.com/Pranshu8916/DSA-Visualizer',
    live: 'https://dsa-visualizer-basic.vercel.app/',
    description: 'An interactive web application designed to demonstrate step-by-step sorting algorithm executions.',
    bullets: [
      'Engineered a React-based interactive visualizer demonstrating step-by-step execution of 6+ sorting algorithms, including Merge Sort and Quick Sort.',
      'Implemented modular component architecture and managed complex state using React Hooks (useState, useEffect) to dynamically control animation speed and array generation.',
      'Designed a responsive UI that improved user engagement and provided an intuitive learning platform for university students studying algorithms.'
    ]
  },
  {
    id: 'portfolio',
    title: 'Personal Portfolio Website',
    role: 'Full-Stack Developer & Designer',
    category: 'Web Application',
    tech: ['ReactJS', 'JavaScript', 'Tailwind CSS', 'Vite'],
    icon: <FaGlobe className="text-[#1A2340]" size={24} />,
    github: 'https://github.com/Pranshu8916/Pranshu-Portfolio',
    live: 'https://pranshu-portfolio-rho.vercel.app/',
    description: 'Single-page & multi-route minimal portfolio utilizing modern CSS Flexbox and Grid architectures.',
    bullets: [
      'Designed and developed a responsive single-page & multi-route portfolio utilizing modern CSS Flexbox and CSS Grid architectures for a seamless mobile-first user experience.',
      'Achieved a 95+ score on Google Lighthouse for performance, accessibility, and SEO by optimizing image assets and minifying core JavaScript bundles.',
      'Configured continuous integration and deployment (CI/CD) pipelines using Vercel, allowing for instant updates upon pushing to the main GitHub branch.'
    ]
  }
];

const ProjectsPage = () => {
  return (
    <div className="pt-32 pb-24 bg-[#F8FBFF] min-h-screen text-[#1A2340]">
      <div className="container mx-auto px-6 md:px-12 max-w-6xl">
        
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-16 border-b border-[#D9ECFF] pb-10"
        >
          <h1 className="text-4xl sm:text-6xl font-black text-[#1A2340] tracking-tight mb-3">
            My Projects
          </h1>
          <p className="text-[#3B78C8] text-lg italic font-semibold">
            (engineering, AI & full-stack)
          </p>
        </motion.div>

        {/* Projects Editorial List */}
        <div className="space-y-12">
          {projects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-white border border-[#D9ECFF] rounded-3xl p-8 sm:p-10 shadow-xs hover:shadow-lg hover:border-[#9BC8FF] transition-all duration-300 relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#3B78C8] via-[#9BC8FF] to-[#1A2340]"></div>

              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-6">
                <div>
                  <div className="inline-flex items-center space-x-2 bg-[#D9ECFF] text-[#1A2340] text-xs font-extrabold uppercase px-3 py-1 rounded-full border border-[#9BC8FF] mb-3 tracking-wider">
                    {project.category}
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-black text-[#1A2340]">{project.title}</h2>
                  <p className="text-[#3B78C8] font-bold text-sm italic mt-1">{project.role}</p>
                </div>

                <div className="flex items-center space-x-3 text-xs font-bold uppercase tracking-wider">
                  {project.github && project.github !== '#' && (
                    <a 
                      href={project.github} 
                      target="_blank" 
                      rel="noreferrer" 
                      className="inline-flex items-center text-[#1A2340] hover:text-[#3B78C8] bg-[#D9ECFF] hover:bg-[#D9ECFF]/80 px-4 py-2.5 rounded-xl border border-[#9BC8FF] transition-all"
                    >
                      <FaGithub className="mr-2" size={16} /> GitHub Repo
                    </a>
                  )}
                  {project.live && project.live !== '#' && (
                    <a 
                      href={project.live} 
                      target="_blank" 
                      rel="noreferrer" 
                      className="inline-flex items-center text-white bg-[#1A2340] hover:bg-[#3B78C8] px-4 py-2.5 rounded-xl font-bold transition-all shadow-xs"
                    >
                      <FaExternalLinkAlt className="mr-2" size={12} /> Live Demo
                    </a>
                  )}
                </div>
              </div>

              {/* Description & Key Highlights */}
              <div className="space-y-3 mb-6">
                <p className="text-[#1A2340]/90 text-base leading-relaxed font-medium">
                  {project.description}
                </p>
                <ul className="space-y-2 text-[#1A2340]/80 text-sm leading-relaxed pl-2 font-medium">
                  {project.bullets.map((bullet, bulletIdx) => (
                    <li key={bulletIdx} className="flex items-start">
                      <span className="text-[#3B78C8] font-bold mr-2.5">•</span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech Stack Badges */}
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
    </div>
  );
};

export default ProjectsPage;

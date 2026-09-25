import React from 'react';
import { motion } from 'framer-motion';
import { FaBriefcase, FaCheckCircle, FaMapMarkerAlt } from 'react-icons/fa';

const experienceData = [
  {
    company: 'Atmiya Trust',
    role: 'Civic Intern',
    duration: 'Summer 2025',
    location: 'Gandhinagar, Gujarat',
    bullets: [
      'Orchestrated community outreach programs reaching 500+ local residents, collaborating with a team of 10+ volunteers to facilitate civic initiatives.',
      'Digitized and maintained records for 1000+ beneficiaries using centralized data entry workflows, reducing information retrieval time by 30%.',
      'Assisted in the logistical planning and execution of 3 large-scale community events, ensuring smooth operations and high attendee satisfaction.'
    ]
  }
];

const Experience = () => {
  return (
    <section id="experience" className="py-12 bg-[#F8FBFF] relative">
      <div className="container mx-auto px-6 md:px-12">
        <div className="max-w-4xl mx-auto space-y-8">
          {experienceData.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-white border border-[#D9ECFF] p-8 rounded-2xl shadow-xs hover:border-[#9BC8FF] transition-all duration-300 relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#3B78C8] via-[#9BC8FF] to-[#1A2340]"></div>

              <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                <div className="flex items-center space-x-3">
                  <div className="p-3 bg-[#D9ECFF] text-[#1A2340] rounded-xl border border-[#9BC8FF]">
                    <FaBriefcase size={20} />
                  </div>
                  <div>
                    <h3 className="text-2xl font-black text-[#1A2340]">{exp.role}</h3>
                    <h4 className="text-sm font-bold text-[#3B78C8]">{exp.company}</h4>
                  </div>
                </div>

                <div className="flex flex-col items-end">
                  <span className="text-xs font-extrabold text-[#1A2340] bg-[#D9ECFF] px-3 py-1 rounded-full border border-[#9BC8FF] uppercase tracking-wider mb-1">
                    {exp.duration}
                  </span>
                  <span className="inline-flex items-center text-xs font-bold text-[#3B78C8]">
                    <FaMapMarkerAlt className="mr-1 text-[#3B78C8]" /> {exp.location}
                  </span>
                </div>
              </div>

              <ul className="space-y-3 pt-2">
                {exp.bullets.map((bullet, idx) => (
                  <li key={idx} className="flex items-start space-x-3 text-[#1A2340]/90 text-sm leading-relaxed font-medium">
                    <FaCheckCircle className="text-[#3B78C8] mt-1 flex-shrink-0" size={14} />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;

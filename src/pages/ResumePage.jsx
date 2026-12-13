import { useState } from 'react';
import Container from '../components/Container';
import SectionHeading from '../components/SectionHeading';
import FadeUp from '../components/FadeUp';
import Skills from '../components/Skills';
import Education from '../components/Education';
import Experience from '../components/Experience';
import Achievements from '../components/Achievements';
import {
  ChevronDownIcon,
  DownloadIcon,
  GraduationCapIcon,
  WrenchIcon,
  BriefcaseIcon,
  TrophyIcon,
} from '../components/Icons';

const resumeSections = [
  {
    id: 'education',
    title: 'Education',
    Icon: GraduationCapIcon,
    Component: Education,
  },
  {
    id: 'skills',
    title: 'Technical Skills',
    Icon: WrenchIcon,
    Component: Skills,
  },
  {
    id: 'experience',
    title: 'Work Experience',
    Icon: BriefcaseIcon,
    Component: Experience,
  },
  {
    id: 'achievements',
    title: 'Leadership & Extracurriculars',
    Icon: TrophyIcon,
    Component: Achievements,
  },
];

const ResumePage = () => {
  const [openSections, setOpenSections] = useState({
    education: false,
    skills: false,
    experience: false,
    achievements: false,
  });

  const toggleSection = (sectionId) => {
    setOpenSections((prev) => ({
      ...prev,
      [sectionId]: !prev[sectionId],
    }));
  };

  return (
    <section className="py-16 bg-[var(--bg)]">
      <Container>
        <FadeUp>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
            <SectionHeading
              as="h1"
              eyebrow="Pranshu Bodara — Computer Engineering student"
              title="My Resume"
              className="mb-0"
            />

            <a
              href="/resume.pdf"
              download="Pranshu_Bodara_CV.pdf"
              className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-xl text-sm font-semibold bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)] hover:opacity-90 transition-all duration-200 shadow-sm self-start sm:self-auto shrink-0"
            >
              <DownloadIcon className="w-4 h-4 mr-2" />
              Download PDF Resume
            </a>
          </div>
        </FadeUp>

        <div className="space-y-4">
          {resumeSections.map(({ id, title, Icon, Component }, idx) => {
            const isOpen = openSections[id];
            const panelId = `resume-panel-${id}`;
            return (
              <FadeUp key={id} delay={idx * 50}>
                <div className="bg-[var(--card)] border border-[var(--border)] rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-200">
                  <button
                    type="button"
                    onClick={() => toggleSection(id)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className="w-full flex items-center justify-between gap-4 px-5 py-4 sm:px-6 text-left min-h-[56px] hover:bg-[var(--surface-alt)]/60 transition-colors duration-200 cursor-pointer"
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="p-2.5 rounded-xl bg-[var(--surface-alt)] border border-[var(--border)] text-[var(--accent)] shrink-0">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h2 className="font-display text-lg sm:text-xl font-semibold text-[var(--text)]">
                        {title}
                      </h2>
                    </div>

                    <ChevronDownIcon
                      className={`w-5 h-5 text-[var(--accent)] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  <div
                    id={panelId}
                    className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out motion-reduce:transition-none ${
                      isOpen
                        ? 'grid-rows-[1fr] opacity-100'
                        : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="border-t border-[var(--border)] bg-[var(--bg)]/50">
                        <Component />
                      </div>
                    </div>
                  </div>
                </div>
              </FadeUp>
            );
          })}
        </div>
      </Container>
    </section>
  );
};

export default ResumePage;

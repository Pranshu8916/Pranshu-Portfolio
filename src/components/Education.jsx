import { GraduationCapIcon } from './Icons';

const educationData = [
  {
    institution: 'Pandit Deendayal Energy University (PDEU)',
    degree: 'B.Tech in Computer Engineering',
    duration: '2024 – 2028',
    location: 'Gandhinagar, Gujarat',
    score: 'CPI: 9.25 / 10',
    description:
      'Specializing in Computer Engineering core concepts including Data Structures & Algorithms (DSA), OOP, Operating Systems (OS), Computer Networks (CN), and AI/ML.',
  },
];

const Education = () => {
  return (
    <div id="education" className="p-5 sm:p-6 space-y-5">
      {educationData.map((edu) => (
        <div
          key={edu.institution}
          className="bg-[var(--card)] border border-[var(--border)] rounded-2xl p-5 sm:p-6 shadow-sm hover:shadow-lg transition-all duration-200"
        >
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-4">
            <div className="flex items-start gap-3.5">
              <div className="p-2.5 rounded-xl bg-[var(--surface-alt)] border border-[var(--border)] text-[var(--accent)] shrink-0">
                <GraduationCapIcon className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-display text-xl sm:text-2xl font-semibold text-[var(--text)] leading-snug">
                  {edu.institution}
                </h3>
                <p className="text-sm font-medium text-[var(--muted)] mt-0.5">
                  {edu.location}
                </p>
              </div>
            </div>

            {/* Stacked date and CPI pills */}
            <div className="flex flex-col items-start sm:items-end gap-2 shrink-0">
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-[var(--surface-alt)] text-[var(--text)] border border-[var(--border)]">
                {edu.duration}
              </span>
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)]">
                {edu.score}
              </span>
            </div>
          </div>

          <h4 className="text-base font-semibold text-[var(--accent)] mb-2">
            {edu.degree}
          </h4>
          <p className="text-base text-[var(--muted)] leading-relaxed">
            {edu.description}
          </p>
        </div>
      ))}
    </div>
  );
};

export default Education;

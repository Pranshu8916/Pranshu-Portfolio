import { BriefcaseIcon, CheckCircleIcon, MapPinIcon } from './Icons';

const experienceData = [
  {
    company: 'Atmiya Trust',
    role: 'Civic Intern',
    duration: 'Summer 2025',
    location: 'Gandhinagar, Gujarat',
    bullets: [
      'Orchestrated community outreach programs reaching 500+ local residents, collaborating with a team of 10+ volunteers to facilitate civic initiatives.',
      'Digitized and maintained records for 1000+ beneficiaries using centralized data entry workflows, reducing information retrieval time by 30%.',
      'Assisted in the logistical planning and execution of 3 large-scale community events, ensuring smooth operations and high attendee satisfaction.',
    ],
  },
];

const Experience = () => {
  return (
    <div id="experience" className="p-5 sm:p-6 space-y-5">
      {experienceData.map((exp) => (
        <div
          key={`${exp.company}-${exp.role}`}
          className="bg-[var(--card)] border border-[var(--border)] rounded-2xl p-5 sm:p-6 shadow-sm hover:shadow-lg transition-all duration-200"
        >
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-5">
            <div className="flex items-start gap-3.5">
              <div className="p-2.5 rounded-xl bg-[var(--surface-alt)] border border-[var(--border)] text-[var(--accent)] shrink-0">
                <BriefcaseIcon className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-display text-xl sm:text-2xl font-semibold text-[var(--text)] leading-snug">
                  {exp.role}
                </h3>
                <p className="text-sm font-semibold text-[var(--accent)] mt-0.5">
                  {exp.company}
                </p>
              </div>
            </div>

            <div className="flex flex-col items-start sm:items-end gap-2 shrink-0">
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-[var(--surface-alt)] text-[var(--text)] border border-[var(--border)]">
                {exp.duration}
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--muted)]">
                <MapPinIcon className="w-3.5 h-3.5 text-[var(--accent)]" />
                {exp.location}
              </span>
            </div>
          </div>

          <ul className="space-y-3 text-base text-[var(--muted)]">
            {exp.bullets.map((bullet, idx) => (
              <li key={idx} className="flex items-start gap-3">
                <CheckCircleIcon className="w-4 h-4 text-[var(--accent)] mt-1 shrink-0" />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
};

export default Experience;

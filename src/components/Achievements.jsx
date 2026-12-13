import {
  MedalIcon,
  TrophyIcon,
  UsersIcon,
  ArrowRightIcon,
} from './Icons';

const achievements = [
  {
    Icon: TrophyIcon,
    title: 'Flipkart GRiD 8.0',
    description:
      'Selected as a National Semi-Finalist in Flipkart GRiD 8.0 (Prompt the Future), advancing through national-level engineering rounds.',
    link: '/flipkart-grid-certificate.pdf',
    badge: 'National Semi-Finalist',
  },
  {
    Icon: MedalIcon,
    title: 'Global Standings',
    description:
      'Secured a Global Rank of 241 and Country Rank of 232 out of thousands of participants in competitive CodeChef DSA challenges.',
    badge: 'Global Rank #241',
  },
  {
    Icon: TrophyIcon,
    title: 'Hackathons',
    description:
      'Participated in Smart India Hackathon (SIH) & HACKOUT’25 (DA-IICT), rapidly prototyping software solutions under strict 48-hour constraints.',
    link: '/hackout-certificate.jpg',
    badge: 'SIH & HACKOUT',
  },
  {
    Icon: UsersIcon,
    title: 'Community Doubt Solver',
    description:
      'Actively contributed as a Doubt Solver in Codeforces and local coding communities, mentoring peers in data structures and debugging logic.',
    badge: 'Mentorship',
  },
];

const Achievements = () => {
  return (
    <div id="achievements" className="p-5 sm:p-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {achievements.map((item) => {
          const IconComponent = item.Icon;
          return (
            <div
              key={item.title}
              className="bg-[var(--card)] border border-[var(--border)] rounded-2xl p-5 sm:p-6 shadow-sm hover:shadow-lg transition-all duration-200 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-[var(--surface-alt)] border border-[var(--border)] flex items-center justify-center text-[var(--accent)]">
                    <IconComponent className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-medium bg-[var(--surface-alt)] text-[var(--accent)] px-2.5 py-1 rounded-full border border-[var(--border)]">
                    {item.badge}
                  </span>
                </div>

                <h3 className="font-display text-lg font-semibold text-[var(--text)] mb-2">
                  {item.title}
                </h3>
                <p className="text-base text-[var(--muted)] leading-relaxed mb-4">
                  {item.description}
                </p>
              </div>

              {item.link && (
                <a
                  href={item.link}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center min-h-[44px] pt-3 border-t border-[var(--border)] text-sm font-medium text-[var(--accent)] hover:underline transition-all duration-200"
                >
                  <span>View certificate</span>
                  <ArrowRightIcon className="w-4 h-4 ml-1.5" />
                </a>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Achievements;

import { Link } from 'react-router-dom';
import Container from './Container';
import {
  ArrowRightIcon,
  GitHubIcon,
  LinkedInIcon,
  LeetCodeIcon,
  CodeforcesIcon,
} from './Icons';

const socialProfiles = [
  {
    name: 'GitHub',
    href: 'https://github.com/Pranshu8916',
    Icon: GitHubIcon,
  },
  {
    name: 'LinkedIn',
    href: 'https://linkedin.com/in/pranshu-bodara',
    Icon: LinkedInIcon,
  },
  {
    name: 'LeetCode',
    href: 'https://leetcode.com/u/Pranshu_2007/',
    Icon: LeetCodeIcon,
  },
  {
    name: 'Codeforces',
    href: 'https://codeforces.com/profile/_Pranshu5811',
    Icon: CodeforcesIcon,
  },
];

const Hero = () => {
  return (
    <section
      id="home"
      className="pt-6 pb-12 sm:py-16 border-b border-[var(--border)] bg-[var(--bg)]"
    >
      <Container>
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 md:gap-12">
          {/* Circular Profile Photo (~150px, soft amber ring) */}
          <div className="order-1 md:order-2 flex justify-start md:justify-end shrink-0">
            <div className="relative w-32 h-32 sm:w-[152px] sm:h-[152px] rounded-full p-1 bg-[var(--card)] ring-4 ring-[var(--accent)]/20 border-2 border-[var(--accent)]/45 shadow-sm">
              <img
                src="/profile.jpg"
                alt="Pranshu Bodara"
                loading="eager"
                decoding="async"
                className="w-full h-full rounded-full object-cover object-[50%_15%]"
              />
            </div>
          </div>

          {/* Primary Content */}
          <div className="order-2 md:order-1 max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-[var(--surface-alt)] border border-[var(--border)] px-3 py-1 rounded-full mb-3.5 text-xs font-medium text-[var(--text)]">
              <span
                className="w-2 h-2 rounded-full bg-emerald-600 dark:bg-emerald-400"
                aria-hidden="true"
              />
              <span>Available for opportunities</span>
            </div>

            <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-[var(--text)] leading-[1.12] mb-2">
              Hi, I&apos;m{' '}
              <span className="text-[var(--accent)]">Pranshu Bodara</span>
            </h1>

            <p className="text-base sm:text-lg font-medium text-[var(--muted)] mb-3.5">
              Computer Engineering Student
            </p>

            <p className="text-base text-[var(--text)] leading-relaxed mb-5 max-w-xl">
              B.Tech in Computer Engineering student at Pandit Deendayal Energy
              University (PDEU) maintaining a{' '}
              <strong className="font-semibold text-[var(--accent)]">
                CPI of 9.25 / 10
              </strong>
              . Passionate about Data Structures &amp; Algorithms, AI/ML, and
              building scalable full-stack applications.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="grid grid-cols-2 sm:inline-flex gap-3 mb-5">
              <Link
                to="/projects"
                className="inline-flex items-center justify-center min-h-[44px] px-3 sm:px-5 py-2.5 rounded-xl text-sm font-semibold whitespace-nowrap bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)] hover:opacity-90 transition-all duration-200 shadow-sm"
              >
                <span>View My Work</span>
                <ArrowRightIcon className="w-4 h-4 ml-1.5 sm:ml-2 shrink-0" />
              </Link>
              <Link
                to="/resume"
                className="inline-flex items-center justify-center min-h-[44px] px-3 sm:px-5 py-2.5 rounded-xl text-sm font-semibold whitespace-nowrap bg-[var(--card)] text-[var(--text)] border border-[var(--border)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-all duration-200 shadow-sm"
              >
                View Resume
              </Link>
            </div>

            {/* Social Profiles */}
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="text-xs font-medium text-[var(--muted)] mr-1">
                Profiles:
              </span>
              {socialProfiles.map(({ name, href, Icon }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={name}
                  title={name}
                  className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-xl bg-[var(--card)] border border-[var(--border)] text-[var(--text)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-all duration-200 shadow-sm"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default Hero;

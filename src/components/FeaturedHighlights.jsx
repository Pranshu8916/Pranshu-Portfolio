import { Link } from 'react-router-dom';
import Container from './Container';
import SectionHeading from './SectionHeading';
import FadeUp from './FadeUp';
import { ArrowRightIcon, ExternalLinkIcon, ShieldIcon } from './Icons';

const highlightStats = [
  { label: 'DSA problems', value: '800+' },
  { label: 'LeetCode rating', value: '1680' },
  { label: 'CodeChef rating', value: '1813' },
  { label: 'CPI (PDEU)', value: '9.25/10' },
];

const FeaturedHighlights = () => {
  return (
    <section
      id="highlights"
      className="py-16 border-b border-[var(--border)] bg-[var(--bg)]"
    >
      <Container>
        <FadeUp>
          <SectionHeading
            eyebrow="At a glance"
            title="Featured highlights"
          />
        </FadeUp>

        {/* 2 columns on mobile, 4 columns on desktop */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {highlightStats.map((stat, idx) => (
            <FadeUp key={stat.label} delay={idx * 50}>
              <div className="h-full bg-[var(--card)] border border-[var(--border)] rounded-2xl p-5 sm:p-6 shadow-sm hover:shadow-lg transition-all duration-200 flex flex-col justify-center">
                <p className="font-display text-2xl sm:text-3xl font-semibold text-[var(--text)] mb-1">
                  {stat.value}
                </p>
                <p className="text-xs font-medium text-[var(--accent)]">
                  {stat.label}
                </p>
              </div>
            </FadeUp>
          ))}
        </div>

        {/* Top Project Spotlight: TRINETRA */}
        <FadeUp delay={150}>
          <div className="bg-[var(--card)] border border-[var(--border)] rounded-2xl p-6 sm:p-8 shadow-sm hover:shadow-lg transition-all duration-200 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-start gap-4 max-w-2xl">
              <div className="hidden sm:flex w-12 h-12 rounded-xl bg-[var(--surface-alt)] border border-[var(--border)] items-center justify-center text-[var(--accent)] shrink-0 mt-0.5">
                <ShieldIcon className="w-6 h-6" />
              </div>
              <div>
                <span className="inline-block text-xs font-medium text-[var(--accent)] bg-[var(--surface-alt)] border border-[var(--border)] px-3 py-1 rounded-full mb-2.5">
                  Top project
                </span>
                <h3 className="font-display text-xl sm:text-2xl font-semibold text-[var(--text)] mb-1.5">
                  TRINETRA – AI Border Security System
                </h3>
                <p className="text-base text-[var(--muted)]">
                  A multi-modal AI border screening workstation built for
                  high-stakes security environments.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                to="/projects#trinetra"
                className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-xl text-sm font-semibold bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)] hover:opacity-90 transition-all duration-200 shadow-sm"
              >
                <span>View project</span>
                <ArrowRightIcon className="w-4 h-4 ml-2" />
              </Link>
              <a
                href="https://trinetra-project-ten.vercel.app/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center min-h-[44px] px-4 py-2.5 rounded-xl text-sm font-medium bg-[var(--surface-alt)] text-[var(--text)] border border-[var(--border)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-all duration-200"
              >
                <span>Live demo</span>
                <ExternalLinkIcon className="w-4 h-4 ml-2" />
              </a>
            </div>
          </div>
        </FadeUp>
      </Container>
    </section>
  );
};

export default FeaturedHighlights;

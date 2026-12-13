import Container from './Container';
import {
  GitHubIcon,
  LinkedInIcon,
  LeetCodeIcon,
  CodeforcesIcon,
  HeartIcon,
} from './Icons';

const socialLinks = [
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

const Footer = () => {
  return (
    <footer className="bg-[var(--card)] border-t border-[var(--border)] py-8 transition-colors duration-200">
      <Container className="flex flex-col items-center text-center gap-4">
        <div className="flex items-center gap-3">
          {socialLinks.map(({ name, href, Icon }) => (
            <a
              key={name}
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={name}
              title={name}
              className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-xl bg-[var(--surface-alt)] border border-[var(--border)] text-[var(--text)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-all duration-200 shadow-sm"
            >
              <Icon className="w-4 h-4" />
            </a>
          ))}
        </div>

        <div className="space-y-1">
          <p className="text-sm font-medium text-[var(--text)] flex items-center justify-center gap-1.5">
            <span>Designed &amp; Built with</span>
            <HeartIcon className="w-3.5 h-3.5 text-[var(--accent)]" />
            <span>by Pranshu Bodara</span>
          </p>
          <p className="text-xs text-[var(--muted)]">
            &copy; {new Date().getFullYear()} All rights reserved.
          </p>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;

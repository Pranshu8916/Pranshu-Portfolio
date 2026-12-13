import { useState } from 'react';
import {
  GitHubIcon,
  ExternalLinkIcon,
  ShieldIcon,
  ChartBarIcon,
  GlobeIcon,
} from './Icons';

const fallbackIcons = {
  shield: ShieldIcon,
  chart: ChartBarIcon,
  globe: GlobeIcon,
};

const ProjectCard = ({ project }) => {
  const [imgError, setImgError] = useState(false);
  const FallbackIcon = fallbackIcons[project.iconType] || GlobeIcon;

  return (
    <article
      id={project.id}
      className="group bg-[var(--card)] border border-[var(--border)] rounded-2xl shadow-sm hover:shadow-lg transition-all duration-200 overflow-hidden flex flex-col"
    >
      {/* 16:9 Preview Image */}
      <div className="relative aspect-video w-full overflow-hidden rounded-t-2xl bg-[var(--surface-alt)] border-b border-[var(--border)]">
        {!imgError && project.image ? (
          <img
            src={project.image}
            alt={`${project.title} preview`}
            loading="lazy"
            decoding="async"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center px-6 text-center bg-gradient-to-br from-[var(--surface-alt)] to-[var(--card)] transition-transform duration-200 group-hover:scale-[1.03]">
            <div className="w-12 h-12 rounded-xl bg-[var(--card)] border border-[var(--border)] flex items-center justify-center text-[var(--accent)] mb-3 shadow-sm">
              <FallbackIcon className="w-6 h-6" />
            </div>
            <p className="font-display text-base font-semibold text-[var(--text)]">
              {project.title}
            </p>
            <p className="text-xs text-[var(--muted)] mt-1">
              {project.category} • 16:9 project preview
            </p>
          </div>
        )}
      </div>

      {/* Card Body */}
      <div className="p-6 sm:p-8 flex-1 flex flex-col">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-5">
          <div>
            <span className="inline-block text-xs font-medium bg-[var(--surface-alt)] text-[var(--accent)] border border-[var(--border)] px-3 py-1 rounded-full mb-2.5">
              {project.category}
            </span>
            <h3 className="font-display text-2xl font-semibold text-[var(--text)] leading-snug">
              {project.title}
            </h3>
            <p className="text-sm font-medium text-[var(--accent)] mt-1">
              {project.role}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            {project.github && project.github !== '#' && (
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center min-h-[44px] px-4 py-2 rounded-xl text-sm font-medium bg-[var(--surface-alt)] text-[var(--text)] border border-[var(--border)] hover:border-[var(--accent)] transition-all duration-200"
              >
                <GitHubIcon className="w-4 h-4 mr-2" />
                GitHub Repo
              </a>
            )}
            {project.live && project.live !== '#' && (
              <a
                href={project.live}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center min-h-[44px] px-4 py-2 rounded-xl text-sm font-medium bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)] hover:opacity-90 transition-all duration-200 shadow-sm"
              >
                <ExternalLinkIcon className="w-4 h-4 mr-2" />
                Live Demo
              </a>
            )}
          </div>
        </div>

        {project.description && (
          <p className="text-base text-[var(--text)] mb-4">
            {project.description}
          </p>
        )}

        <ul className="space-y-2.5 mb-6 text-base text-[var(--muted)]">
          {project.bullets.map((bullet, bulletIdx) => (
            <li key={bulletIdx} className="flex items-start gap-2.5">
              <span
                className="mt-2.5 w-1.5 h-1.5 rounded-full bg-[var(--accent)] shrink-0"
                aria-hidden="true"
              />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>

        {/* Tech Chips */}
        <div className="mt-auto pt-4 border-t border-[var(--border)] flex flex-wrap gap-2">
          {project.tech.map((tech, techIdx) => (
            <span
              key={techIdx}
              className="text-xs font-medium px-3 py-1 rounded-full bg-[var(--surface-alt)] text-[var(--text)] border border-[var(--border)]"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
};

export default ProjectCard;

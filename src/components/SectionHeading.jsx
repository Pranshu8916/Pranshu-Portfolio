const SectionHeading = ({
  eyebrow,
  title,
  subtitle,
  as: HeadingTag = 'h2',
  className = '',
}) => {
  return (
    <div className={`text-left mb-10 ${className}`}>
      {eyebrow && (
        <p className="text-xs font-semibold text-[var(--accent)] mb-2 tracking-normal">
          {eyebrow}
        </p>
      )}
      <HeadingTag className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[var(--text)]">
        {title}
      </HeadingTag>
      <div className="w-12 h-0.5 bg-[var(--accent)] mt-3 rounded-full" />
      {subtitle && (
        <p className="mt-3 text-base text-[var(--muted)] max-w-2xl">
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default SectionHeading;

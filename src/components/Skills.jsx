const skillsData = [
  {
    category: 'Languages',
    items: ['C++', 'C', 'Python', 'JavaScript'],
  },
  {
    category: 'Core CS',
    items: [
      'Data Structures & Algorithms (DSA)',
      'Object-Oriented Programming (OOP)',
      'Operating Systems (OS) & Networks',
    ],
  },
  {
    category: 'AI/ML and Web',
    items: [
      'Next.js & ReactJS',
      'NodeJS & FastAPI',
      'HTML5, CSS3 & Tailwind CSS',
      'PyTorch, OpenCV & FaceNet',
    ],
  },
  {
    category: 'Databases and Tools',
    items: ['MongoDB', 'Git & GitHub', 'Vercel & VS Code'],
  },
];

const Skills = () => {
  return (
    <div id="skills" className="p-5 sm:p-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {skillsData.map((skillGroup) => (
          <div
            key={skillGroup.category}
            className="bg-[var(--card)] border border-[var(--border)] rounded-2xl p-5 sm:p-6 shadow-sm hover:shadow-lg transition-all duration-200"
          >
            <h3 className="font-display text-lg font-semibold text-[var(--text)] pb-3 mb-4 border-b border-[var(--border)] flex items-center justify-between">
              <span>{skillGroup.category}</span>
              <span
                className="w-2 h-2 rounded-full bg-[var(--accent)]"
                aria-hidden="true"
              />
            </h3>

            <div className="flex flex-wrap gap-2">
              {skillGroup.items.map((skill) => (
                <span
                  key={skill}
                  className="px-3.5 py-1.5 rounded-full text-sm font-medium bg-[var(--surface-alt)] text-[var(--text)] border border-[var(--border)] hover:border-[var(--accent)] transition-colors duration-200"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Skills;

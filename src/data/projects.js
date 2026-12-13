export const projectsData = [
  {
    id: 'trinetra',
    title: 'TRINETRA – AI Border Security System',
    role: 'AI / Computer Vision & Full-Stack Engineer',
    category: 'AI & Security',
    image: '/projects/trinetra.png',
    iconType: 'shield',
    tech: ['Python', 'FastAPI', 'Next.js', 'PyTorch', 'OpenCV', 'FaceNet', 'EasyOCR'],
    github: 'https://github.com/Pranshu8916/Trinetra_Project',
    live: 'https://trinetra-project-ten.vercel.app/',
    description:
      'A multi-modal AI border screening workstation built for high-stakes security environments.',
    bullets: [
      'Built a multi-modal AI border screening workstation executing OCR parsing, ELA document tampering detection, and 1:1 facial verification using FaceNet (MTCNN + InceptionResNetV1) in a 1.2s pipeline.',
      'Engineered a Dual-Layer Spatial Trust Engine featuring Geofenced Checkpoints and a Geo-Velocity Anomaly Engine (V = Δd/Δt) to block stolen ID reuse across remote border sectors.',
      'Integrated 2D FFT Moiré passive liveness, deepfake noise analysis, sub-10ms offline RAM caching for 6,400+ Interpol Red Notices, and court-admissible SHA-256 blockchain audit logging.',
    ],
  },
  {
    id: 'dsa-visualizer',
    title: 'DSA Visualizer',
    role: 'Frontend & Algorithm Visualization Creator',
    category: 'Interactive Web Tool',
    image: '/projects/dsa-visualizer.png',
    iconType: 'chart',
    tech: ['ReactJS', 'JavaScript', 'NodeJS', 'CSS3'],
    github: 'https://github.com/Pranshu8916/DSA-Visualizer',
    live: 'https://dsa-visualizer-basic.vercel.app/',
    description:
      'An interactive web application designed to demonstrate step-by-step sorting algorithm executions.',
    bullets: [
      'Engineered a React-based interactive visualizer demonstrating step-by-step execution of 6+ sorting algorithms, including Merge Sort and Quick Sort.',
      'Implemented modular component architecture and managed complex state using React Hooks (useState, useEffect) to dynamically control animation speed and array generation.',
      'Designed a responsive UI that improved user engagement and provided an intuitive learning platform for university students studying algorithms.',
    ],
  },
  {
    id: 'portfolio',
    title: 'Personal Portfolio Website',
    role: 'Full-Stack Developer & Designer',
    category: 'Web Application',
    image: '/projects/portfolio.png',
    iconType: 'globe',
    tech: ['ReactJS', 'JavaScript', 'Tailwind CSS', 'Vite'],
    github: 'https://github.com/Pranshu8916/Pranshu-Portfolio',
    live: 'https://pranshu-portfolio-rho.vercel.app/',
    description:
      'Single-page & multi-route minimal portfolio utilizing modern CSS Flexbox and Grid architectures.',
    bullets: [
      'Designed and developed a responsive single-page & multi-route portfolio utilizing modern CSS Flexbox and CSS Grid architectures for a seamless mobile-first user experience.',
      'Achieved a 95+ score on Google Lighthouse for performance, accessibility, and SEO by optimizing image assets and minifying core JavaScript bundles.',
      'Configured continuous integration and deployment (CI/CD) pipelines using Vercel, allowing for instant updates upon pushing to the main GitHub branch.',
    ],
  },
];

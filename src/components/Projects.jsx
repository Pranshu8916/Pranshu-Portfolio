import Container from './Container';
import SectionHeading from './SectionHeading';
import FadeUp from './FadeUp';
import ProjectCard from './ProjectCard';
import { projectsData } from '../data/projects';

const Projects = () => {
  return (
    <section
      id="projects"
      className="py-16 bg-[var(--bg)] border-y border-[var(--border)]"
    >
      <Container>
        <FadeUp>
          <SectionHeading
            eyebrow="Selected engineering works"
            title="Featured Projects"
          />
        </FadeUp>

        <div className="space-y-8">
          {projectsData.map((project, idx) => (
            <FadeUp key={project.id} delay={idx * 70}>
              <ProjectCard project={project} />
            </FadeUp>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Projects;

import Container from '../components/Container';
import SectionHeading from '../components/SectionHeading';
import FadeUp from '../components/FadeUp';
import ProjectCard from '../components/ProjectCard';
import { projectsData } from '../data/projects';

const ProjectsPage = () => {
  return (
    <section className="py-16 bg-[var(--bg)]">
      <Container>
        <FadeUp>
          <SectionHeading
            as="h1"
            eyebrow="Engineering, AI & full-stack"
            title="My Projects"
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

export default ProjectsPage;

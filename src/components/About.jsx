import Container from './Container';
import SectionHeading from './SectionHeading';
import FadeUp from './FadeUp';

const About = () => {
  return (
    <section id="about" className="py-16 bg-[var(--bg)]">
      <Container>
        <FadeUp>
          <SectionHeading
            eyebrow="Background & metrics"
            title="About me"
          />
        </FadeUp>

        <FadeUp delay={80}>
          <div className="bg-[var(--card)] border border-[var(--border)] rounded-2xl p-6 sm:p-8 shadow-sm hover:shadow-lg transition-all duration-200 space-y-5">
            <p className="text-base text-[var(--text)] leading-relaxed">
              I am a Computer Engineering student at{' '}
              <strong className="font-semibold">
                Pandit Deendayal Energy University (PDEU)
              </strong>{' '}
              pursuing my B.Tech (2024–2028) with an academic CPI of{' '}
              <strong className="font-semibold text-[var(--accent)]">
                9.25 / 10
              </strong>
              . I specialize in Data Structures &amp; Algorithms, AI/ML &amp;
              Forensics, and Full-Stack Web Technologies.
            </p>
            <p className="text-base text-[var(--text)] leading-relaxed">
              My core strength lies in algorithmic problem-solving and computer
              science fundamentals. Solved over{' '}
              <strong className="font-semibold">800+ DSA problems</strong>{' '}
              across major competitive platforms, achieving a LeetCode rating of{' '}
              <strong className="font-semibold text-[var(--accent)]">
                1680
              </strong>
              , CodeChef 4-Star (
              <strong className="font-semibold text-[var(--accent)]">
                1813
              </strong>
              ), and earning{' '}
              <strong className="font-semibold text-[var(--accent)]">
                National Semi-Finalist
              </strong>{' '}
              recognition in{' '}
              <strong className="font-semibold">Flipkart GRiD 8.0</strong>.
            </p>
            <p className="text-base text-[var(--text)] leading-relaxed">
              Beyond competitive programming, I have hands-on experience
              building AI-driven security systems (Trinetra), interactive
              algorithms visualizers, and civic data management systems. I
              actively contribute as a Doubt Solver in Codeforces and local
              coding communities, helping peers understand complex data
              structures and debugging logic.
            </p>
          </div>
        </FadeUp>
      </Container>
    </section>
  );
};

export default About;

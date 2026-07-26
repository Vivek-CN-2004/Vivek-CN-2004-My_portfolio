import FadeIn from './FadeIn';
import ContactButton from './ContactButton';
import AnimatedText from './AnimatedText';
import CyberMatrixCanvas from './CyberMatrixCanvas';

const ABOUT_TEXT =
  "I believe in trusting the learning cycle and improving day by day. I am passionate about developing innovative software solutions, exploring emerging technologies, and challenging myself to be a better developer. I am a Computer Science and Engineering graduate with an interest in contributing to impactful projects, collaborating with talented people, and expanding my knowledge and skills through continuous learning and hands-on experience.";

const AboutSection = () => {
  return (
    <section
      id="about"
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden px-5 sm:px-8 md:px-10 py-20"
    >
      {/* Matrix Code Stream Background Canvas */}
      <CyberMatrixCanvas />

      {/* Background glow ambient circles */}
      <div className="pointer-events-none absolute top-1/4 -left-20 h-72 w-72 rounded-full bg-[#B600A8]/10 blur-3xl" />
      <div className="pointer-events-none absolute bottom-1/4 -right-20 h-72 w-72 rounded-full bg-[#7621B0]/10 blur-3xl" />

      {/* Center content */}
      <div className="relative z-10 flex flex-col items-center gap-10 sm:gap-14 md:gap-16 text-center">
        <FadeIn delay={0} y={40}>
          <h2
            className="hero-heading font-black uppercase leading-none tracking-tight text-[#D7E2EA]"
            style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
          >
            About me
          </h2>
        </FadeIn>

        <div className="flex flex-col items-center gap-12 sm:gap-16 md:gap-20">
          <AnimatedText
            text={ABOUT_TEXT}
            className="font-medium leading-relaxed text-[#D7E2EA] max-w-[680px]"
            style={{ fontSize: 'clamp(1rem, 2vw, 1.35rem)' }}
          />

          {/* Technical Skills Breakdown */}
          <FadeIn delay={0.15} className="w-full max-w-4xl">
            <div className="flex flex-col gap-5 sm:gap-6">
              {[
                {
                  label: 'Languages',
                  items: ['Python', 'Java', 'JavaScript (ES6+)', 'SQL', 'C'],
                },
                {
                  label: 'Frontend',
                  items: ['React.js', 'HTML5', 'CSS3', 'Tailwind CSS'],
                },
                {
                  label: 'Backend & APIs',
                  items: ['FastAPI', 'REST APIs', 'JWT Auth', 'OAuth2', 'Generative AI (GenAI)'],
                },
                {
                  label: 'Databases & BaaS',
                  items: ['PostgreSQL', 'MySQL', 'Supabase', 'Firebase', 'SQLAlchemy', 'Alembic'],
                },
                {
                  label: 'DevOps & Cloud Tools',
                  items: ['Docker', 'Git', 'GitHub', 'Netlify', 'Render', 'Vercel', 'Postman'],
                },
                {
                  label: 'Libraries & ML',
                  items: ['Scikit-learn', 'Pandas', 'NumPy', 'EDA & Feature Engineering'],
                },
                {
                  label: 'Core Computer Science',
                  items: ['Data Structures & Algorithms', 'OOP', 'DBMS', 'Operating Systems', 'Computer Networks', 'Cloud Computing'],
                },
              ].map((group) => (
                <div
                  key={group.label}
                  className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-5 text-left"
                >
                  <span className="text-xs uppercase tracking-widest text-[#D7E2EA]/50 sm:w-48 sm:shrink-0 sm:text-right font-medium">
                    {group.label}
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-[#D7E2EA]/20 bg-[#D7E2EA]/[0.05] px-3.5 py-1 text-sm text-[#D7E2EA]/90 hover:border-[#D7E2EA]/50 hover:text-[#D7E2EA] transition-colors"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </FadeIn>

          <FadeIn delay={0.25}>
            <ContactButton />
          </FadeIn>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;

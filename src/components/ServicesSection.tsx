import FadeIn from './FadeIn';

const SERVICES = [
  {
    number: '01',
    title: 'Backend Engineering & REST APIs',
    description:
      'Robust backend systems and REST APIs built with Python, FastAPI, and SQLAlchemy, integrated with JWT authentication and ORM query optimization.',
  },
  {
    number: '02',
    title: 'Full-Stack Web Development',
    description:
      'High-performance web applications using React.js and modern JavaScript, seamlessly connecting responsive frontends with scalable APIs.',
  },
  {
    number: '03',
    title: 'AI & Machine Learning Solutions',
    description:
      'Production-grade ML models for fraud detection, disease prediction, and text classification built with Python, Scikit-learn, and Pandas.',
  },
  {
    number: '04',
    title: 'Database Architecture & Cloud Deployment',
    description:
      'Relational & BaaS database architectures across PostgreSQL, MySQL, Supabase, and Firebase, containerized with Docker and deployed on Render, Netlify, and Vercel.',
  },
];

const ServicesSection = () => {
  return (
    <section
      id="services"
      className="relative w-full bg-white rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-12 py-16 sm:py-20 md:py-24"
    >
      <FadeIn y={40}>
        <h2
          className="text-center font-black uppercase text-[#0C0C0C] mb-12 sm:mb-16 md:mb-20 leading-none"
          style={{ fontSize: 'clamp(2.5rem, 10vw, 120px)' }}
        >
          Services
        </h2>
      </FadeIn>

      <div className="mx-auto max-w-4xl">
        {SERVICES.map((service, i) => (
          <FadeIn key={service.number} delay={i * 0.08} y={20}>
            <div
              className="flex flex-row items-center gap-5 sm:gap-8 md:gap-10 py-5 sm:py-6 md:py-7 hover:px-4 transition-all duration-300 rounded-2xl hover:bg-[#0C0C0C]/[0.02]"
              style={{
                borderTop: '1px solid rgba(12, 12, 12, 0.12)',
                ...(i === SERVICES.length - 1
                  ? { borderBottom: '1px solid rgba(12, 12, 12, 0.12)' }
                  : {}),
              }}
            >
              <div
                className="shrink-0 font-black text-[#0C0C0C] leading-none"
                style={{ fontSize: 'clamp(2.2rem, 6vw, 80px)' }}
              >
                {service.number}
              </div>

              <div className="group flex flex-col gap-1.5 sm:gap-2 min-w-0 flex-1">
                <h3
                  className="font-bold uppercase text-[#0C0C0C] leading-tight relative inline-block w-fit"
                  style={{ fontSize: 'clamp(0.95rem, 1.8vw, 1.4rem)' }}
                >
                  {service.title}
                  <span className="absolute left-0 -bottom-0.5 h-px w-0 bg-[#0C0C0C]/60 transition-all duration-500 group-hover:w-full" />
                </h3>
                <p
                  className="font-normal leading-relaxed text-[#0C0C0C]/75 max-w-2xl"
                  style={{
                    fontSize: 'clamp(0.8rem, 1.2vw, 1rem)',
                  }}
                >
                  {service.description}
                </p>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
};

export default ServicesSection;

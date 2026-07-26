import FadeIn from './FadeIn';
import CardTilt from './CardTilt';
import { motion } from 'framer-motion';

interface ExperienceItem {
  number: string;
  role: string;
  company: string;
  period: string;
  description: string;
  bullets: string[];
  tech: string[];
}

const EXPERIENCES: ExperienceItem[] = [
  {
    number: '01',
    role: 'Software Development Intern',
    company: 'CONTRIVER',
    period: 'Feb 2025 – Apr 2025',
    description:
      'Engineered an AI-based E-Ticket Fraud Detection System using Python and Machine Learning, achieving 95% detection accuracy across 10,000+ ticket records and reducing fraudulent bookings by 91%.',
    bullets: [
      'Developed high-performance backend modules and integrated MySQL databases.',
      'Optimized application performance and throughput for ticket verification workflows.',
      'Collaborated seamlessly using Git/GitHub version control in an agile development team.',
    ],
    tech: ['Python', 'Machine Learning', 'FastAPI', 'MySQL', 'REST APIs', 'Git/GitHub'],
  },
  {
    number: '02',
    role: 'AI & Machine Learning Intern',
    company: 'Quantum Learning',
    period: 'Apr 2024 – May 2024',
    description:
      'Built, evaluated, and fine-tuned machine learning models using Python and Scikit-learn for classification and regression tasks.',
    bullets: [
      'Performed extensive data preprocessing, outlier detection, and feature engineering.',
      'Conducted exploratory data analysis (EDA) using Pandas and NumPy to uncover key statistical trends.',
      'Documented model accuracy metrics, confusion matrices, and optimization workflows.',
    ],
    tech: ['Python', 'Scikit-learn', 'Pandas', 'NumPy', 'EDA', 'Machine Learning'],
  },
];

const EDUCATION = [
  {
    degree: 'Bachelor of Engineering — Computer Science & Engineering',
    institution: 'Maharaja Institute of Technology, Thandavapura',
    period: '2022 – 2026',
    score: 'CGPA: 8.5 / 10',
  },
  {
    degree: 'Pre-University College (PCMB)',
    institution: 'STG Pre-University College, Chinakuruli',
    period: '2020 – 2022',
    score: 'Percentage: 93%',
  },
];

const ExperienceSection = () => {
  return (
    <section
      id="experience"
      className="relative z-10 w-full bg-[#0C0C0C] px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32"
    >
      <FadeIn y={40}>
        <h2
          className="hero-heading text-center font-black uppercase tracking-tight leading-none mb-16 sm:mb-20 md:mb-28 text-[#D7E2EA]"
          style={{ fontSize: 'clamp(2.5rem, 10vw, 130px)' }}
        >
          Experience
        </h2>
      </FadeIn>

      {/* Experience list */}
      <div className="mx-auto max-w-5xl flex flex-col gap-12 sm:gap-16 mb-24">
        {EXPERIENCES.map((exp, i) => (
          <FadeIn key={exp.number} delay={i * 0.12} x={-30} y={0}>
            <CardTilt maxTilt={6}>
              <div className="group rounded-[32px] sm:rounded-[40px] border border-[#D7E2EA]/20 bg-[#141418] p-6 sm:p-8 md:p-10 flex flex-col gap-6 transition-all duration-300 hover:border-[#B600A8]/50 hover:bg-[#181820] shadow-xl">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#D7E2EA]/10 pb-6">
                  <div>
                    <span className="text-xs uppercase tracking-widest text-[#D7E2EA]/50 font-medium">
                      {exp.period}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-bold uppercase text-[#D7E2EA] mt-1 group-hover:text-white transition-colors">
                      {exp.role} <span className="text-[#D7E2EA]/50 font-normal">@ {exp.company}</span>
                    </h3>
                  </div>
                  <div className="shrink-0 text-3xl font-black text-[#D7E2EA]/30 group-hover:text-[#B600A8]/80 transition-colors">
                    {exp.number}
                  </div>
                </div>

                <p className="text-[#D7E2EA]/90 text-sm sm:text-base leading-relaxed">
                  {exp.description}
                </p>

                <ul className="flex flex-col gap-2.5 text-xs sm:text-sm text-[#D7E2EA]/75">
                  {exp.bullets.map((b, bulletIdx) => (
                    <motion.li
                      key={b}
                      initial={{ opacity: 0, x: -15 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 + bulletIdx * 0.08, duration: 0.4 }}
                      className="flex items-start gap-2.5"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-[#B600A8] shrink-0 mt-2 group-hover:scale-125 transition-transform" />
                      <span>{b}</span>
                    </motion.li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2 pt-2">
                  {exp.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-[#D7E2EA]/15 bg-[#D7E2EA]/[0.04] px-3.5 py-1 text-xs text-[#D7E2EA]/80 transition-all duration-300 hover:border-[#D7E2EA]/40 hover:text-white hover:bg-[#D7E2EA]/10"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </CardTilt>
          </FadeIn>
        ))}
      </div>

      {/* Education & Credentials heading */}
      <FadeIn y={40}>
        <h3 className="text-center font-bold uppercase tracking-widest text-[#D7E2EA]/70 text-lg sm:text-xl mb-12">
          Education & Credentials
        </h3>
      </FadeIn>

      <div className="mx-auto max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-6">
        {EDUCATION.map((edu, i) => (
          <FadeIn key={edu.degree} delay={i * 0.12} x={i % 2 === 0 ? -25 : 25} y={0}>
            <CardTilt maxTilt={6} className="h-full">
              <div className="group rounded-[28px] border border-[#D7E2EA]/20 bg-[#141418] p-6 sm:p-8 flex flex-col justify-between gap-4 h-full transition-all duration-300 hover:border-[#B600A8]/50 hover:bg-[#181820] shadow-xl">
                <div>
                  <span className="text-xs uppercase tracking-widest text-[#D7E2EA]/50 font-medium">
                    {edu.period}
                  </span>
                  <h4 className="text-lg font-bold uppercase text-[#D7E2EA] mt-1 mb-2 group-hover:text-white transition-colors">
                    {edu.degree}
                  </h4>
                  <p className="text-sm text-[#D7E2EA]/70">{edu.institution}</p>
                </div>
                <div className="inline-block self-start rounded-full border border-[#D7E2EA]/30 bg-[#D7E2EA]/10 px-4 py-1.5 text-xs font-semibold text-[#D7E2EA] group-hover:border-[#B600A8] group-hover:bg-[#B600A8]/20 transition-colors">
                  {edu.score}
                </div>
              </div>
            </CardTilt>
          </FadeIn>
        ))}
      </div>
    </section>
  );
};

export default ExperienceSection;

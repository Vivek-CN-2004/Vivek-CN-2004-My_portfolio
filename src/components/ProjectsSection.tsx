import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { Github, ExternalLink, BookOpen, CheckCircle2, ShieldCheck } from 'lucide-react';
import FadeIn from './FadeIn';
import CardTilt from './CardTilt';

interface ProjectData {
  number: string;
  category: string;
  domainCategory: 'AI & MACHINE LEARNING' | 'FULL-STACK & WEB' | 'CLOUD & GIS';
  name: string;
  description: string;
  bullets: string[];
  metrics: string[];
  tech: string[];
  githubUrl: string;
  liveUrl?: string;
  publicationUrl?: string;
}

const PROJECTS: ProjectData[] = [
  {
    number: '01',
    category: 'Python | FastAPI | React | Firebase | Springer Published',
    domainCategory: 'AI & MACHINE LEARNING',
    name: 'Namma Raitha – Smart Agriculture Platform',
    description:
      'Developed a production-ready smart agriculture platform connecting farmers and buyers with AI-powered crop disease prediction, multilingual support, and real-time marketplace features. Published a Springer Publication based on the project and deployed the application using FastAPI and React.',
    bullets: [
      'Published Springer Publication based on novel smart agriculture architecture.',
      'AI-powered crop disease prediction engine with instant treatment suggestions.',
      'Multilingual support enabling seamless location-based farmer and buyer trading.',
      'Deployed application using FastAPI backend and React frontend with Firebase integration.',
    ],
    metrics: ['✓ Springer Published', '✓ AI Disease Engine', '✓ Real-time Marketplace'],
    tech: ['Python', 'FastAPI', 'React', 'Firebase', 'REST APIs'],
    githubUrl: 'https://github.com/Vivek-CN-2004/Centralized-System-For-FarmerV2.git',
    liveUrl: 'https://namma-raitha-f.vercel.app/',
    publicationUrl: 'https://share.google/L1V8cqkujZ5PABjXy',
  },
  {
    number: '02',
    category: 'Python | Random Forest | SVM | MySQL | Live Demo',
    domainCategory: 'AI & MACHINE LEARNING',
    name: 'SecureTrail AI – E-Ticket Fraud Detection System',
    description:
      'Built an AI-powered fraud detection system achieving 95% detection accuracy across 10,000+ ticket records, reducing fraudulent bookings by 91%. Developed secure ticket verification workflows with machine learning models, MySQL integration, and real-time fraud analysis.',
    bullets: [
      'Built an AI fraud detection model achieving 95% accuracy across 10,000+ ticket records.',
      'Reduced fraudulent ticket bookings by 91% using Random Forest and SVM classifiers.',
      'Developed secure ticket verification workflows with real-time fraud analysis.',
      'Integrated MySQL database backend with optimized verification queries.',
    ],
    metrics: ['✓ 95% Detection Accuracy', '✓ 10,000+ Tickets Tested', '✓ 91% Fraud Reduction'],
    tech: ['Python', 'Random Forest', 'SVM', 'MySQL', 'Machine Learning'],
    githubUrl: 'https://github.com/Vivek-CN-2004/SecureTrail-AI',
    liveUrl: 'https://securetrail-ai.onrender.com',
  },
  {
    number: '03',
    category: 'FastAPI | React | Leaflet | OpenStreetMap | GitHub',
    domainCategory: 'CLOUD & GIS',
    name: 'Smart Agriculture Location Intelligence Hub',
    description:
      'Developed a 5-tier location intelligence platform with interactive GIS maps, proximity search, and AI-powered farming recommendations. Integrated real-time weather, water reservoir monitoring, village-level environmental telemetry, and location-based farmer–buyer discovery.',
    bullets: [
      'Developed a 5-tier location intelligence platform with interactive Leaflet & OpenStreetMap GIS maps.',
      'Proximity search and AI-powered agricultural recommendations.',
      'Integrated real-time weather and water reservoir telemetry monitoring.',
      'Village-level environmental telemetry and location-based farmer-buyer discovery.',
    ],
    metrics: ['✓ 5-Tier GIS Architecture', '✓ Proximity Telemetry Engine'],
    tech: ['FastAPI', 'React', 'Leaflet', 'OpenStreetMap', 'GIS Telemetry'],
    githubUrl: 'https://github.com/Vivek-CN-2004/Centralized-System-For-FarmerV2.git',
  },
  {
    number: '04',
    category: 'Python | Machine Learning | NLP | Scikit-learn',
    domainCategory: 'AI & MACHINE LEARNING',
    name: 'Veritas AI – Fake News Detection',
    description:
      'An AI-driven solution for detection of fake news using natural language processing and machine learning classification algorithms to verify article credibility.',
    bullets: [
      'Automated headline and text credibility verification engine using NLP.',
      'Feature extraction with TF-IDF vectorization and text preprocessing.',
      'Supervised classification models for real-time fake news detection.',
    ],
    metrics: ['✓ NLP Credibility Analysis', '✓ TF-IDF Real-Time Engine'],
    tech: ['Python', 'Machine Learning', 'NLP', 'Scikit-learn', 'Pandas'],
    githubUrl: 'https://github.com/Vivek-CN-2004/VERITAS-AI-fake-news-detection-.git',
  },
  {
    number: '05',
    category: 'Python | FastAPI | React | Sensor Telemetry',
    domainCategory: 'CLOUD & GIS',
    name: 'AeroSense AI – Intelligent Air Quality Advisor',
    description:
      'An intelligent air quality monitoring and advisory platform utilizing environmental sensor data telemetry and predictive AI trend algorithms.',
    bullets: [
      'Real-time environmental sensor telemetry monitoring for AQI pollutants.',
      'Predictive AI model forecasting air quality trends.',
      'Intelligent health advisory recommendations based on air quality metrics.',
    ],
    metrics: ['✓ Real-Time AQI Telemetry', '✓ Predictive AI Trends'],
    tech: ['Python', 'FastAPI', 'React', 'Scikit-learn', 'Telemetry'],
    githubUrl: 'https://github.com/Vivek-CN-2004/aerosense-ai-app.git',
  },
  {
    number: '06',
    category: 'Python | React | MySQL | Full-Stack',
    domainCategory: 'FULL-STACK & WEB',
    name: 'Student Monitoring System',
    description:
      'A software application for tracking, monitoring, and managing student academic performance, attendance telemetry, and analytical reporting.',
    bullets: [
      'Centralized student database management and attendance logging.',
      'Interactive analytics dashboard for student performance metrics.',
      'Role-based access control for students and faculty members.',
    ],
    metrics: ['✓ Centralized Performance Analytics', '✓ Role-Based Access Control'],
    tech: ['Python', 'React', 'MySQL', 'REST APIs'],
    githubUrl: 'https://github.com/Vivek-CN-2004/Student-Monitoring-System',
  },
];

interface ProjectCardProps {
  project: ProjectData;
  index: number;
}

const ProjectCard = ({ project, index }: ProjectCardProps) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start end', 'start start'],
  });

  // Progressive Desktop Card Scaling (Project 1 = 1.0, Project 2 = 0.97, Project 3 = 0.94...)
  const baseScale = isMobile ? 1 : Math.max(0.88, 1 - index * 0.022);
  const targetScale = isMobile ? 1 : Math.max(0.85, baseScale - 0.02);
  const scale = useTransform(scrollYProgress, [0, 1], [1, targetScale]);

  return (
    <div
      ref={cardRef}
      className={`h-auto w-full mb-8 sm:mb-12 ${isMobile ? 'relative' : 'sticky top-20 md:top-28'}`}
      style={isMobile ? {} : { top: `${80 + index * 26}px` }}
    >
      <motion.article style={{ scale }} className="origin-top mx-auto w-full">
        <CardTilt maxTilt={isMobile ? 0 : 4}>
          <div className="flex flex-col gap-5 rounded-[28px] sm:rounded-[36px] md:rounded-[48px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-5 sm:p-8 md:p-10 shadow-2xl">
            {/* Header: Number, Category, Title, Action Links */}
            <div className="flex flex-col sm:flex-row items-start justify-between gap-5 sm:gap-6">
              <div className="flex flex-row items-start gap-4 sm:gap-6 md:gap-8 min-w-0 flex-1">
                <div
                  className="shrink-0 font-black text-[#D7E2EA] leading-none"
                  style={{ fontSize: 'clamp(2.2rem, 7vw, 100px)' }}
                >
                  {project.number}
                </div>

                <div className="flex flex-col gap-1.5 sm:gap-2 pt-1 min-w-0 flex-1">
                  <span
                    className="font-light uppercase tracking-widest text-[#D7E2EA]/60 break-words"
                    style={{ fontSize: 'clamp(0.65rem, 1vw, 0.95rem)' }}
                  >
                    {project.category}
                  </span>
                  <h3
                    className="font-bold uppercase text-[#D7E2EA] leading-tight break-words"
                    style={{ fontSize: 'clamp(1.1rem, 2vw, 2rem)' }}
                  >
                    {project.name}
                  </h3>
                </div>
              </div>

              {/* Action Links */}
              <div className="flex flex-wrap items-center gap-2 sm:gap-3 shrink-0 w-full sm:w-auto justify-start sm:justify-end">
                {project.publicationUrl && (
                  <a
                    href={project.publicationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/50 bg-amber-500/15 px-3.5 sm:px-4 py-1.5 sm:py-2 text-xs font-semibold text-amber-300 hover:bg-amber-500/25 transition-all hover:scale-105"
                  >
                    <BookOpen size={13} /> Springer Paper
                  </a>
                )}

                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#D7E2EA]/40 bg-[#D7E2EA]/10 px-3.5 sm:px-4 py-1.5 sm:py-2 text-xs font-semibold text-[#D7E2EA] hover:border-[#D7E2EA]/80 hover:bg-[#D7E2EA]/20 transition-all hover:scale-105"
                >
                  <Github size={13} /> GitHub
                </a>

                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full px-4 sm:px-5 py-1.5 sm:py-2 text-xs font-semibold uppercase tracking-wider text-white transition-all hover:scale-105"
                    style={{
                      background:
                        'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)',
                      boxShadow: '0px 2px 4px rgba(181, 1, 167, 0.3)',
                    }}
                  >
                    <ExternalLink size={13} /> Live Demo
                  </a>
                )}
              </div>
            </div>

            {/* Compact Horizontal Achievements Row */}
            {project.metrics && project.metrics.length > 0 && (
              <div className="flex flex-wrap items-center gap-2 pt-3 pb-1 border-t border-[#D7E2EA]/15">
                <span className="text-[10px] uppercase tracking-wider text-[#D7E2EA]/50 font-semibold mr-1 flex items-center gap-1">
                  <ShieldCheck size={13} className="text-emerald-400" /> Key Metrics:
                </span>
                {project.metrics.map((m) => (
                  <span
                    key={m}
                    className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-0.5 text-[11px] sm:text-xs text-emerald-300 font-mono font-semibold tracking-wide"
                  >
                    {m}
                  </span>
                ))}
              </div>
            )}

            {/* Project Description */}
            <p className="text-xs sm:text-sm md:text-base text-[#D7E2EA]/90 leading-relaxed max-w-4xl pt-1">
              {project.description}
            </p>

            {/* Key Features Bullet Points */}
            <div className="flex flex-col gap-2 bg-[#141418] rounded-2xl p-4 sm:p-5 border border-[#D7E2EA]/10">
              <span className="text-[11px] sm:text-xs uppercase tracking-wider text-[#D7E2EA]/50 font-semibold mb-1">
                Key Architecture & Features
              </span>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs sm:text-sm text-[#D7E2EA]/85">
                {project.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2">
                    <CheckCircle2 size={14} className="text-[#D7E2EA]/60 shrink-0 mt-0.5" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tech Badges */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="text-[11px] uppercase tracking-wider text-[#D7E2EA]/40 font-medium mr-2">
                Technologies:
              </span>
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-[#D7E2EA]/20 bg-[#D7E2EA]/[0.08] px-3 py-0.5 sm:py-1 text-[11px] sm:text-xs text-[#D7E2EA]/90 font-medium"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </CardTilt>
      </motion.article>
    </div>
  );
};

const ProjectsSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeFilter, setActiveFilter] = useState<string>('ALL');

  const categories = ['ALL', 'AI & MACHINE LEARNING', 'FULL-STACK & WEB', 'CLOUD & GIS'];

  const filteredProjects =
    activeFilter === 'ALL'
      ? PROJECTS
      : PROJECTS.filter((p) => p.domainCategory === activeFilter);

  return (
    <section
      id="projects"
      className="relative z-10 -mt-10 sm:-mt-12 md:-mt-14 w-full rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] bg-[#0C0C0C] px-3.5 sm:px-6 md:px-10 pt-16 sm:pt-24 md:pt-32 pb-24"
    >
      <FadeIn y={40}>
        <h2
          className="hero-heading text-center font-black uppercase tracking-tight leading-none mb-8 sm:mb-10 text-[#D7E2EA]"
          style={{ fontSize: 'clamp(2.5rem, 11vw, 160px)' }}
        >
          Projects
        </h2>
      </FadeIn>

      {/* Interactive Category Filter Bar */}
      <FadeIn delay={0.15} y={20}>
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-12 sm:mb-20 max-w-4xl mx-auto">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`rounded-full px-4 sm:px-5 py-2 sm:py-2.5 text-[11px] sm:text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                activeFilter === cat
                  ? 'border-2 border-[#B600A8] bg-[#B600A8] text-white shadow-[0_0_15px_rgba(182,0,168,0.5)] scale-105'
                  : 'border border-[#D7E2EA]/20 bg-[#141418] text-[#D7E2EA]/70 hover:border-[#D7E2EA]/50 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </FadeIn>

      <div ref={containerRef} className="mx-auto max-w-7xl">
        <AnimatePresence mode="wait">
          {filteredProjects.map((project, i) => (
            <ProjectCard
              key={project.number}
              project={project}
              index={i}
            />
          ))}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default ProjectsSection;

import { useEffect, useRef, useState } from 'react';
import { Eye, Code2, Cpu, Terminal, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import FadeIn from './FadeIn';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Projects', href: '#projects' },
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Services', href: '#services' },
  { label: 'Certificates', href: '#certificates' },
  { label: 'Contacts', href: '#contact' },
];

const HeroSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Active navigation section highlight while scrolling
  useEffect(() => {
    const sectionIds = ['home', 'projects', 'about', 'experience', 'services', 'certificates', 'contact'];
    
    const handleScroll = () => {
      const scrollPos = window.scrollY + 250;
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Cyber Constellation Particle Wave Canvas (60 FPS Background Motion)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // 36 glowing constellation particles
    const particleCount = 36;
    const colors = ['#B600A8', '#3B82F6', '#EC4899', '#7621B0'];
    const particles: {
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;
      alpha: number;
      color: string;
    }[] = [];

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        radius: Math.random() * 2.2 + 1,
        alpha: Math.random() * 0.2 + 0.08,
        color: colors[i % colors.length],
      });
    }

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p1 = particles[i];
        p1.x += p1.vx;
        p1.y += p1.vy;

        if (p1.x < 0 || p1.x > width) p1.vx *= -1;
        if (p1.y < 0 || p1.y > height) p1.vy *= -1;

        ctx.beginPath();
        ctx.arc(p1.x, p1.y, p1.radius, 0, Math.PI * 2);
        ctx.fillStyle = p1.color;
        ctx.globalAlpha = p1.alpha;
        ctx.fill();

        // Connecting lines between nearby constellation particles (< 140px)
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 140) {
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = '#B600A8';
            ctx.globalAlpha = 0.15 * (1 - dist / 140);
            ctx.lineWidth = 0.85;
            ctx.stroke();
          }
        }
      }

      ctx.globalAlpha = 1.0;
      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <section id="home" ref={sectionRef} className="relative min-h-screen w-full overflow-hidden bg-[#0C0C0C]">
      {/* Cyber Constellation Particles Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full pointer-events-none z-0" />

      {/* Aurora / Slow Moving Gradient Mesh Background (24s loop) */}
      <div
        className="pointer-events-none absolute -top-40 -left-40 h-[600px] w-[600px] rounded-full bg-[#B600A8]/12 blur-[140px]"
        style={{ animation: 'auroraMesh 24s ease-in-out infinite alternate' }}
      />
      <div
        className="pointer-events-none absolute top-1/3 -right-40 h-[600px] w-[600px] rounded-full bg-[#3B82F6]/12 blur-[140px]"
        style={{ animation: 'auroraMesh 20s ease-in-out infinite alternate-reverse' }}
      />
      <div
        className="pointer-events-none absolute bottom-0 left-1/4 h-[500px] w-[500px] rounded-full bg-[#EC4899]/10 blur-[130px]"
        style={{ animation: 'auroraMesh 28s ease-in-out infinite alternate' }}
      />

      {/* Subtle Grid texture overlay */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#ffffff04_1px,transparent_1px),linear-gradient(to_bottom,#ffffff04_1px,transparent_1px)] bg-[size:4rem_4rem] z-0" />

      {/* Content layer */}
      <div className="relative z-10 flex min-h-screen flex-col">
        {/* Top Navbar */}
        <FadeIn delay={0} y={-20}>
          <div className="flex items-center justify-between px-6 md:px-12 pt-6 md:pt-8 max-w-7xl mx-auto w-full">
            <a href="#home" className="text-xl md:text-2xl font-black tracking-wider text-[#D7E2EA]">
              Vivek<span className="text-[#B600A8]">.</span>
            </a>

            {/* Desktop Navigation Links (hidden on mobile, visible on md screens) */}
            <div className="hidden md:flex items-center gap-8 lg:gap-12">
              <ul className="flex items-center gap-6 lg:gap-8 font-medium text-xs lg:text-sm uppercase tracking-[0.18em] text-[#D7E2EA]/80">
                {NAV_LINKS.map((link) => {
                  const targetId = link.href.replace('#', '');
                  const isActive = activeSection === targetId;

                  return (
                    <li key={link.label} className="relative">
                      <a
                        href={link.href}
                        className={`transition-colors duration-300 hover:text-white px-1 py-1 block ${
                          isActive ? 'text-white font-semibold' : 'text-[#D7E2EA]/75'
                        }`}
                      >
                        {link.label}
                        {isActive && (
                          <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 h-1.5 w-1.5 rounded-full bg-[#B600A8] shadow-[0_0_8px_#B600A8] transition-all duration-300" />
                        )}
                      </a>
                    </li>
                  );
                })}
              </ul>

              <a
                href="mailto:vivekvicky544957@gmail.com"
                className="inline-flex items-center rounded-full border border-[#D7E2EA]/30 bg-[#D7E2EA]/10 px-5 py-2 text-xs font-semibold uppercase tracking-widest text-[#D7E2EA] hover:bg-[#D7E2EA]/20 transition-all hover:scale-105"
              >
                Email me
              </a>
            </div>

            {/* Mobile Hamburger Menu Toggle Button (visible on mobile only) */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden flex items-center justify-center p-2.5 rounded-xl border border-[#D7E2EA]/20 bg-[#141418] text-[#D7E2EA] hover:text-white hover:border-[#B600A8] transition-all"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </FadeIn>

        {/* Mobile Animated Dropdown Navigation Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="md:hidden z-50 overflow-hidden bg-[#0C0C0C]/95 border-b border-[#B600A8]/30 backdrop-blur-2xl px-6 py-6"
            >
              <ul className="flex flex-col gap-4 font-semibold text-sm uppercase tracking-[0.2em] text-[#D7E2EA]">
                {NAV_LINKS.map((link) => {
                  const targetId = link.href.replace('#', '');
                  const isActive = activeSection === targetId;

                  return (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`flex items-center justify-between py-2 border-b border-[#D7E2EA]/10 transition-colors ${
                          isActive ? 'text-[#B600A8] font-bold' : 'text-[#D7E2EA]/80'
                        }`}
                      >
                        <span>{link.label}</span>
                        {isActive && <span className="h-2 w-2 rounded-full bg-[#B600A8]" />}
                      </a>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-6 pt-2">
                <a
                  href="mailto:vivekvicky544957@gmail.com"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex w-full items-center justify-center rounded-full border border-[#B600A8] bg-[#B600A8]/20 px-6 py-3 text-xs font-bold uppercase tracking-widest text-white hover:bg-[#B600A8]"
                >
                  Email me
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main Hero Body */}
        <div className="flex-1 flex items-center justify-center py-10 md:py-16">
          <div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            
            {/* Left Column: Text, Specialized Tech Pills & Action Buttons */}
            <div className="lg:col-span-7 flex flex-col items-start justify-center text-left">
              <FadeIn delay={0.2} y={20}>
                <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 backdrop-blur-md">
                  <span className="h-2 w-2 rounded-full bg-emerald-400 animate-ping" />
                  <span className="text-xs sm:text-sm font-semibold uppercase tracking-widest text-emerald-300">
                    Hi 👋, I&apos;m Vivek C N
                  </span>
                </div>
              </FadeIn>

              <FadeIn delay={0.4} y={30}>
                <h1
                  className="font-black uppercase leading-[0.92] tracking-tight text-[#D7E2EA] mb-4"
                  style={{ fontSize: 'clamp(2.1rem, 4.4vw, 4.6rem)' }}
                >
                  SOFTWARE ENGINEER<br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-[#D7E2EA] to-[#B600A8]">
                    BUILDING AI-POWERED<br />FULL-STACK APPLICATIONS
                  </span>
                </h1>
              </FadeIn>

              <FadeIn delay={0.6} y={20}>
                <p className="text-sm sm:text-base text-[#D7E2EA]/75 leading-relaxed max-w-xl mb-6 font-light">
                  I believe in trusting the learning cycle and improving day by day. I am passionate about developing innovative software solutions, exploring emerging technologies, and challenging myself to be a better developer.
                </p>
              </FadeIn>

              {/* Clean Tech Pills Row in Dedicated Position */}
              <FadeIn delay={0.65} y={20}>
                <div className="flex flex-wrap items-center gap-2.5 mb-8">
                  <div className="inline-flex items-center gap-2 rounded-full border border-[#B600A8]/40 bg-[#B600A8]/10 px-3.5 py-1.5 backdrop-blur-md text-xs font-semibold text-[#D7E2EA]">
                    <Terminal size={14} className="text-[#B600A8]" />
                    <span>Python & FastAPI</span>
                  </div>
                  <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/40 bg-blue-500/10 px-3.5 py-1.5 backdrop-blur-md text-xs font-semibold text-[#D7E2EA]">
                    <Code2 size={14} className="text-blue-400" />
                    <span>React & Full-Stack</span>
                  </div>
                  <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-3.5 py-1.5 backdrop-blur-md text-xs font-semibold text-[#D7E2EA]">
                    <Cpu size={14} className="text-emerald-400" />
                    <span>AI & Machine Learning</span>
                  </div>
                </div>
              </FadeIn>

              {/* Action Buttons: View My Projects, Get in Touch & View Resume */}
              <FadeIn delay={0.75} y={20}>
                <div className="flex flex-wrap items-center gap-3.5">
                  <a
                    href="#projects"
                    className="inline-flex items-center justify-center rounded-full border-2 border-[#D7E2EA] px-7 py-3.5 text-xs sm:text-sm font-bold uppercase tracking-wider text-[#D7E2EA] hover:bg-[#D7E2EA] hover:text-[#0C0C0C] transition-all duration-300 hover:scale-105"
                  >
                    VIEW MY PROJECTS
                  </a>
                  <a
                    href="#contact"
                    className="inline-flex items-center justify-center rounded-full px-7 py-3.5 text-xs sm:text-sm font-bold uppercase tracking-wider text-white transition-all duration-300 hover:scale-105"
                    style={{
                      background:
                        'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)',
                      boxShadow: '0px 4px 12px rgba(181, 1, 167, 0.35)',
                    }}
                  >
                    GET IN TOUCH
                  </a>
                  <a
                    href="/Vivek_CN_Resume.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-[#B600A8] bg-[#B600A8]/20 px-7 py-3.5 text-xs sm:text-sm font-bold uppercase tracking-wider text-white hover:bg-[#B600A8] transition-all duration-300 hover:scale-105"
                  >
                    <Eye size={16} />
                    <span>View Resume</span>
                  </a>
                </div>
              </FadeIn>
            </div>

            {/* Right Column: Clean Profile Image Frame */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <FadeIn delay={0.5} y={30} className="w-full max-w-[280px] sm:max-w-[340px] md:max-w-[370px]">
                <div className="relative group">

                  {/* Soft Radial Depth Glow Behind Profile Image */}
                  <div className="absolute -inset-8 rounded-full bg-gradient-to-r from-[#B600A8]/20 via-[#7621B0]/20 to-[#3B82F6]/20 blur-[90px] pointer-events-none" />

                  {/* Soft Outer Breathing Glow (Breathing Pulse Animation) */}
                  <div
                    className="absolute -inset-1 rounded-[30px] bg-gradient-to-tr from-[#B600A8] via-[#7621B0] via-[#3B82F6] to-[#EC4899] opacity-40 blur-xl group-hover:opacity-75 transition-opacity duration-500 pointer-events-none"
                    style={{ animation: 'glowBreathing 4s ease-in-out infinite' }}
                  />

                  {/* Animated Rotating Gradient Border Frame */}
                  <div className="relative p-[2px] rounded-[28px] overflow-hidden">
                    <div
                      className="absolute inset-[-100%] bg-[conic-gradient(from_0deg,#B600A8,#7621B0,#3B82F6,#EC4899,#B600A8)] opacity-90"
                      style={{
                        animation: 'rotateGradient 10s linear infinite',
                        willChange: 'transform',
                      }}
                    />

                    {/* Clean Image Container with Smooth 1.02x Hover Scale */}
                    <div className="relative overflow-hidden rounded-[26px] bg-[#0C0C0C]">
                      <img
                        src="/vivek_profile.jpg"
                        alt="Vivek C N"
                        className="w-full h-auto object-cover max-h-[440px] object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                      />
                      {/* Subtle Bottom Gradient Fade Overlay */}
                      <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0C0C0C] via-[#0C0C0C]/40 to-transparent pointer-events-none" />
                    </div>
                  </div>
                </div>
              </FadeIn>
            </div>

          </div>
        </div>
      </div>

      {/* Global CSS Keyframes */}
      <style>{`
        @keyframes rotateGradient {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }

        @keyframes glowBreathing {
          0%, 100% { opacity: 0.35; transform: scale(0.98); }
          50% { opacity: 0.65; transform: scale(1.02); }
        }

        @keyframes auroraMesh {
          0% { transform: translate(0px, 0px) scale(1); }
          50% { transform: translate(30px, -40px) scale(1.1); }
          100% { transform: translate(-20px, 20px) scale(0.95); }
        }

        @media (prefers-reduced-motion: reduce) {
          *, ::before, ::after {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>
    </section>
  );
};

export default HeroSection;

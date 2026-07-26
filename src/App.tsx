import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import ExperienceSection from './components/ExperienceSection';
import ProjectsSection from './components/ProjectsSection';
import ServicesSection from './components/ServicesSection';
import CertificatesSection from './components/CertificatesSection';
import ContactSection from './components/ContactSection';
import BackToTop from './components/BackToTop';
import CursorGlow from './components/CursorGlow';

const App = () => {
  return (
    <main
      className="relative w-full"
      style={{ overflowX: 'clip', background: '#0C0C0C' }}
    >
      <CursorGlow />
      <HeroSection />
      <AboutSection />
      <ExperienceSection />
      <ProjectsSection />
      <ServicesSection />
      <CertificatesSection />
      <ContactSection />
      <BackToTop />
    </main>
  );
};

export default App;

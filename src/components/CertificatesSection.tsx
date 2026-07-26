import { Award, ExternalLink, ShieldCheck, FileText } from 'lucide-react';
import FadeIn from './FadeIn';
import CardTilt from './CardTilt';

interface Certificate {
  id: string;
  title: string;
  organization: string;
  date: string;
  credentialId?: string;
  verifyUrl?: string;
  category: string;
}

const CERTIFICATES: Certificate[] = [
  {
    id: '01',
    title: 'Google Cloud Career Launchpad – Cloud Engineer Track',
    organization: 'Google Cloud Learning Services',
    date: '15 May 2026',
    credentialId: '0tng1jmL',
    verifyUrl: '/Google_Cloud_Certificate.pdf',
    category: 'Cloud Infrastructure',
  },
  {
    id: '02',
    title: 'Machine Learning with Python',
    organization: 'Cognitive Class (IBM Developer Skills Network)',
    date: 'May 8, 2025',
    credentialId: 'ML0101EN',
    verifyUrl: 'https://courses.cognitiveclass.ai/certificates/1727f3e8656c45fdb91c2121ec319a40',
    category: 'AI & Machine Learning',
  },
  {
    id: '03',
    title: 'React - The Complete Guide 2025 (incl. Next.js, Redux)',
    organization: 'Udemy (Academind by Maximilian Schwarzmüller)',
    date: 'April 8, 2025',
    credentialId: 'UC-77c7e904-532f-4e81-99a4-043be998720b',
    verifyUrl: 'https://ude.my/UC-77c7e904-532f-4e81-99a4-043be998720b',
    category: 'Frontend Engineering',
  },
  {
    id: '04',
    title: 'Cloud Computing Fundamentals',
    organization: 'Infosys Springboard',
    date: '2024',
    credentialId: 'INFOSYS-CLOUD-2024',
    category: 'DevOps & Cloud',
  },
  {
    id: '05',
    title: 'Python Fundamentals',
    organization: 'Infosys Springboard',
    date: '2023',
    credentialId: 'INFOSYS-PY-2023',
    category: 'Programming Languages',
  },
  {
    id: '06',
    title: 'Programming in C',
    organization: 'Infosys Springboard',
    date: '2023',
    credentialId: 'INFOSYS-C-2023',
    category: 'Systems Programming',
  },
];

const CertificatesSection = () => {
  return (
    <section
      id="certificates"
      className="relative z-10 w-full bg-[#0C0C0C] px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32"
    >
      <FadeIn y={40}>
        <h2
          className="hero-heading text-center font-black uppercase tracking-tight leading-none mb-16 sm:mb-20 text-[#D7E2EA]"
          style={{ fontSize: 'clamp(2.5rem, 10vw, 130px)' }}
        >
          Certifications
        </h2>
      </FadeIn>

      <div className="mx-auto max-w-7xl grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {CERTIFICATES.map((cert, i) => (
          <FadeIn key={cert.title} delay={i * 0.08} y={30}>
            <CardTilt maxTilt={8} className="h-full">
              <div className="group relative flex h-full flex-col justify-between rounded-[28px] sm:rounded-[32px] border-2 border-[#D7E2EA]/20 bg-[#141418] p-6 sm:p-7 transition-all duration-300 hover:border-[#B600A8]/60 hover:bg-[#181820] shadow-xl">
                <div>
                  {/* Header: Icon & Category */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2.5 rounded-full border border-[#D7E2EA]/20 bg-[#D7E2EA]/[0.06] px-3.5 py-1.5 text-xs font-semibold text-[#D7E2EA]/90">
                      <Award size={15} className="text-[#B600A8]" />
                      <span>{cert.category}</span>
                    </div>
                    <ShieldCheck size={18} className="text-emerald-400 opacity-80" />
                  </div>

                  {/* Title & Organization */}
                  <h3 className="text-base sm:text-lg font-bold text-[#D7E2EA] uppercase tracking-wide leading-snug mb-2 group-hover:text-white transition-colors">
                    {cert.title}
                  </h3>
                  <p className="text-xs sm:text-sm font-medium text-[#D7E2EA]/60 mb-4">
                    {cert.organization}
                  </p>
                </div>

                {/* Bottom Meta & Verify Button */}
                <div className="border-t border-[#D7E2EA]/10 pt-4 mt-4 flex flex-col gap-3">
                  <div className="flex items-center justify-between text-xs text-[#D7E2EA]/50 font-mono">
                    <span>Issued: {cert.date}</span>
                    {cert.credentialId && <span>ID: {cert.credentialId}</span>}
                  </div>

                  {cert.verifyUrl ? (
                    <a
                      href={cert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-full border border-[#D7E2EA]/30 bg-[#D7E2EA]/10 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#D7E2EA] hover:border-[#B600A8] hover:bg-[#B600A8]/20 hover:text-white transition-all"
                    >
                      {cert.verifyUrl.endsWith('.pdf') ? <FileText size={13} /> : <ExternalLink size={13} />}
                      <span>{cert.verifyUrl.endsWith('.pdf') ? 'View Certificate PDF' : 'Verify Certificate'}</span>
                    </a>
                  ) : (
                    <div className="inline-flex items-center justify-center gap-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-emerald-300 cursor-default">
                      <ShieldCheck size={14} className="text-emerald-400" />
                      <span>Verified by Infosys Springboard</span>
                    </div>
                  )}
                </div>
              </div>
            </CardTilt>
          </FadeIn>
        ))}
      </div>
    </section>
  );
};

export default CertificatesSection;

import { useState } from 'react';
import { Mail, MessageCircle, Linkedin, Github, ArrowUpRight, Copy } from 'lucide-react';
import FadeIn from './FadeIn';
import CardTilt from './CardTilt';
import ToastNotification from './ToastNotification';

interface ContactMethod {
  icon: typeof Mail;
  label: string;
  value: string;
  href: string;
  isCopyable?: boolean;
}

const CONTACT_METHODS: ContactMethod[] = [
  {
    icon: Mail,
    label: 'Email',
    value: 'vivekvicky544957@gmail.com',
    href: 'mailto:vivekvicky544957@gmail.com',
    isCopyable: true,
  },
  {
    icon: MessageCircle,
    label: 'WhatsApp / Phone',
    value: '+91 91084 96235',
    href: 'https://wa.me/919108496235',
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    value: 'in/vivek-c-n-ba1044317',
    href: 'https://www.linkedin.com/in/vivek-c-n-ba1044317',
  },
  {
    icon: Github,
    label: 'GitHub',
    value: '@Vivek-CN-2004',
    href: 'https://github.com/Vivek-CN-2004',
  },
];

const ContactSection = () => {
  const [toastMessage, setToastMessage] = useState('');
  const [showToast, setShowToast] = useState(false);

  const handleCopyEmail = (e: React.MouseEvent) => {
    e.preventDefault();
    navigator.clipboard.writeText('vivekvicky544957@gmail.com');
    setToastMessage('Email copied to clipboard! ✨');
    setShowToast(true);
    setTimeout(() => setShowToast(false), 2500);
  };

  return (
    <section
      id="contact"
      className="relative w-full bg-[#0C0C0C] px-5 sm:px-8 md:px-10 pt-20 sm:pt-24 md:pt-28 pb-16 sm:pb-20"
    >
      <ToastNotification message={toastMessage} isVisible={showToast} />

      {/* Heading */}
      <FadeIn y={40}>
        <h2
          className="hero-heading text-center font-black uppercase tracking-tight leading-none mb-4 text-[#D7E2EA]"
          style={{ fontSize: 'clamp(2.2rem, 7.5vw, 95px)' }}
        >
          Get in touch
        </h2>
      </FadeIn>

      <FadeIn delay={0.15} y={20}>
        <p
          className="text-center font-light uppercase tracking-widest text-[#D7E2EA]/60 mb-12 sm:mb-16 md:mb-20"
          style={{ fontSize: 'clamp(0.85rem, 1.4vw, 1.1rem)' }}
        >
          Open to software engineering roles & collaborations
        </p>
      </FadeIn>

      {/* Contact cards */}
      <div className="mx-auto grid max-w-5xl grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 md:gap-6">
        {CONTACT_METHODS.map((method, i) => {
          const Icon = method.icon;
          const isExternal = method.href.startsWith('http');

          return (
            <FadeIn key={method.label} delay={i * 0.1} y={30}>
              <CardTilt maxTilt={8} className="h-full">
                <div className="group relative flex h-full flex-col justify-between gap-8 sm:gap-10 rounded-[28px] sm:rounded-[32px] border-2 border-[#D7E2EA]/20 bg-[#141418] p-6 sm:p-7 md:p-8 transition-all duration-300 hover:border-[#B600A8]/60 hover:bg-[#1a1a20] shadow-xl hover:shadow-[0_8px_30px_rgba(182,0,168,0.15)]">
                  <div className="flex items-start justify-between">
                    <div className="rounded-full border border-[#D7E2EA]/20 p-3 sm:p-3.5 transition-all duration-300 group-hover:border-[#B600A8]/60 group-hover:bg-[#B600A8]/10">
                      <Icon
                        className="text-[#D7E2EA] transition-transform duration-300 group-hover:scale-110 group-hover:rotate-[5deg] group-hover:text-white"
                        size={22}
                        strokeWidth={1.5}
                      />
                    </div>
                    {method.isCopyable ? (
                      <button
                        onClick={handleCopyEmail}
                        title="Copy email to clipboard"
                        className="inline-flex items-center gap-1 rounded-full border border-[#B600A8]/40 bg-[#B600A8]/10 px-2.5 py-1 text-[11px] font-semibold text-[#D7E2EA] hover:bg-[#B600A8] hover:text-white transition-all"
                      >
                        <Copy size={12} />
                        <span>Copy</span>
                      </button>
                    ) : (
                      <a
                        href={method.href}
                        target={isExternal ? '_blank' : undefined}
                        rel={isExternal ? 'noopener noreferrer' : undefined}
                      >
                        <ArrowUpRight
                          className="text-[#D7E2EA]/40 transition-all duration-300 group-hover:text-[#D7E2EA] group-hover:rotate-12 group-hover:scale-110"
                          size={22}
                          strokeWidth={1.5}
                        />
                      </a>
                    )}
                  </div>

                  <a
                    href={method.href}
                    target={isExternal ? '_blank' : undefined}
                    rel={isExternal ? 'noopener noreferrer' : undefined}
                    className="flex flex-col gap-2 sm:gap-3"
                  >
                    <span
                      className="font-light uppercase tracking-widest text-[#D7E2EA]/50 group-hover:text-[#D7E2EA]/80 transition-colors"
                      style={{ fontSize: 'clamp(0.7rem, 1.1vw, 0.9rem)' }}
                    >
                      {method.label}
                    </span>
                    <span
                      className="font-medium text-[#D7E2EA] break-all group-hover:text-white transition-colors"
                      style={{ fontSize: 'clamp(0.85rem, 1.4vw, 1.15rem)' }}
                    >
                      {method.value}
                    </span>
                  </a>
                </div>
              </CardTilt>
            </FadeIn>
          );
        })}
      </div>

      {/* Footer line */}
      <FadeIn delay={0.4} y={20}>
        <div className="mx-auto mt-20 sm:mt-24 md:mt-28 flex max-w-5xl flex-col items-center gap-3 border-t border-[#D7E2EA]/10 pt-8 text-center sm:flex-row sm:justify-between">
          <span
            className="font-light uppercase tracking-widest text-[#D7E2EA]/50"
            style={{ fontSize: 'clamp(0.7rem, 1.1vw, 0.9rem)' }}
          >
            © 2026 Vivek C N
          </span>
          <span
            className="font-light uppercase tracking-widest text-[#D7E2EA]/50"
            style={{ fontSize: 'clamp(0.7rem, 1.1vw, 0.9rem)' }}
          >
            Karnataka, India
          </span>
        </div>
      </FadeIn>
    </section>
  );
};

export default ContactSection;

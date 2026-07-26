import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

const BackToTop = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  if (!isVisible) return null;

  return (
    <button
      onClick={scrollToTop}
      aria-label="Scroll back to top"
      className="fixed bottom-6 right-6 z-50 flex h-12 w-12 items-center justify-center rounded-full border border-[#D7E2EA]/30 bg-[#141418]/80 text-[#D7E2EA] backdrop-blur-md transition-all duration-300 hover:border-[#B600A8] hover:bg-[#B600A8] hover:text-white hover:scale-110 hover:-translate-y-1 shadow-2xl"
    >
      <ArrowUp size={20} strokeWidth={2} />
    </button>
  );
};

export default BackToTop;

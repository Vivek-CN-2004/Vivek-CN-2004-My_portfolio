import { Check, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface ToastProps {
  message: string;
  isVisible: boolean;
}

const ToastNotification = ({ message, isVisible }: ToastProps) => {
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 30, scale: 0.9 }}
          transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
          className="fixed bottom-10 left-1/2 -translate-x-1/2 z-50 flex items-center gap-3 rounded-full border border-[#B600A8]/60 bg-[#141418]/90 px-6 py-3.5 backdrop-blur-xl text-xs sm:text-sm font-semibold text-[#D7E2EA] shadow-[0_8px_32px_rgba(182,0,168,0.35)]"
        >
          <div className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400">
            <Check size={14} strokeWidth={2.5} />
          </div>
          <span>{message}</span>
          <Sparkles size={15} className="text-[#B600A8] animate-pulse" />
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ToastNotification;

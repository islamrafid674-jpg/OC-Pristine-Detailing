import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageCircle, Phone } from 'lucide-react';

export default function MobileCTA() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show CTA after scrolling down 300px
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
          className="fixed bottom-6 left-6 right-6 z-50 md:hidden flex gap-3"
        >
          <a 
            href="https://instagram.com/OCPRISTINEDETAILING" 
            target="_blank"
            rel="noreferrer"
            className="flex-1 bg-dark-glass backdrop-blur-xl border border-white/10 text-white font-bold uppercase tracking-widest text-xs py-4 rounded-full flex items-center justify-center gap-2 shadow-[0_8px_32px_rgba(0,0,0,0.5)] active:scale-95 transition-transform"
          >
            <MessageCircle size={16} />
            DM Us
          </a>
          <a 
            href="#contact" 
            className="flex-1 bg-primary text-white font-bold uppercase tracking-widest text-xs py-4 rounded-full flex items-center justify-center gap-2 shadow-[0_8px_32px_rgba(176,57,44,0.4)] active:scale-95 transition-transform"
          >
            <Phone size={16} />
            Book Now
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

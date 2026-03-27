import { motion, useScroll, useTransform } from 'motion/react';
import { ChevronRight, MapPin } from 'lucide-react';
import { useRef } from 'react';

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={ref} className="relative h-[100svh] flex items-center justify-center overflow-hidden">
      {/* Parallax & Cinematic Background */}
      <motion.div 
        style={{ y, opacity }}
        className="absolute inset-0 z-0"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-dark/30 via-dark/50 to-dark z-10" />
        <div className="absolute inset-0 vignette z-15" />
        <div className="absolute inset-0 bg-noise z-20" />
        <motion.img 
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 20, ease: "easeOut" }}
          src="https://www.autofinesse.com/cdn/shop/articles/U4v3fY5L6JcQVgVWOZ644xgtB7Pk6rIYAhJ7JOMS.png?v=1758879714&width=1415" 
          alt="Luxury Car Detailing" 
          className="w-full h-full object-cover object-center"
          referrerPolicy="no-referrer"
        />
      </motion.div>

      {/* Content */}
      <div className="relative z-30 max-w-7xl mx-auto px-6 md:px-12 w-full flex flex-col items-start text-left justify-center h-full mt-10">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full glass border-white/5 mb-8"
        >
          <MapPin size={14} className="text-primary" />
          <span className="text-[10px] sm:text-xs font-semibold tracking-[0.3em] uppercase text-gray-300">Orange County, CA</span>
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.2, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="font-serif text-5xl sm:text-6xl md:text-8xl lg:text-[8.5rem] font-black tracking-tight leading-[0.95] mb-6 md:mb-8"
        >
          Perfection <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-300 to-gray-600 italic font-light pr-4">In Every Detail</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.5, delay: 0.8 }}
          className="text-base sm:text-lg md:text-2xl text-gray-400 max-w-2xl mb-10 md:mb-12 font-light tracking-wide"
        >
          Bespoke drop-off auto detailing in OC. We restore, protect, and elevate your vehicle's aesthetic to showroom standards.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row items-center gap-6 w-full sm:w-auto"
        >
          <a 
            href="#services" 
            className="w-full sm:w-auto px-10 py-5 bg-primary hover:bg-primary-dark text-white font-bold tracking-[0.2em] uppercase text-xs transition-all duration-500 active:scale-95 flex items-center justify-center gap-3 group"
          >
            View Packages
            <ChevronRight size={16} className="group-hover:translate-x-2 transition-transform duration-500" />
          </a>
          <a 
            href="https://instagram.com/OCPRISTINEDETAILING" 
            target="_blank"
            rel="noreferrer"
            className="w-full sm:w-auto px-10 py-5 glass hover:bg-white/10 text-white font-bold tracking-[0.2em] uppercase text-xs transition-all duration-500 active:scale-95 flex items-center justify-center gap-2 border border-white/10 hover:border-white/30"
          >
            DM to Book
          </a>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1.5 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-4"
      >
        <span className="text-[9px] uppercase tracking-[0.4em] text-gray-500 font-medium">Discover</span>
        <div className="w-[1px] h-16 bg-white/10 relative overflow-hidden">
          <motion.div 
            className="absolute top-0 left-0 w-full h-1/2 bg-primary"
            animate={{ y: ['-100%', '200%'] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          />
        </div>
      </motion.div>
    </section>
  );
}

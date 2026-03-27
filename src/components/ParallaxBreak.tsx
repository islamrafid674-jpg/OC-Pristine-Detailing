import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';

export default function ParallaxBreak() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["-20%", "20%"]);

  return (
    <section ref={ref} className="h-[60vh] md:h-[80vh] relative overflow-hidden flex items-center justify-center">
      <motion.div 
        style={{ y }}
        className="absolute inset-0 z-0"
      >
        <div className="absolute inset-0 bg-dark/60 z-10" />
        <img 
          src="https://img.grouponcdn.com/deal/Dg7K85YHynwwi8wdBSNezw/2j-960x576/v1/t2001x1212.webp" 
          alt="Luxury Car Interior" 
          className="w-full h-[140%] object-cover object-center -top-[20%] relative"
          referrerPolicy="no-referrer"
        />
      </motion.div>

      <div className="relative z-20 text-center px-6 max-w-4xl mx-auto">
        <motion.h2 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-6xl lg:text-7xl font-black uppercase tracking-tighter mb-6"
        >
          Uncompromising <br />
          <span className="text-primary text-glow">Quality</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-lg md:text-xl text-gray-300 font-light"
        >
          We treat every vehicle as if it were our own. Experience the difference of true automotive passion and meticulous attention to detail.
        </motion.p>
      </div>
    </section>
  );
}

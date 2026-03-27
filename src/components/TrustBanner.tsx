import { motion } from 'motion/react';
import { Star } from 'lucide-react';

export default function TrustBanner() {
  const items = [
    "Premium Drop-Off Service",
    "Orange County's Finest",
    "Ceramic Coating Experts",
    "Interior Restoration",
    "Paint Correction",
    "5-Star Rated",
    "Luxury Auto Care",
    "OC Pristine Detailing"
  ];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1, delay: 1.5 }}
      className="w-full bg-primary overflow-hidden py-4 border-y border-white/10 relative z-40"
    >
      <div className="flex whitespace-nowrap">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ repeat: Infinity, ease: "linear", duration: 20 }}
          className="flex items-center gap-12 px-6"
        >
          {/* Double the items for seamless loop */}
          {[...items, ...items].map((item, index) => (
            <div key={index} className="flex items-center gap-6">
              <span className="text-white font-black uppercase tracking-widest text-sm md:text-base">
                {item}
              </span>
              <Star size={16} className="text-dark fill-dark" />
            </div>
          ))}
        </motion.div>
      </div>
    </motion.div>
  );
}

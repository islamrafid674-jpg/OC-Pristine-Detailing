import { motion } from 'motion/react';

export default function Gallery() {
  const images = [
    "https://images.unsplash.com/photo-1605810230434-7631ac76ec81?q=80&w=2070&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1550503698-10a19e2764b8?q=80&w=2070&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1580273916550-e323be2ae537?q=80&w=1964&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1620882814836-98a2bc900f0f?q=80&w=2070&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?q=80&w=2070&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1514316454349-750a7fd3da3a?q=80&w=1974&auto=format&fit=crop"
  ];

  return (
    <section id="gallery" className="py-32 md:py-48 bg-dark relative z-30">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mb-24 text-center"
        >
          <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-6">
            Our <span className="text-primary">Work</span>
          </h2>
          <p className="text-gray-400 max-w-lg mx-auto font-light text-lg md:text-xl leading-relaxed">
            A showcase of our dedication to perfection. Swipe to see the pristine results.
          </p>
        </motion.div>

        {/* Mobile Vertical Stack */}
        <div className="md:hidden flex flex-col gap-6 pb-12">
          {images.map((src, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="w-full aspect-[4/5] relative overflow-hidden border border-white/5"
            >
              <img 
                src={src} 
                alt={`Detailing work ${i + 1}`} 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark/80 via-transparent to-transparent" />
            </motion.div>
          ))}
        </div>

        {/* Desktop Editorial Grid */}
        <div className="hidden md:grid grid-cols-12 gap-6">
          {images.map((src, i) => {
            // Create an editorial layout with varying aspect ratios
            let colSpan = "col-span-4";
            let aspect = "aspect-square";
            
            if (i === 0) { colSpan = "col-span-8"; aspect = "aspect-[16/9]"; }
            else if (i === 3) { colSpan = "col-span-6"; aspect = "aspect-[4/3]"; }
            else if (i === 4) { colSpan = "col-span-6"; aspect = "aspect-[4/3]"; }
            else if (i === 5) { colSpan = "col-span-12"; aspect = "aspect-[21/9]"; }

            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: (i % 3) * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className={`relative overflow-hidden group cursor-pointer border border-white/5 ${colSpan} ${aspect}`}
              >
                <img 
                  src={src} 
                  alt={`Detailing work ${i + 1}`} 
                  className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-dark/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center backdrop-blur-[2px]">
                  <span className="text-white font-bold uppercase tracking-[0.2em] text-xs border border-white/20 px-8 py-4 bg-dark/20 backdrop-blur-md">View Project</span>
                </div>
              </motion.div>
            );
          })}
        </div>
        
        <div className="mt-20 text-center">
          <a 
            href="https://instagram.com/OCPRISTINEDETAILING" 
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-3 text-gray-400 hover:text-white font-bold uppercase tracking-[0.2em] text-xs transition-all duration-300 border-b border-primary/50 hover:border-white pb-2"
          >
            View More on Instagram
          </a>
        </div>
      </div>
    </section>
  );
}

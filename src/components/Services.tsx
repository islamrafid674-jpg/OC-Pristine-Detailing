import { motion } from 'motion/react';
import { Check, Plus } from 'lucide-react';

export default function Services() {
  const packages = [
    {
      title: "Basic Detail",
      price: { coupe: "$50", suv: "$60" },
      features: ["Hand wash", "Interior vacuum", "Tire shine", "Window cleaning", "Spray wax finish"],
      image: "https://cdn.prod.website-files.com/655bd943f51b8c3a30acc22e/68093a75a212ea148a9d7b6c_Car%20detailing%20order.jpg",
      popular: false
    },
    {
      title: "Pristine Detail",
      price: { coupe: "$100", suv: "$120" },
      features: ["Full basic detail", "Carpet shampoo", "Steam cleaning", "3-month wax", "Leather conditioning", "Engine bay wipe down"],
      image: "https://i0.wp.com/prestigeimportscollision.com/wp-content/uploads/2025/03/Car-detailing-services-in-Denver-CO.jpg?fit=1920%2C1280&ssl=1",
      popular: true
    }
  ];

  const addons = [
    { name: "Odor Remover", price: "$15" },
    { name: "Engine Bay Detail", price: "$30" },
    { name: "Leather Conditioning", price: "$20" },
    { name: "Headlight Restoration", price: "$40" }
  ];

  return (
    <section id="services" className="py-32 md:py-48 bg-dark relative z-30">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-24 gap-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-6">
              Detail <span className="text-primary">Packages</span>
            </h2>
            <p className="text-gray-400 max-w-lg font-light text-lg md:text-xl leading-relaxed">
              Choose the perfect level of care for your vehicle. Exclusive drop-off service in Orange County.
            </p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="glass px-8 py-6 border-l-4 border-l-primary"
          >
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-white mb-2">Service Policy</p>
            <p className="text-sm text-gray-400 font-light">Drop-offs only. No mobile service available.</p>
          </motion.div>
        </div>

        {/* Packages - Vertical stack on mobile, Grid on desktop */}
        <div className="flex flex-col md:grid md:grid-cols-2 gap-8 pb-12">
          {packages.map((pkg, index) => (
            <motion.div
              key={pkg.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: index * 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="relative group overflow-hidden border border-white/5 bg-dark-glass flex flex-col h-full min-h-[600px] w-full"
            >
              {/* Background Image */}
              <div className="absolute inset-0 z-0 overflow-hidden">
                <img 
                  src={pkg.image} 
                  alt={pkg.title} 
                  className="w-full h-full object-cover opacity-40 group-hover:scale-105 group-hover:opacity-50 transition-all duration-1000 ease-out"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/90 to-transparent" />
              </div>

              {/* Content */}
              <div className="relative z-10 p-10 flex flex-col h-full">
                {pkg.popular && (
                  <div className="absolute top-0 right-0 bg-primary text-white text-[9px] font-bold uppercase tracking-[0.2em] py-2 px-4">
                    Most Popular
                  </div>
                )}
                
                <h3 className="text-4xl font-black uppercase tracking-tight mb-4">{pkg.title}</h3>
                
                <div className="flex gap-10 mb-10 border-b border-white/10 pb-8">
                  <div>
                    <p className="text-[10px] text-gray-500 uppercase tracking-[0.2em] mb-2 font-semibold">Coupe</p>
                    <p className="text-3xl font-bold text-primary">{pkg.price.coupe}</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-gray-500 uppercase tracking-[0.2em] mb-2 font-semibold">SUV/Truck</p>
                    <p className="text-3xl font-bold text-white">{pkg.price.suv}</p>
                  </div>
                </div>

                <ul className="space-y-5 mb-12 flex-1">
                  {pkg.features.map((feature, i) => (
                    <motion.li 
                      key={i} 
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: 0.5 + (i * 0.1), ease: "easeOut" }}
                      className="flex items-start gap-4 text-gray-300 font-light group/item"
                    >
                      <span className="text-primary font-mono text-sm mt-0.5 opacity-70 group-hover/item:opacity-100 transition-opacity">
                        {(i + 1).toString().padStart(2, '0')}
                      </span>
                      <span className="text-base group-hover/item:text-white transition-colors">{feature}</span>
                    </motion.li>
                  ))}
                </ul>

                <a 
                  href="https://instagram.com/OCPRISTINEDETAILING" 
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-5 glass hover:bg-primary text-white text-center font-bold uppercase tracking-[0.2em] text-xs transition-all duration-500 mt-auto border border-white/10 hover:border-transparent"
                >
                  Book {pkg.title}
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Add-ons */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="mt-24"
        >
          <h3 className="text-sm font-bold uppercase tracking-[0.2em] mb-10 flex items-center gap-6 text-gray-400">
            Available Add-Ons
            <div className="h-[1px] flex-1 bg-white/5" />
          </h3>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {addons.map((addon, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: 0.4 + (i * 0.1), ease: "easeOut" }}
                className="glass p-6 border border-white/5 hover:border-primary/30 hover:bg-white/[0.02] transition-all duration-500 group flex flex-col justify-between h-32"
              >
                <div className="flex justify-between items-start">
                  <span className="text-sm font-medium text-gray-400 group-hover:text-white transition-colors">{addon.name}</span>
                  <Plus size={16} className="text-primary opacity-50 group-hover:opacity-100 transition-opacity" />
                </div>
                <span className="text-2xl font-light text-white">{addon.price}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

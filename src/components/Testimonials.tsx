import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';

export default function Testimonials() {
  const testimonials = [
    {
      name: "Michael T.",
      vehicle: "Porsche 911 GT3",
      text: "Absolutely incredible work. My GT3 looks better than the day I drove it off the lot. The attention to detail on the interior and the paint correction is unmatched in OC.",
      rating: 5
    },
    {
      name: "Sarah L.",
      vehicle: "Range Rover Sport",
      text: "I was hesitant about dropping my car off, but the communication was excellent. When I picked it up, the interior smelled brand new and the exterior was flawless.",
      rating: 5
    },
    {
      name: "David K.",
      vehicle: "BMW M4",
      text: "The Pristine Detail package is worth every penny. They managed to get out stains I thought were permanent. Highly recommend their services to any car enthusiast.",
      rating: 5
    }
  ];

  return (
    <section id="testimonials" className="py-32 md:py-48 bg-dark relative z-30 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mb-24 md:text-center"
        >
          <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-6">
            Client <span className="text-primary">Reviews</span>
          </h2>
          <p className="text-gray-400 max-w-lg md:mx-auto font-light text-lg md:text-xl leading-relaxed">
            Don't just take our word for it. See what our clients have to say about the Pristine experience.
          </p>
        </motion.div>

        {/* Vertical Stack on Mobile, Grid on Desktop */}
        <div className="flex flex-col md:grid md:grid-cols-3 gap-8 pb-12">
          {testimonials.map((testimonial, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: i * 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="w-full glass-card p-10 md:p-12 relative group flex flex-col"
            >
              <Quote size={48} className="text-white/5 absolute top-8 right-8" />
              
              <div className="flex gap-1.5 mb-8">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={18} className="text-primary fill-primary" />
                ))}
              </div>
              
              <p className="text-gray-300 font-light leading-relaxed mb-12 relative z-10 text-lg">
                "{testimonial.text}"
              </p>
              
              <div className="mt-auto border-t border-white/10 pt-8">
                <p className="font-bold text-white uppercase tracking-[0.2em] text-xs">{testimonial.name}</p>
                <p className="text-sm text-primary mt-2 font-medium">{testimonial.vehicle}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}


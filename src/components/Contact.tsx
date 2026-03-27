import { motion } from 'motion/react';
import { MapPin, Instagram, Mail, Phone, Clock } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-32 md:py-48 bg-dark relative z-30 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-2 gap-16 lg:gap-24">
          
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-8">
              Book Your <br />
              <span className="text-primary">Detail</span>
            </h2>
            <p className="text-gray-400 font-light mb-16 max-w-md text-lg leading-relaxed">
              Ready to experience the pristine difference? Contact us via Instagram DM or fill out the form to schedule your drop-off appointment.
            </p>

            <div className="space-y-10">
              <div className="flex items-start gap-6">
                <div className="w-14 h-14 rounded-full glass flex items-center justify-center shrink-0 border-primary/30">
                  <MapPin size={24} className="text-primary" />
                </div>
                <div>
                  <h4 className="text-white font-bold uppercase tracking-[0.2em] text-xs mb-2">Location</h4>
                  <p className="text-gray-400 text-sm font-light leading-relaxed">Orange County, CA<br />(Drop-off only, exact address provided upon booking)</p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="w-14 h-14 rounded-full glass flex items-center justify-center shrink-0 border-primary/30">
                  <Instagram size={24} className="text-primary" />
                </div>
                <div>
                  <h4 className="text-white font-bold uppercase tracking-[0.2em] text-xs mb-2">Instagram</h4>
                  <a href="https://instagram.com/OCPRISTINEDETAILING" target="_blank" rel="noreferrer" className="text-gray-400 text-sm font-light hover:text-white transition-colors">
                    @OCPRISTINEDETAILING
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="w-14 h-14 rounded-full glass flex items-center justify-center shrink-0 border-primary/30">
                  <Clock size={24} className="text-primary" />
                </div>
                <div>
                  <h4 className="text-white font-bold uppercase tracking-[0.2em] text-xs mb-2">Hours</h4>
                  <p className="text-gray-400 text-sm font-light leading-relaxed">Mon - Sat: 8:00 AM - 6:00 PM<br />Sun: Closed</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="glass-card p-10 md:p-14 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-48 h-48 bg-primary/20 blur-[60px] rounded-full pointer-events-none" />
            
            <h3 className="text-3xl font-black uppercase tracking-tight mb-10">Send Inquiry</h3>
            
            <form className="space-y-8 relative z-10" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  className="relative group"
                >
                  <input 
                    type="text" 
                    id="firstName"
                    className="w-full bg-transparent border-b border-white/20 py-4 text-white focus:outline-none focus:border-primary transition-colors peer placeholder-transparent font-light"
                    placeholder="First Name"
                    required
                  />
                  <label htmlFor="firstName" className="absolute left-0 top-4 text-gray-500 text-sm transition-all peer-focus:-top-4 peer-focus:text-xs peer-focus:text-primary peer-valid:-top-4 peer-valid:text-xs uppercase tracking-wider">First Name</label>
                </motion.div>
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                  className="relative group"
                >
                  <input 
                    type="text" 
                    id="lastName"
                    className="w-full bg-transparent border-b border-white/20 py-4 text-white focus:outline-none focus:border-primary transition-colors peer placeholder-transparent font-light"
                    placeholder="Last Name"
                    required
                  />
                  <label htmlFor="lastName" className="absolute left-0 top-4 text-gray-500 text-sm transition-all peer-focus:-top-4 peer-focus:text-xs peer-focus:text-primary peer-valid:-top-4 peer-valid:text-xs uppercase tracking-wider">Last Name</label>
                </motion.div>
              </div>

              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.5 }}
                className="relative group"
              >
                <input 
                  type="text" 
                  id="vehicle"
                  className="w-full bg-transparent border-b border-white/20 py-4 text-white focus:outline-none focus:border-primary transition-colors peer placeholder-transparent font-light"
                  placeholder="Vehicle Make & Model"
                  required
                />
                <label htmlFor="vehicle" className="absolute left-0 top-4 text-gray-500 text-sm transition-all peer-focus:-top-4 peer-focus:text-xs peer-focus:text-primary peer-valid:-top-4 peer-valid:text-xs uppercase tracking-wider">Vehicle Make & Model</label>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.6 }}
                className="relative group"
              >
                <select 
                  id="service"
                  defaultValue=""
                  className="w-full bg-transparent border-b border-white/20 py-4 text-white focus:outline-none focus:border-primary transition-colors appearance-none font-light uppercase tracking-wider text-sm"
                  required
                >
                  <option value="" disabled className="text-dark">Select Service</option>
                  <option value="basic" className="text-dark">Basic Detail</option>
                  <option value="pristine" className="text-dark">Pristine Detail</option>
                  <option value="other" className="text-dark">Other / Custom</option>
                </select>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.7 }}
                className="relative group pt-6"
              >
                <textarea 
                  id="message"
                  rows={4}
                  className="w-full bg-transparent border-b border-white/20 py-4 text-white focus:outline-none focus:border-primary transition-colors peer placeholder-transparent resize-none font-light"
                  placeholder="Message"
                  required
                ></textarea>
                <label htmlFor="message" className="absolute left-0 top-10 text-gray-500 text-sm transition-all peer-focus:-top-1 peer-focus:text-xs peer-focus:text-primary peer-valid:-top-1 peer-valid:text-xs uppercase tracking-wider">Additional Details</label>
              </motion.div>

              <motion.button 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.8 }}
                type="submit"
                className="w-full py-5 bg-primary hover:bg-primary-dark text-white font-bold uppercase tracking-[0.2em] text-xs transition-all active:scale-95 mt-8 border border-primary hover:border-transparent"
              >
                Submit Request
              </motion.button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

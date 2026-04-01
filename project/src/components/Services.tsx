import { motion } from 'framer-motion';
import { Sparkles, Shield, Droplets, Zap } from 'lucide-react';
import { useState } from 'react';

const services = [
  {
    icon: Sparkles,
    title: 'Paint Correction',
    description: 'Multi-stage machine polishing to remove swirls, scratches, and oxidation. Your paint will look deeper and more reflective than the day it left the showroom.',
    price: 'From $400',
  },
  {
    icon: Shield,
    title: 'Ceramic Coating',
    description: '9H hardness protection with extreme hydrophobic properties. Years of gloss retention, chemical resistance, and UV protection in a single application.',
    price: 'From $800',
  },
  {
    icon: Droplets,
    title: 'Full Decontamination',
    description: 'Iron removal, clay bar treatment, and deep cleaning to strip away embedded contaminants that washing can\'t touch. The foundation of any serious detail.',
    price: 'From $200',
  },
  {
    icon: Zap,
    title: 'Interior Restoration',
    description: 'Steam cleaning, leather conditioning, and meticulous extraction. Every surface, every seam, every vent—cleaned and protected.',
    price: 'From $250',
  },
];

export default function Services() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section id="services" className="bg-void py-[clamp(5rem,10vw,10rem)] relative">
      <div className="max-w-[1600px] mx-auto px-8">
        <div className="mb-16">
          <div className="w-[60px] h-[1px] bg-brand-amber mb-6" />
          <h2 className="font-display text-7xl tracking-wide">SERVICES</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              className="relative bg-void border border-chrome/15 p-8 cursor-default"
              onHoverStart={() => setHoveredIndex(index)}
              onHoverEnd={() => setHoveredIndex(null)}
              style={{
                filter: hoveredIndex !== null && hoveredIndex !== index ? 'blur(4px)' : 'blur(0px)',
                opacity: hoveredIndex !== null && hoveredIndex !== index ? 0.5 : 1,
              }}
              whileHover={{
                scale: 1.05,
                borderColor: 'rgba(232, 184, 75, 0.8)',
                boxShadow: '0 0 30px rgba(232, 184, 75, 0.15)',
              }}
              transition={{ duration: 0.3 }}
            >
              <service.icon className="w-12 h-12 text-brand-amber mb-6" strokeWidth={1} />
              <h3 className="font-display text-3xl mb-4 tracking-wide">{service.title}</h3>
              <p className="text-dusk text-sm leading-relaxed mb-6">{service.description}</p>
              <p className="text-steel text-sm tracking-wider">{service.price}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

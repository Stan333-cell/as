import { motion } from 'framer-motion';
import { Trash2, Gauge, Sparkles, Shield } from 'lucide-react';

const steps = [
  {
    icon: Trash2,
    title: 'Decontamination',
    description: 'Iron removal and clay bar treatment to strip away embedded contaminants.',
  },
  {
    icon: Gauge,
    title: 'Correction',
    description: 'Multi-stage machine polishing to eliminate swirls, scratches, and haze.',
  },
  {
    icon: Sparkles,
    title: 'Refinement',
    description: 'Jeweling and final polishing for mirror-like clarity and depth.',
  },
  {
    icon: Shield,
    title: 'Protection',
    description: 'Ceramic coating application with proper curing for years of durability.',
  },
];

export default function Process() {
  return (
    <section id="process" className="bg-void py-[clamp(5rem,10vw,10rem)]">
      <div className="max-w-[1600px] mx-auto px-8">
        <div className="mb-16 text-center">
          <div className="w-[60px] h-[1px] bg-brand-amber mb-6 mx-auto" />
          <h2 className="font-display text-7xl tracking-wide">THE PROCESS</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              className="text-center"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div className="mb-6 flex justify-center">
                <div className="w-20 h-20 border border-chrome/20 flex items-center justify-center">
                  <step.icon className="w-10 h-10 text-brand-amber" strokeWidth={1} />
                </div>
              </div>
              <div className="text-steel text-sm tracking-[0.3em] mb-4">STEP {index + 1}</div>
              <h3 className="font-display text-2xl mb-4 tracking-wide">{step.title}</h3>
              <p className="text-dusk text-sm leading-relaxed">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';

const areas = [
  'Albuquerque',
  'Rio Rancho',
  'Los Lunas',
  'Corrales',
  'Bernalillo',
  'Edgewood',
];

export default function Coverage() {
  return (
    <section id="coverage" className="bg-void py-[clamp(5rem,10vw,10rem)]">
      <div className="max-w-[1600px] mx-auto px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="w-[60px] h-[1px] bg-brand-amber mb-6" />
            <h2 className="font-display text-7xl tracking-wide mb-8">COVERAGE</h2>
            <p className="text-dusk text-lg leading-relaxed mb-8">
              Mobile detailing means I come to you. Your home, your office, your garage—wherever your car lives, that's where the transformation happens.
            </p>
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-brand-amber mt-1" strokeWidth={1.5} />
              <p className="text-steel text-sm">Serving the greater Albuquerque metro area and surrounding communities</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {areas.map((area, index) => (
              <motion.div
                key={index}
                className="border border-chrome/15 p-6 bg-obsidian/50 text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ borderColor: 'rgba(200, 145, 26, 0.3)' }}
              >
                <p className="text-ivory font-medium tracking-wide">{area}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

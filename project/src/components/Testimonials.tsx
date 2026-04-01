import { motion } from 'framer-motion';

const testimonials = [
  {
    quote: "I've had my car detailed before. This wasn't detailing—it was a resurrection.",
    name: 'Marcus T.',
    car: '2019 BMW M4',
  },
  {
    quote: 'David treated my car better than I do. The paint depth is unreal.',
    name: 'Sarah K.',
    car: '2021 Tesla Model S',
  },
  {
    quote: 'Worth every penny. The coating still beads water like day one, 8 months later.',
    name: 'James R.',
    car: '2020 Porsche 911',
  },
  {
    quote: 'Young, hungry, and meticulous. He cares more about the result than the clock.',
    name: 'Victor M.',
    car: '2018 Audi RS5',
  },
  {
    quote: 'Turned my daily driver into a show car. Obsessive attention to detail.',
    name: 'Rachel P.',
    car: '2022 Honda Civic Type R',
  },
];

export default function Testimonials() {
  return (
    <section className="bg-obsidian py-[clamp(5rem,10vw,10rem)] overflow-hidden">
      <div className="mb-16 max-w-[1600px] mx-auto px-8">
        <div className="w-[60px] h-[1px] bg-brand-amber mb-6" />
        <h2 className="font-display text-7xl tracking-wide">WORDS</h2>
      </div>

      <div className="relative">
        <motion.div
          className="flex gap-8"
          animate={{
            x: [0, -1920],
          }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: 'loop',
              duration: 30,
              ease: 'linear',
            },
          }}
        >
          {[...testimonials, ...testimonials, ...testimonials].map((testimonial, index) => (
            <div
              key={index}
              className="flex-shrink-0 w-[600px] border border-chrome/15 p-10 bg-void"
            >
              <p className="text-ivory text-xl leading-relaxed mb-6 italic">"{testimonial.quote}"</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-[1px] bg-brand-amber" />
                <div>
                  <p className="text-steel text-sm font-medium">{testimonial.name}</p>
                  <p className="text-steel text-xs">{testimonial.car}</p>
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

import { motion } from 'framer-motion';
import Button from './Button';

export default function CTA() {
  return (
    <section className="bg-void py-[clamp(8rem,15vw,12rem)]">
      <div className="max-w-[1200px] mx-auto px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="w-[60px] h-[1px] bg-brand-amber mb-6 mx-auto" />
          <h2 className="font-display text-[clamp(3rem,8vw,6rem)] leading-[1.1] tracking-wide mb-8">
            YOUR CAR DESERVES<br />MORE THAN A WASH
          </h2>
          <p className="text-dusk text-lg max-w-2xl mx-auto mb-12">
            Let's talk about what your car needs. No pressure, no upselling—just an honest conversation about the right service and the right timeline.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <Button variant="primary">LET'S TALK ABOUT YOUR CAR</Button>
            <Button variant="secondary">SEE THE WORK</Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

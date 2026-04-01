import { motion, useScroll, useTransform } from 'framer-motion';
import { Droplet } from 'lucide-react';
import Button from './Button';

export default function Navbar() {
  const { scrollY } = useScroll();
  const backgroundColor = useTransform(
    scrollY,
    [0, 100],
    ['rgba(30, 30, 39, 0)', 'rgba(30, 30, 39, 0.82)']
  );
  const backdropBlur = useTransform(
    scrollY,
    [0, 100],
    ['blur(0px)', 'blur(20px)']
  );

  return (
    <motion.nav
      className="fixed top-0 left-0 right-0 z-50 px-8 py-6"
      style={{ backgroundColor, backdropFilter: backdropBlur }}
    >
      <div className="max-w-[1600px] mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Droplet className="w-8 h-8 text-brand-amber" strokeWidth={1.5} />
          <span className="font-display text-2xl tracking-wider">SDD</span>
        </div>

        <div className="hidden md:flex items-center gap-10 text-sm font-medium tracking-wide">
          <a href="#services" className="text-dusk hover:text-ivory transition-colors">SERVICES</a>
          <a href="#process" className="text-dusk hover:text-ivory transition-colors">PROCESS</a>
          <a href="#work" className="text-dusk hover:text-ivory transition-colors">WORK</a>
          <a href="#coverage" className="text-dusk hover:text-ivory transition-colors">COVERAGE</a>
          <a href="#faq" className="text-dusk hover:text-ivory transition-colors">FAQ</a>
        </div>

        <Button variant="primary">BOOK NOW</Button>
      </div>
    </motion.nav>
  );
}

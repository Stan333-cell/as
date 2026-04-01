import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: 'url(https://images.pexels.com/photos/3593922/pexels-photo-3593922.jpeg?auto=compress&cs=tinysrgb&w=1920)',
        }}
      />
      <div className="absolute inset-0 bg-obsidian/80" />

      <div className="relative h-full max-w-[1600px] mx-auto px-8 flex items-end pb-20">
        <div className="flex items-end justify-between w-full">
          <div className="overflow-hidden">
            <motion.h1
              className="font-display text-[clamp(5rem,12vw,14rem)] leading-[0.85] tracking-tight"
              initial={{ clipPath: 'inset(100% 0 0 0)' }}
              animate={{ clipPath: 'inset(0% 0 0 0)' }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
            >
              VISUAL
            </motion.h1>
            <motion.h1
              className="font-display text-[clamp(5rem,12vw,14rem)] leading-[0.85] tracking-tight ml-[10vw]"
              initial={{ clipPath: 'inset(100% 0 0 0)' }}
              animate={{ clipPath: 'inset(0% 0 0 0)' }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.4 }}
            >
              POWER
            </motion.h1>
          </div>

          <motion.div
            className="border border-chrome/20 px-6 py-4 mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <p className="text-steel text-xs tracking-[0.2em] font-medium">JADE CERTIFIED</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

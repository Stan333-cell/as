import { motion } from 'framer-motion';

export default function Personality() {
  return (
    <section className="relative bg-obsidian py-[clamp(5rem,10vw,10rem)]">
      <div className="flex">
        <motion.div
          className="w-[55%] h-[600px] bg-cover bg-center"
          style={{
            backgroundImage: 'url(https://images.pexels.com/photos/13861/IMG_3496bfree.jpg?auto=compress&cs=tinysrgb&w=1200)',
          }}
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        />

        <div className="w-[45%] pl-16 pr-8 flex flex-col justify-center relative">
          <motion.div
            className="mb-8"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="w-[60px] h-[1px] bg-brand-amber mb-6" />
            <h2 className="font-display text-6xl mb-6 tracking-wide">THE STANDARD</h2>
            <p className="text-dusk text-lg leading-relaxed max-w-lg">
              I'm David Acosta. 18 years old. Built my own mobile detailing rig from the ground up because I refuse to do half-measures. Every car that leaves my hands looks better than it did rolling off the factory floor.
            </p>
            <p className="text-dusk text-lg leading-relaxed max-w-lg mt-4">
              This isn't a side hustle. It's a standard. Precision, obsession, and a refusal to compromise. Your car deserves more than a wash—it deserves transformation.
            </p>
          </motion.div>
        </div>
      </div>

      <svg
        className="absolute bottom-0 right-0 pointer-events-none"
        style={{ opacity: 0.04 }}
        width="400"
        height="400"
        viewBox="0 0 400 400"
        fill="currentColor"
      >
        <path d="M200 100c-55.2 0-100 44.8-100 100v80c0 11 9 20 20 20h160c11 0 20-9 20-20v-80c0-55.2-44.8-100-100-100zm-40 140c-11 0-20-9-20-20s9-20 20-20 20 9 20 20-9 20-20 20zm80 0c-11 0-20-9-20-20s9-20 20-20 20 9 20 20-9 20-20 20zm20-100c0-11 9-20 20-20h40c11 0 20 9 20 20v20h-80v-20z" />
      </svg>
    </section>
  );
}

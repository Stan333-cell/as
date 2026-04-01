import { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function BeforeAfter() {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.max(0, Math.min(e.clientX - rect.left, rect.width));
    const percent = Math.max(0, Math.min((x / rect.width) * 100, 100));
    setSliderPosition(percent);
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.max(0, Math.min(e.touches[0].clientX - rect.left, rect.width));
    const percent = Math.max(0, Math.min((x / rect.width) * 100, 100));
    setSliderPosition(percent);
  };

  return (
    <section id="work" className="bg-obsidian py-[clamp(5rem,10vw,10rem)]">
      <div className="max-w-[1600px] mx-auto px-8">
        <div className="mb-16">
          <div className="w-[60px] h-[1px] bg-brand-amber mb-6" />
          <h2 className="font-display text-7xl tracking-wide mb-4">THE PROOF</h2>
          <p className="text-dusk text-lg max-w-2xl">Drag to reveal the transformation. Every detail matters.</p>
        </div>

        <div
          className="relative w-full h-[600px] select-none overflow-hidden cursor-ew-resize"
          onMouseMove={handleMove}
          onMouseDown={() => setIsDragging(true)}
          onMouseUp={() => setIsDragging(false)}
          onMouseLeave={() => setIsDragging(false)}
          onTouchMove={handleTouchMove}
          onTouchStart={() => setIsDragging(true)}
          onTouchEnd={() => setIsDragging(false)}
        >
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: 'url(https://images.pexels.com/photos/3354648/pexels-photo-3354648.jpeg?auto=compress&cs=tinysrgb&w=1600)',
            }}
          />

          <motion.div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: 'url(https://images.pexels.com/photos/1592384/pexels-photo-1592384.jpeg?auto=compress&cs=tinysrgb&w=1600)',
              clipPath: `inset(0 ${100 - sliderPosition}% 0 0)`,
            }}
          />

          <div
            className="absolute top-0 bottom-0 w-1 bg-brand-molten"
            style={{ left: `${sliderPosition}%` }}
          >
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-brand-amber rounded-full flex items-center justify-center shadow-lg">
              <ChevronLeft className="w-5 h-5 text-obsidian absolute left-2" strokeWidth={3} />
              <ChevronRight className="w-5 h-5 text-obsidian absolute right-2" strokeWidth={3} />
            </div>
          </div>

          <div className="absolute bottom-8 left-8 bg-obsidian/80 backdrop-blur-sm px-4 py-2 border border-chrome/20">
            <p className="text-steel text-xs tracking-wider">BEFORE</p>
          </div>

          <div className="absolute bottom-8 right-8 bg-obsidian/80 backdrop-blur-sm px-4 py-2 border border-chrome/20">
            <p className="text-steel text-xs tracking-wider">AFTER</p>
          </div>
        </div>
      </div>
    </section>
  );
}

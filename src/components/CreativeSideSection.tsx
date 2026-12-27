import React from 'react';
import { motion } from 'framer-motion';
import { Compass, Swords, Orbit, Music, MessageSquare } from 'lucide-react';

interface InterestCard {
  id: string;
  label: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  tags: string[];
  icon: React.ComponentType<{ className?: string }>;
}

const ITEMS: InterestCard[] = [
  {
    id: 'chess',
    label: 'Chess',
    title: 'Chess & Strategy',
    description:
      'I enjoy chess, exploring different moves, thinking ahead, and discovering how small decisions can change a game.',
    image: 'https://images.unsplash.com/photo-1586165368502-1bad197a6461?w=700&auto=format&fit=crop&q=80',
    alt: 'Chess pieces on a board',
    tags: ['Chess', 'Strategy', 'Puzzles', 'Logical Thinking'],
    icon: Swords,
  },
  {
    id: 'space',
    label: 'Space',
    title: 'Space & The Universe',
    description:
      'Curious about space, distant galaxies, planets, and the science behind how our universe works.',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=700&auto=format&fit=crop&q=80',
    alt: 'View of Earth and space',
    tags: ['Space', 'Astronomy', 'Galaxies', 'Science'],
    icon: Orbit,
  },
  {
    id: 'music',
    label: 'Music',
    title: 'Music & Creativity',
    description:
      'Music is something I enjoy while relaxing, exploring ideas, or spending time focused on something interesting.',
    image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=700&auto=format&fit=crop&q=80',
    alt: 'Studio microphone in soft lighting',
    tags: ['Music', 'Ambient', 'Electronic', 'Soundtracks'],
    icon: Music,
  },
  {
    id: 'communication',
    label: 'Communication',
    title: 'Communication & Expression',
    description:
      'I enjoy expressing ideas, explaining things in simple ways, and improving how I communicate my thoughts with others.',
    image: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=700&auto=format&fit=crop&q=80',
    alt: 'Speaker presenting to an audience',
    tags: ['Communication', 'Public Speaking', 'Explanation', 'Expression'],
    icon: MessageSquare,
  },
];

export const CreativeSideSection: React.FC = () => {
  return (
    <section className="relative w-full max-w-6xl mx-auto px-4 py-20 sm:py-28 scroll-mt-24">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.7 }}
        className="flex flex-col space-y-12"
      >
        {/* Section Header */}
        <div className="flex flex-col items-center text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-white/10 bg-white/[0.03] backdrop-blur-md text-xs font-mono uppercase tracking-widest text-neutral-400 shadow-sm">
            <Compass className="w-3.5 h-3.5 text-neutral-300" />
            <span>// Outside Programming</span>
          </div>

          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight text-white select-none">
            Beyond the Code
          </h2>

          <p className="text-neutral-300 font-light text-base sm:text-lg max-w-2xl mx-auto leading-relaxed px-2">
            A few things I enjoy exploring, learning about, and spending my time with outside programming.
          </p>

          <div className="w-16 h-1 bg-gradient-to-r from-neutral-200 via-white to-neutral-500 rounded-full mt-2" />
        </div>

        {/* Balanced 2-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-7">
          {ITEMS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.06 }}
                className="group relative rounded-3xl border border-white/10 bg-neutral-900/60 hover:border-white/25 hover:bg-neutral-900/90 backdrop-blur-xl overflow-hidden flex flex-col justify-between transition-all duration-300 shadow-[0_12px_36px_rgba(0,0,0,0.5)] hover:shadow-[0_20px_50px_rgba(0,0,0,0.8)] hover:-translate-y-1.5"
              >
                {/* Image Header */}
                <div className="relative h-48 sm:h-56 w-full overflow-hidden bg-neutral-950">
                  <img
                    src={item.image}
                    alt={item.alt}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 opacity-85 group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-neutral-900 via-neutral-900/40 to-transparent" />

                  <div className="absolute top-4 left-4 z-10">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono uppercase tracking-wider text-white bg-black/60 backdrop-blur-md border border-white/15 shadow-md">
                      <Icon className="w-3.5 h-3.5 text-neutral-300" />
                      <span>{item.label}</span>
                    </span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-5">
                  <div className="space-y-2.5">
                    <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-neutral-100 transition-colors leading-tight">
                      {item.title}
                    </h3>
                    <p className="text-sm sm:text-base text-neutral-300 font-light leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs px-2.5 py-1 rounded-lg bg-white/[0.04] group-hover:bg-white/[0.08] text-neutral-200 border border-white/10 transition-colors"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
};

export default CreativeSideSection;

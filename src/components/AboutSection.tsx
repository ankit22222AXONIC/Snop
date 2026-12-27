import React from 'react';
import { motion } from 'framer-motion';
import { Compass, Lightbulb, Wrench, Sparkles } from 'lucide-react';
import { CreepyButton } from './ui/creepy-button';
import { TapReveal } from './ui/tap-reveal';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="relative w-full max-w-5xl mx-auto px-4 py-20 scroll-mt-24">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.7 }}
        className="flex flex-col space-y-8"
      >
        {/* Section Header */}
        <div className="flex flex-col items-center text-center space-y-2">
          <span className="text-xs sm:text-sm uppercase tracking-widest text-neutral-400 font-mono">
            // Personal Introduction
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight text-white">
            About Me
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-neutral-200 to-neutral-500 rounded-full mt-1" />
        </div>

        {/* Narrative Card */}
        <div className="rounded-3xl border border-white/10 bg-neutral-900/60 backdrop-blur-xl p-6 sm:p-8 md:p-10 shadow-[0_12px_40px_rgba(0,0,0,0.5)]">
          <div className="space-y-6 text-neutral-300 font-light text-base sm:text-lg leading-relaxed">
            <p className="text-lg sm:text-xl text-white font-normal leading-relaxed">
              I&apos;m a student with a strong interest in programming, artificial intelligence, and technology. I enjoy exploring new tools, experimenting with ideas, and understanding how different technologies work. What started as curiosity about computers gradually turned into an interest in programming and building things of my own.
            </p>
            <p>
              I&apos;m still learning and figuring things out as I go. I explore different programming languages, experiment with AI tools, work on personal projects, and try to understand the technology behind them. Sometimes things work, sometimes they don&apos;t, and quite often I find myself going back to fix something I didn&apos;t understand the first time.
            </p>
            <p>
              I don&apos;t have everything figured out, and I&apos;m not trying to pretend that I do. I&apos;m here to learn, experiment, make mistakes, and gradually get better at turning ideas into something real. For me, technology is an opportunity to explore, create, and understand what&apos;s possible.
            </p>
          </div>

          {/* Three Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8 pt-8 border-t border-white/10">
            <TapReveal
              className="rounded-2xl border-white/10 bg-[#121214] text-white [--tap-reveal-1:#141417] [--tap-reveal-2:#19191d] [--tap-reveal-3:#202025] [--tap-reveal-twinkle:#3f3f46] [--tap-reveal-flash:#e4e4e7]"
              contentClassName="flex items-start gap-3.5 p-4"
            >
              <div className="p-2.5 rounded-xl bg-white/5 text-neutral-200 shrink-0">
                <Compass className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-white">Curious by Technology</h3>
                <p className="text-xs text-neutral-400 font-light mt-1 leading-relaxed">
                  Interested in understanding how programming, AI, and technology work.
                </p>
              </div>
            </TapReveal>

            <TapReveal
              className="rounded-2xl border-white/10 bg-[#121214] text-white [--tap-reveal-1:#141417] [--tap-reveal-2:#19191d] [--tap-reveal-3:#202025] [--tap-reveal-twinkle:#3f3f46] [--tap-reveal-flash:#e4e4e7]"
              contentClassName="flex items-start gap-3.5 p-4"
            >
              <div className="p-2.5 rounded-xl bg-white/5 text-neutral-200 shrink-0">
                <Lightbulb className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-white">Learning Through Experience</h3>
                <p className="text-xs text-neutral-400 font-light mt-1 leading-relaxed">
                  Exploring new concepts, experimenting with tools, and learning from mistakes.
                </p>
              </div>
            </TapReveal>

            <TapReveal
              className="rounded-2xl border-white/10 bg-[#121214] text-white [--tap-reveal-1:#141417] [--tap-reveal-2:#19191d] [--tap-reveal-3:#202025] [--tap-reveal-twinkle:#3f3f46] [--tap-reveal-flash:#e4e4e7]"
              contentClassName="flex items-start gap-3.5 p-4"
            >
              <div className="p-2.5 rounded-xl bg-white/5 text-neutral-200 shrink-0">
                <Wrench className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-white">Building Personal Projects</h3>
                <p className="text-xs text-neutral-400 font-light mt-1 leading-relaxed">
                  Turning ideas into small projects and exploring different possibilities.
                </p>
              </div>
            </TapReveal>
          </div>

          {/* Bottom Line */}
          <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-xs font-mono text-neutral-400">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>Student &bull; Technology Enthusiast &bull; Independent Learner</span>
            </div>

            <CreepyButton
              onClick={() => document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' })}
            >
              View Projects
            </CreepyButton>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default AboutSection;

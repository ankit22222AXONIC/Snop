import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, Code2, Globe, Wrench, Palette, Terminal, Sparkles } from 'lucide-react';

interface SkillCard {
  id: string;
  title: string;
  category: 'ai' | 'programming' | 'web' | 'tools-design';
  categoryLabel: string;
  tag: string;
  description: string;
  image: string;
  technologies: string[];
  icon: React.ComponentType<{ className?: string }>;
}

const SKILLS: SkillCard[] = [
  {
    id: 'artificial-intelligence',
    title: 'Artificial Intelligence',
    category: 'ai',
    categoryLabel: 'Artificial Intelligence',
    tag: 'Exploring',
    description: 'Exploring AI tools, language models, AI agents, and how they can be used to build useful applications.',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&auto=format&fit=crop&q=80',
    technologies: ['AI Tools', 'LLMs', 'AI Agents', 'OpenRouter'],
    icon: Bot,
  },
  {
    id: 'programming',
    title: 'Programming',
    category: 'programming',
    categoryLabel: 'Programming',
    tag: 'Learning',
    description: 'Learning programming fundamentals and experimenting with code through small programs and personal projects.',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&auto=format&fit=crop&q=80',
    technologies: ['Python', 'JavaScript', 'TypeScript', 'Programming Logic'],
    icon: Code2,
  },
  {
    id: 'web-development',
    title: 'Web Development',
    category: 'web',
    categoryLabel: 'Web Development',
    tag: 'Exploring',
    description: 'Exploring how websites and web applications are designed, developed, and connected to backend services.',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&auto=format&fit=crop&q=80',
    technologies: ['React', 'Vite', 'HTML & CSS', 'Tailwind CSS'],
    icon: Globe,
  },
  {
    id: 'ai-tools-automation',
    title: 'AI Tools & Automation',
    category: 'ai',
    categoryLabel: 'AI & Automation',
    tag: 'Experimenting',
    description: 'Experimenting with coding assistants, APIs, automation tools, and ways to connect different applications.',
    image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=600&auto=format&fit=crop&q=80',
    technologies: ['OpenRouter', 'APIs', 'MCP', 'AI Coding Tools'],
    icon: Sparkles,
  },
  {
    id: 'design-ui',
    title: 'Design & User Interfaces',
    category: 'tools-design',
    categoryLabel: 'Design',
    tag: 'Interested In',
    description: 'Interested in creating clean, functional interfaces and experimenting with layouts, visual design, and user experience.',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80',
    technologies: ['Figma', 'UI Design', 'Responsive Layouts', 'Prototyping'],
    icon: Palette,
  },
  {
    id: 'development-tools',
    title: 'Development Tools',
    category: 'tools-design',
    categoryLabel: 'Tools',
    tag: 'Exploring',
    description: 'Getting familiar with the tools used to write code, manage projects, test ideas, and work with development environments.',
    image: 'https://images.unsplash.com/photo-1529699211952-734e80c4d42b?w=600&auto=format&fit=crop&q=80',
    technologies: ['VS Code', 'GitHub', 'Git', 'Firebase'],
    icon: Wrench,
  },
];

const CATEGORIES = [
  { key: 'all', label: 'All Interests' },
  { key: 'ai', label: 'Artificial Intelligence' },
  { key: 'programming', label: 'Programming' },
  { key: 'web', label: 'Web Development' },
  { key: 'tools-design', label: 'Tools & Design' },
] as const;

export const InterestsSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const filteredSkills = selectedCategory === 'all'
    ? SKILLS
    : SKILLS.filter(s => s.category === selectedCategory);

  return (
    <section id="skills" className="relative w-full max-w-6xl mx-auto px-4 py-20 sm:py-28 scroll-mt-24">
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
            <Sparkles className="w-3.5 h-3.5 text-neutral-300" />
            <span>// Learning &amp; Exploration</span>
          </div>

          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight text-white select-none">
            Technologies &amp; Interests
          </h2>

          <p className="text-neutral-300 font-light text-base sm:text-lg max-w-2xl mx-auto leading-relaxed px-2">
            A collection of technologies I&apos;m learning, tools I experiment with, and areas of technology that interest me.
          </p>

          <div className="w-16 h-1 bg-gradient-to-r from-neutral-200 via-white to-neutral-500 rounded-full mt-2" />
        </div>

        {/* Interactive Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-3 p-1.5 rounded-2xl border border-white/10 bg-neutral-950/70 backdrop-blur-xl max-w-2xl mx-auto">
          {CATEGORIES.map((cat) => {
            const isActive = selectedCategory === cat.key;
            return (
              <button
                key={cat.key}
                onClick={() => setSelectedCategory(cat.key)}
                className={`relative px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl text-[11px] sm:text-sm font-medium transition-all duration-200 select-none ${
                  isActive
                    ? 'text-white'
                    : 'text-neutral-400 hover:text-white hover:bg-white/[0.04]'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeSkillCategory"
                    className="absolute inset-0 rounded-xl bg-white/15 border border-white/20 shadow-sm"
                    transition={{ type: 'spring', stiffness: 350, damping: 28 }}
                  />
                )}
                <span className="relative z-10">{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Interactive Visual Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          <AnimatePresence>
            {filteredSkills.map((skill, idx) => {
              const Icon = skill.icon;

              return (
                <motion.div
                  key={skill.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.35, delay: idx * 0.05 }}
                  className="group relative rounded-3xl border border-white/10 bg-neutral-900/60 hover:border-white/25 hover:bg-neutral-900/90 backdrop-blur-xl overflow-hidden flex flex-col justify-between transition-all duration-300 shadow-[0_12px_36px_rgba(0,0,0,0.5)] hover:shadow-[0_20px_50px_rgba(0,0,0,0.8)] hover:-translate-y-1.5"
                >
                  {/* Top Image Preview Banner with Gradient Overlay */}
                  <div className="relative h-44 sm:h-48 w-full overflow-hidden bg-neutral-950">
                    <img
                      src={skill.image}
                      alt={skill.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-108 opacity-85 group-hover:opacity-100"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-neutral-900 via-neutral-900/40 to-transparent" />

                    {/* Category & Status Badge */}
                    <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono uppercase tracking-wider text-white bg-black/60 backdrop-blur-md border border-white/15 shadow-md">
                        <Icon className="w-3.5 h-3.5" />
                        <span>{skill.categoryLabel}</span>
                      </span>

                      <span className="text-[10px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-white/10 text-neutral-100 border border-white/20 backdrop-blur-md">
                        {skill.tag}
                      </span>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-5">
                    <div className="space-y-2.5">
                      <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-neutral-100 transition-colors leading-tight">
                        {skill.title}
                      </h3>

                      <p className="text-sm text-neutral-300 font-light leading-relaxed">
                        {skill.description}
                      </p>
                    </div>

                    {/* Technologies Tags List */}
                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {skill.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="text-xs px-2.5 py-1 rounded-lg bg-white/[0.04] group-hover:bg-white/[0.08] text-neutral-200 border border-white/10 transition-colors"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Card Bottom Bar */}
                  <div className="px-6 py-3.5 bg-neutral-950/40 border-t border-white/5 flex items-center justify-between text-xs text-neutral-400">
                    <span className="font-mono text-neutral-400">0{idx + 1}</span>
                    <span className="font-mono text-neutral-300">{skill.tag}</span>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Global Tools Strip */}
        <div className="rounded-2xl border border-white/10 bg-neutral-950/60 backdrop-blur-xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left">
            <h4 className="text-base font-semibold text-white flex items-center justify-center md:justify-start gap-2">
              <Terminal className="w-4 h-4 text-neutral-300" />
              <span>Always Learning</span>
            </h4>
            <p className="text-xs sm:text-sm text-neutral-400 font-light">
              Picking up new tools and exploring ideas one small project at a time.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2">
            {['Python', 'JavaScript', 'TypeScript', 'React', 'Vite', 'Tailwind CSS', 'OpenRouter', 'Git', 'GitHub', 'Firebase', 'Figma'].map((tech) => (
              <span
                key={tech}
                className="px-3 py-1.5 rounded-xl border border-white/10 bg-white/[0.03] text-xs font-mono text-neutral-300 hover:text-white hover:border-white/30 hover:bg-white/[0.08] transition-all cursor-default"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default InterestsSection;

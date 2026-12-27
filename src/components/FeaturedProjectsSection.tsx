import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Github, ExternalLink, Terminal, Sparkles, Layers, ChevronDown } from 'lucide-react';

interface ProjectItem {
  id: string;
  name: string;
  tagline: string;
  category: string;
  filterType: 'ai' | 'desktop' | 'web' | 'experiments';
  status: 'In Development' | 'Experiment' | 'Prototype';
  paragraphs: string[];
  image: string;
  alt: string;
  tags: string[];
  specs: {
    type: string;
    stack: string;
    focus: string;
  };
  githubUrl?: string;
}

const GITHUB_PROFILE = 'https://github.com/ankit22222AXONIC';

const PROJECTS: ProjectItem[] = [
  {
    id: '01',
    name: 'Axonic',
    tagline: 'Personal AI Desktop Assistant',
    category: 'AI & Agents',
    filterType: 'ai',
    status: 'In Development',
    paragraphs: [
      'Axonic is a personal AI assistant designed to provide an easy way to interact with artificial intelligence through a desktop application.',
      'The project focuses on creating a simple chat-based experience where users can enter requests and receive responses using AI models. It uses OpenRouter to connect with different available models and explores how an AI assistant can handle everyday user requests.',
      'I built this project to experiment with AI integration, desktop application development, and creating a useful interface for interacting with AI.',
    ],
    image: './projects/axonic.jpg',
    alt: 'Dark-mode desktop AI chat application interface concept',
    tags: ['Python', 'OpenRouter', 'Desktop UI', 'AI Integration'],
    specs: {
      type: 'Desktop AI Assistant',
      stack: 'Python + OpenRouter',
      focus: 'Chat-based AI interaction on desktop',
    },
    githubUrl: GITHUB_PROFILE,
  },
  {
    id: '02',
    name: 'FormPilot AI',
    tagline: 'AI-Powered Browser Form Assistant',
    category: 'Web Applications',
    filterType: 'web',
    status: 'Prototype',
    paragraphs: [
      'FormPilot AI is a browser extension designed to make filling out online forms easier and more convenient.',
      'The idea is to help users understand forms, match their saved information with the appropriate fields, and assist with filling them automatically. It also explores ways to identify suspicious or potentially untrustworthy forms.',
      'Privacy is an important part of the project. The goal is to handle user information carefully while making repetitive form-filling tasks simpler.',
    ],
    image: './projects/formpilot.jpg',
    alt: 'Browser window showing a form alongside a docked autofill assistant panel',
    tags: ['TypeScript', 'Browser Extensions', 'AI Integration', 'Local Storage', 'Form Automation'],
    specs: {
      type: 'Browser Extension',
      stack: 'TypeScript + Local Storage',
      focus: 'Form matching and privacy-conscious autofill',
    },
    githubUrl: GITHUB_PROFILE,
  },
  {
    id: '03',
    name: 'ATOM AI',
    tagline: 'Personal Machine Learning Experiment',
    category: 'Experiments',
    filterType: 'experiments',
    status: 'Experiment',
    paragraphs: [
      'ATOM AI is a personal experiment focused on understanding how language models work internally.',
      'Instead of simply using an existing AI API, I explored building and training a small language model using Python and PyTorch. The project involves working with text data, creating a vocabulary, preparing training sequences, and experimenting with model training.',
      'This project helped me explore the basics of machine learning and understand some of the processes behind generating text with AI.',
    ],
    image: './projects/atom-ai.jpg',
    alt: 'Dark machine-learning workspace showing code, a neural network diagram, and training curves',
    tags: ['Python', 'PyTorch', 'Machine Learning', 'Language Models', 'Local Processing'],
    specs: {
      type: 'ML Learning Experiment',
      stack: 'Python + PyTorch',
      focus: 'Small language model training fundamentals',
    },
    githubUrl: GITHUB_PROFILE,
  },
  {
    id: '04',
    name: 'HIVE',
    tagline: 'A Network of Collaborative AI Agents',
    category: 'AI & Agents',
    filterType: 'ai',
    status: 'In Development',
    paragraphs: [
      'HIVE is a web-based project built around the idea of multiple AI agents working together.',
      'Instead of having one assistant handle everything, HIVE organizes different agents around different responsibilities. QUEEN acts as the central coordinator, while NOVA focuses on research, CODEX on coding, ECHO on reviewing work, and ATLAS on planning.',
      "The goal is to create a connected environment where these agents can communicate, share information, and contribute to larger tasks. I'm also exploring MCP servers to connect the agents with external applications and services.",
    ],
    image: './projects/hive.jpg',
    alt: 'Black and gold network diagram showing a central node connected to five surrounding nodes',
    tags: ['React', 'TypeScript', 'Firebase', 'AI Models', 'MCP'],
    specs: {
      type: 'Multi-Agent Web App',
      stack: 'React + TypeScript + Firebase',
      focus: 'Coordinating specialized AI agents with MCP',
    },
  },
  {
    id: '05',
    name: 'ZoroPet',
    tagline: 'Python-Based AI Assistant',
    category: 'Desktop Applications',
    filterType: 'desktop',
    status: 'Prototype',
    paragraphs: [
      'ZoroPet is a desktop AI assistant developed using Python and PyQt6.',
      'The application connects to an AI service through OpenRouter and provides a graphical interface for interacting with AI models. The main focus is creating a desktop experience that makes AI interaction simple and accessible.',
      'This project gave me an opportunity to experiment with Python desktop development, API integration, and building graphical applications.',
    ],
    image: './projects/zoropet.jpg',
    alt: 'Compact dark-mode desktop AI chat assistant window concept',
    tags: ['Python', 'PyQt6', 'OpenRouter', 'API Integration'],
    specs: {
      type: 'Desktop Application',
      stack: 'Python + PyQt6 + OpenRouter',
      focus: 'Graphical desktop AI interface',
    },
  },
  {
    id: '06',
    name: 'Pixel-Lumo',
    tagline: 'Creative Software Experiment',
    category: 'Experiments',
    filterType: 'experiments',
    status: 'Experiment',
    paragraphs: [
      'Pixel-Lumo is one of my personal creative projects where I explore ideas around digital visuals, interfaces, and interactive software.',
      'The project gives me an opportunity to experiment with different approaches to building software and explore how design and functionality can come together in an application.',
      'It is part of my journey of trying new ideas, understanding development concepts, and learning by building.',
    ],
    image: './projects/pixel-lumo.jpg',
    alt: 'Minimal creative software canvas featuring glowing isometric pixel blocks',
    tags: ['UI Development', 'Creative Programming', 'Interactive Elements'],
    specs: {
      type: 'Creative Experiment',
      stack: 'UI & Interactive Elements',
      focus: 'Digital visuals and interface exploration',
    },
  },
  {
    id: '07',
    name: 'Questify',
    tagline: 'Productivity & Web Application Project',
    category: 'Web Applications',
    filterType: 'web',
    status: 'In Development',
    paragraphs: [
      'Questify is a web application project exploring productivity, connected services, and AI-powered features.',
      'The idea is to bring different useful features together in a single web experience. The project involves exploring application interfaces, backend services, user workflows, and integrations with external tools.',
      'It has also given me experience working with different development and design platforms while experimenting with how a modern web application can be put together.',
    ],
    image: './projects/questify.jpg',
    alt: 'Dark productivity web application dashboard with task columns',
    tags: ['React', 'Supabase', 'Figma', 'API Integrations', 'Web Development'],
    specs: {
      type: 'Web Application',
      stack: 'React + Supabase + Figma',
      focus: 'Productivity workflows and connected services',
    },
  },
];

const FILTERS = [
  { key: 'all', label: 'All Projects' },
  { key: 'ai', label: 'AI & Agents' },
  { key: 'desktop', label: 'Desktop Applications' },
  { key: 'web', label: 'Web Applications' },
  { key: 'experiments', label: 'Experiments' },
] as const;

export const FeaturedProjectsSection: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [expandedProjectId, setExpandedProjectId] = useState<string | null>(null);

  const filteredProjects =
    activeFilter === 'all'
      ? PROJECTS
      : PROJECTS.filter((p) => p.filterType === activeFilter);

  const toggleSpecs = (id: string) => {
    setExpandedProjectId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="projects" className="relative w-full max-w-6xl mx-auto px-4 py-20 sm:py-28 scroll-mt-24">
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
            <span>// Builds &amp; Experiments</span>
          </div>

          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight text-white select-none">
            Featured Projects
          </h2>

          <p className="text-neutral-300 font-light text-base sm:text-lg max-w-2xl mx-auto leading-relaxed px-2">
            Some of the projects I&apos;ve worked on, ideas I&apos;ve explored, and things I&apos;ve built while learning and experimenting with technology.
          </p>

          <div className="w-16 h-1 bg-gradient-to-r from-neutral-200 via-white to-neutral-500 rounded-full mt-2" />
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 p-1.5 rounded-2xl border border-white/10 bg-neutral-950/70 backdrop-blur-xl w-full sm:w-auto max-w-3xl mx-auto">
          {FILTERS.map((f) => {
            const isActive = activeFilter === f.key;
            return (
              <button
                key={f.key}
                onClick={() => setActiveFilter(f.key)}
                className={`relative px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl text-[11px] sm:text-sm font-medium transition-all duration-200 select-none ${
                  isActive
                    ? 'text-white'
                    : 'text-neutral-400 hover:text-white hover:bg-white/[0.04]'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeProjectFilter"
                    className="absolute inset-0 rounded-xl bg-white/15 border border-white/20 shadow-sm"
                    transition={{ type: 'spring', stiffness: 350, damping: 28 }}
                  />
                )}
                <span className="relative z-10">{f.label}</span>
              </button>
            );
          })}
        </div>

        {/* Responsive 2-Column Project Grid (odd final card spans full row on desktop) */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          <AnimatePresence>
            {filteredProjects.map((proj, idx) => {
              const isExpanded = expandedProjectId === proj.id;
              const isFeaturedWide =
                filteredProjects.length % 2 === 1 && idx === filteredProjects.length - 1;

              return (
                <motion.div
                  key={proj.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.35, delay: idx * 0.05 }}
                  className={`group relative rounded-3xl border border-white/10 bg-neutral-900/60 hover:bg-neutral-900/85 hover:border-white/25 backdrop-blur-xl overflow-hidden flex flex-col justify-between transition-all duration-300 shadow-[0_12px_36px_rgba(0,0,0,0.5)] hover:shadow-[0_20px_50px_rgba(0,0,0,0.8)] hover:-translate-y-1.5 ${
                    isFeaturedWide ? 'md:col-span-2 md:flex-row' : ''
                  }`}
                >
                  {/* Top / Left Image Banner */}
                  <div
                    className={`relative w-full aspect-[16/9] overflow-hidden bg-neutral-950 shrink-0 ${
                      isFeaturedWide ? 'md:w-[46%] md:aspect-auto md:min-h-[320px]' : ''
                    }`}
                  >
                    <img
                      src={proj.image}
                      alt={proj.alt}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 opacity-90 group-hover:opacity-100"
                    />
                    <div
                      className={`absolute inset-0 bg-gradient-to-t from-neutral-950/90 via-neutral-900/30 to-transparent ${
                        isFeaturedWide ? 'md:bg-gradient-to-t md:from-neutral-950/90 md:via-transparent md:to-neutral-950/40' : ''
                      }`}
                    />

                    {/* Minimal Category & Status Badges */}
                    <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2 z-10">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono uppercase tracking-wider text-white bg-black/65 backdrop-blur-md border border-white/15 shadow-md">
                        <Layers className="w-3.5 h-3.5 text-neutral-300" />
                        <span>{proj.category}</span>
                      </span>

                      <span className="text-[10px] font-medium uppercase tracking-wider px-2.5 py-0.5 rounded-full border border-white/20 bg-black/65 text-neutral-100 backdrop-blur-md shrink-0">
                        {proj.status}
                      </span>
                    </div>

                    {/* Number and Name Overlay */}
                    <div className="absolute bottom-3 left-5 right-5 z-10">
                      <span className="text-[11px] font-mono text-neutral-300">PROJECT {proj.id}</span>
                      <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight drop-shadow-md">
                        {proj.name}
                      </h3>
                    </div>
                  </div>

                  {/* Card Body + Action Bar */}
                  <div className="flex-1 flex flex-col justify-between">
                    <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-5">
                      <div className="space-y-3">
                        <p className="text-sm sm:text-base font-medium text-white/95 leading-snug">
                          {proj.tagline}
                        </p>
                        <div className="space-y-2.5 text-sm text-neutral-300 font-light leading-relaxed">
                          {proj.paragraphs.map((para, pIdx) => (
                            <p key={pIdx}>{para}</p>
                          ))}
                        </div>
                      </div>

                      {/* Tags at Bottom of Content */}
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {proj.tags.map((tag) => (
                          <span
                            key={tag}
                            className="text-xs px-2.5 py-1 rounded-lg bg-white/[0.04] group-hover:bg-white/[0.08] text-neutral-200 border border-white/10 transition-colors"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      {/* Interactive Specs Drawer */}
                      {isExpanded && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.25 }}
                          className="rounded-2xl border border-white/10 bg-neutral-950/70 p-4 space-y-2 text-xs font-mono"
                        >
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-neutral-300 border-b border-white/5 pb-1.5">
                            <span className="text-neutral-400">Type:</span>
                            <span className="text-white font-medium">{proj.specs.type}</span>
                          </div>
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-neutral-300 border-b border-white/5 pb-1.5">
                            <span className="text-neutral-400">Stack:</span>
                            <span className="text-white font-medium">{proj.specs.stack}</span>
                          </div>
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-neutral-300">
                            <span className="text-neutral-400">Focus:</span>
                            <span className="text-neutral-100 font-medium">{proj.specs.focus}</span>
                          </div>
                        </motion.div>
                      )}
                    </div>

                    {/* Card Bottom Bar */}
                    <div className="px-6 sm:px-8 py-4 bg-neutral-950/40 border-t border-white/10 flex items-center justify-between gap-2">
                      <button
                        onClick={() => toggleSpecs(proj.id)}
                        className="inline-flex items-center gap-1.5 text-xs font-mono text-neutral-300 hover:text-white transition-colors py-1 px-2.5 rounded-lg hover:bg-white/5 border border-transparent hover:border-white/10"
                      >
                        <Terminal className="w-3.5 h-3.5 text-neutral-400" />
                        <span>{isExpanded ? 'Hide Specs' : 'Inspect Specs'}</span>
                        <ChevronDown
                          className={`w-3.5 h-3.5 transition-transform duration-200 ${
                            isExpanded ? 'rotate-180' : ''
                          }`}
                        />
                      </button>

                      {proj.githubUrl && (
                        <a
                          href={proj.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-mono text-neutral-300 hover:text-white transition-colors py-1 px-3 rounded-lg bg-white/[0.04] hover:bg-white/10 border border-white/10"
                        >
                          <Github className="w-3.5 h-3.5" />
                          <span>Repository</span>
                          <ExternalLink className="w-3 h-3 opacity-60 ml-0.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default FeaturedProjectsSection;

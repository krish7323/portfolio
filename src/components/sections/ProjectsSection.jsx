import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Github,
  X,
  CheckCircle2,
  ArrowUpRight,
  ArrowRight,
  Play,
  Film,
  Image as ImageIcon,
  Sparkles,
  Layers,
  Activity,
} from 'lucide-react';
import TiltCard from '../TiltCard';
import { flagshipCaseStudies, otherProjects } from '../../data/projectsData';

const flagshipList = [flagshipCaseStudies.sfarmart, flagshipCaseStudies.adpayon];

export default function ProjectsSection() {
  const [filter, setFilter] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);
  const [modalTab, setModalTab] = useState('specs');
  const [selectedImage, setSelectedImage] = useState(null);

  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
      const handleKeyDown = (e) => {
        if (e.key === 'Escape') setSelectedProject(null);
      };
      window.addEventListener('keydown', handleKeyDown);
      return () => {
        document.body.style.overflow = 'unset';
        window.removeEventListener('keydown', handleKeyDown);
      };
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [selectedProject]);

  const filteredFlagships =
    filter === 'all'
      ? flagshipList
      : flagshipList.filter((p) => {
          if (filter === 'mobile') return p.slug === 'sfarmart' || p.slug === 'adpayon';
          if (filter === 'fullstack') return p.slug === 'sfarmart' || p.slug === 'adpayon';
          if (filter === 'backend') return p.slug === 'sfarmart' || p.slug === 'adpayon';
          return true;
        });

  const filteredOtherProjects =
    filter === 'all'
      ? otherProjects
      : otherProjects.filter((p) => p.category === filter);

  const openProjectModal = (project, initialTab) => {
    setSelectedProject(project);
    if (initialTab) {
      setModalTab(initialTab);
    } else if (project.hasVideo) {
      setModalTab('video');
    } else {
      setModalTab('specs');
    }
    setSelectedImage(null);
  };

  return (
    <section id="projects" className="py-20 px-6 sm:px-12 lg:px-20 bg-transparent relative z-10 scroll-mt-20">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div>
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-emerald-400 block mb-2">
              Flagship Case Studies &amp; Engineering Work
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Featured Projects &amp; Systems
            </h2>
            <p className="text-zinc-400 text-sm mt-1 max-w-2xl">
              Multi-application software ecosystems, distributed backend services, cloud staging infrastructure, and mobile releases engineered by Krishna Chandra Jha.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 bg-[#0C111E]/80 border border-white/[0.08] p-1.5 rounded-full self-start sm:self-auto shadow-lg backdrop-blur-xl">
            {[
              { id: 'all', label: 'All Projects' },
              { id: 'mobile', label: 'Mobile Apps & Demos' },
              { id: 'fullstack', label: 'Full Stack Web' },
              { id: 'backend', label: 'Backend & APIs' },
            ].map((tab) => (
              <button
                type="button"
                key={tab.id}
                onClick={() => setFilter(tab.id)}
                className={`relative px-4 py-1.5 rounded-full text-xs font-bold transition-all duration-300 ${
                  filter === tab.id
                    ? 'bg-gradient-to-r from-emerald-400 to-teal-400 text-black shadow-[0_0_15px_rgba(16,185,129,0.35)] font-extrabold'
                    : 'text-zinc-400 hover:text-white hover:bg-white/[0.04]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Flagship Case Studies Grid (S-Farmart & ADPAYON) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
          {filteredFlagships.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
            >
              <TiltCard maxTilt={4} scale={1.01} className="h-full">
                <div className="h-full bg-[#0B101D]/85 border border-emerald-500/25 hover:border-emerald-400/60 rounded-3xl p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 shadow-2xl group backdrop-blur-md space-y-6">
                  <div className="space-y-5">
                    {/* Top Row: Badges + Status */}
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className={`inline-flex items-center gap-2 text-[11px] font-mono font-semibold px-3 py-1 rounded-full border ${project.badgeColor} uppercase tracking-wider`}>
                        <span className={`w-2 h-2 rounded-full ${project.dotColor}`} />
                        {project.categoryLabel}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-semibold px-2.5 py-1 rounded-full bg-amber-500/10 text-amber-300 border border-amber-500/25">
                        <Activity className="w-3 h-3" />
                        <span>{project.status}</span>
                      </span>
                    </div>

                    {/* Visual Preview */}
                    <Link
                      to={project.route}
                      className="block rounded-2xl overflow-hidden bg-black/70 border border-white/[0.08] group-hover:border-emerald-500/30 transition-colors"
                    >
                      <div className="h-52 w-full flex items-center justify-center bg-[#070A12] overflow-hidden p-3">
                        <img
                          src={project.cardImage}
                          alt={`${project.shortTitle} visual preview`}
                          className="h-full w-auto object-contain rounded-lg group-hover:scale-[1.03] transition-transform duration-500"
                        />
                      </div>
                    </Link>

                    {/* Title & Role */}
                    <div className="space-y-2">
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-zinc-300 bg-white/[0.04] border border-white/[0.08] px-2.5 py-0.5 rounded-md">
                        <span className="text-emerald-400 font-semibold">Role:</span> {project.role}
                      </span>
                      <h3 className="text-xl sm:text-2xl font-extrabold text-white group-hover:text-emerald-300 transition-colors leading-snug">
                        {project.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                        {project.shortDescription}
                      </p>
                    </div>

                    {/* Major Engineering Contributions */}
                    <ul className="space-y-2">
                      {project.cardHighlights.map((item, i) => (
                        <li key={i} className="text-xs sm:text-sm text-zinc-200 flex items-start gap-2.5">
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Tech Badges + View Case Study CTA */}
                  <div className="space-y-4 pt-4 border-t border-white/[0.08]">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.slice(0, 8).map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-0.5 rounded-md bg-[#12192B] text-zinc-300 text-[11px] font-mono border border-white/[0.06]"
                        >
                          {tag}
                        </span>
                      ))}
                      {project.tags.length > 8 && (
                        <span className="px-2 py-0.5 rounded-md bg-white/[0.04] text-zinc-400 text-[11px] font-mono">
                          +{project.tags.length - 8} more
                        </span>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <Link
                        to={project.route}
                        data-cursor="Case Study"
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 text-black text-xs font-extrabold shadow-lg shadow-emerald-500/20 hover:shadow-emerald-500/40 hover:scale-105 transition-all"
                      >
                        <span>View Case Study</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                      <span className="text-[11px] font-mono text-zinc-400">
                        {project.route}
                      </span>
                    </div>
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>

        {/* Additional Production & Full-Stack Projects */}
        <div className="space-y-6 pt-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-zinc-200 tracking-tight">
              Additional Applications &amp; Platform Builds
            </h3>
            <span className="text-xs font-mono text-zinc-500">
              {filteredOtherProjects.length} projects
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence>
              {filteredOtherProjects.map((project, index) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 25 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                >
                  <TiltCard maxTilt={6} scale={1.02} className="h-full">
                    <div className="bg-[#0C111E]/65 border border-white/[0.08] hover:border-emerald-500/50 rounded-2xl p-6 flex flex-col justify-between h-full transition-all duration-300 shadow-xl group backdrop-blur-md">
                      <div>
                        <div className="flex items-start justify-between gap-2 mb-3.5">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className={`w-2.5 h-2.5 rounded-full ${project.dotColor}`} />
                            <span className={`text-[11px] font-mono font-semibold px-2.5 py-0.5 rounded-full border ${project.badgeColor} uppercase tracking-wider`}>
                              {project.categoryLabel}
                            </span>
                            {project.playStoreTag && (
                              <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                                ★ {project.playStoreTag}
                              </span>
                            )}
                          </div>

                          {project.link && (
                            <a
                              href={project.link}
                              target="_blank"
                              rel="noopener noreferrer"
                              data-cursor="GitHub"
                              aria-label={`View ${project.title} repository on GitHub`}
                              className="p-2 rounded-xl bg-[#12192B]/80 border border-white/[0.08] text-zinc-400 hover:text-white hover:border-white/[0.2] transition-colors shrink-0"
                              title="View Source Code"
                            >
                              <Github className="w-3.5 h-3.5" />
                            </a>
                          )}
                        </div>

                        <h4 className="text-lg font-bold text-white mb-2 group-hover:text-emerald-400 transition-colors leading-snug">
                          {project.title}
                        </h4>

                        {project.hasVideo && (
                          <div className="mb-3.5">
                            <button
                              type="button"
                              onClick={() => openProjectModal(project, 'video')}
                              className="w-full py-2 px-3 rounded-xl bg-gradient-to-r from-cyan-500/15 via-emerald-500/15 to-indigo-500/15 border border-cyan-500/30 text-cyan-300 hover:text-white hover:border-cyan-400/60 transition-all flex items-center justify-between text-xs font-bold shadow-sm"
                            >
                              <span className="flex items-center gap-2">
                                <Play className="w-3.5 h-3.5 text-emerald-400 fill-emerald-400" />
                                <span>Watch Live App Video Demo</span>
                              </span>
                              <span className="text-[10px] font-mono uppercase bg-cyan-500/20 px-2 py-0.5 rounded">MP4 Demo</span>
                            </button>
                          </div>
                        )}

                        <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed mb-4">
                          {project.shortDescription || project.description}
                        </p>

                        <ul className="space-y-1.5 mb-5">
                          {project.highlights.slice(0, 3).map((item, i) => (
                            <li key={i} className="text-xs text-zinc-300 flex items-start gap-2">
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                              <span className="line-clamp-2">{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <div className="flex flex-wrap gap-1.5 pt-3.5 border-t border-white/[0.08] mb-4">
                          {project.tags.slice(0, 6).map((tag, i) => (
                            <span
                              key={i}
                              className="px-2 py-0.5 rounded-md bg-[#12192B]/80 text-zinc-300 text-[11px] font-mono border border-white/[0.05]"
                            >
                              {tag}
                            </span>
                          ))}
                          {project.tags.length > 6 && (
                            <span className="px-1.5 py-0.5 rounded-md bg-white/[0.04] text-zinc-400 text-[10px] font-mono">
                              +{project.tags.length - 6} more
                            </span>
                          )}
                        </div>

                        <div className="flex items-center justify-between pt-1">
                          <button
                            type="button"
                            onClick={() => openProjectModal(project)}
                            data-cursor="Inspect"
                            className="text-xs font-bold text-emerald-400 hover:text-emerald-300 transition-colors flex items-center gap-1.5 py-1"
                          >
                            <span>View Details</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </button>

                          {project.link && (
                            <a
                              href={project.link}
                              target="_blank"
                              rel="noopener noreferrer"
                              data-cursor="GitHub"
                              className="text-xs font-mono text-zinc-400 hover:text-white transition-colors flex items-center gap-1"
                            >
                              <span>Repository</span>
                              <span>→</span>
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </TiltCard>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Interactive Project Details Modal for Additional Projects */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {selectedProject && (
              <div
                className="fixed inset-0 z-[99999] flex items-center justify-center p-4 bg-black/90 backdrop-blur-2xl"
                onClick={(e) => {
                  if (e.target === e.currentTarget) setSelectedProject(null);
                }}
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.95, y: 15 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: 15 }}
                  transition={{ duration: 0.25, ease: 'easeOut' }}
                  className="w-full max-w-4xl bg-[#090D17] border border-white/[0.2] rounded-3xl p-6 sm:p-8 shadow-[0_0_50px_rgba(0,0,0,0.9)] space-y-6 relative max-h-[90vh] overflow-y-auto z-10"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    aria-label="Close modal"
                    className="absolute top-5 right-5 p-2.5 rounded-full bg-[#141B2D] border border-white/[0.15] text-zinc-300 hover:text-white hover:border-white/40 transition-all z-30 shadow-lg"
                    title="Close (Esc)"
                  >
                    <X className="w-4 h-4" />
                  </button>

                  <div className="pr-10 space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className={`text-xs font-mono font-bold px-3 py-0.5 rounded-full border ${selectedProject.badgeColor} uppercase tracking-wider inline-block`}>
                        {selectedProject.categoryLabel}
                      </span>
                      {selectedProject.playStoreTag && (
                        <span className="text-xs font-mono font-bold px-3 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                          ★ {selectedProject.playStoreTag}
                        </span>
                      )}
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-bold text-white">{selectedProject.title}</h3>
                    <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">{selectedProject.description}</p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 border-b border-white/[0.1] pb-3">
                    {selectedProject.hasVideo && (
                      <button
                        type="button"
                        onClick={() => {
                          setModalTab('video');
                          setSelectedImage(null);
                        }}
                        className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                          modalTab === 'video'
                            ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 shadow-md'
                            : 'text-zinc-400 hover:text-white hover:bg-white/[0.04]'
                        }`}
                      >
                        <Film className="w-3.5 h-3.5" />
                        <span>Live Video Demo</span>
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => {
                        setModalTab('specs');
                        setSelectedImage(null);
                      }}
                      className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                        modalTab === 'specs'
                          ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 shadow-md'
                          : 'text-zinc-400 hover:text-white hover:bg-white/[0.04]'
                      }`}
                    >
                      <Layers className="w-3.5 h-3.5" />
                      <span>Features &amp; Stack</span>
                    </button>

                    {selectedProject.screenshots && selectedProject.screenshots.length > 0 && (
                      <button
                        type="button"
                        onClick={() => setModalTab('screenshots')}
                        className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                          modalTab === 'screenshots'
                            ? 'bg-teal-500/20 text-teal-300 border border-teal-500/40 shadow-md'
                            : 'text-zinc-400 hover:text-white hover:bg-white/[0.04]'
                        }`}
                      >
                        <ImageIcon className="w-3.5 h-3.5" />
                        <span>Screenshots ({selectedProject.screenshots.length})</span>
                      </button>
                    )}
                  </div>

                  {selectedProject.hasVideo && modalTab === 'video' && (
                    <div className="space-y-3">
                      <div className="relative rounded-2xl overflow-hidden bg-black border border-white/[0.15] shadow-2xl flex items-center justify-center max-h-[460px]">
                        <video
                          key={selectedProject.videoDemo}
                          controls
                          autoPlay
                          muted
                          playsInline
                          className="w-full max-h-[440px] object-contain mx-auto"
                          src={selectedProject.videoDemo}
                        >
                          Your browser does not support the video tag.
                        </video>
                      </div>
                      <p className="text-xs text-zinc-400 text-center font-mono">
                        Screen recording of the mobile application in action.
                      </p>
                    </div>
                  )}

                  {selectedProject.screenshots && modalTab === 'screenshots' && (
                    <div className="space-y-4">
                      {selectedImage ? (
                        <div className="space-y-3">
                          <button
                            type="button"
                            onClick={() => setSelectedImage(null)}
                            className="text-xs text-cyan-400 font-bold hover:underline flex items-center gap-1"
                          >
                            ← Back to gallery
                          </button>
                          <div className="rounded-2xl overflow-hidden bg-black border border-white/[0.15] max-h-[500px] flex items-center justify-center p-2">
                            <img
                              src={selectedImage.src}
                              alt={selectedImage.title}
                              className="max-h-[480px] w-auto object-contain mx-auto rounded-lg shadow-2xl"
                            />
                          </div>
                          <p className="text-xs font-semibold text-center text-zinc-200">{selectedImage.title}</p>
                        </div>
                      ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                          {selectedProject.screenshots.map((s, idx) => (
                            <div
                              key={idx}
                              onClick={() => setSelectedImage(s)}
                              className="cursor-pointer group rounded-2xl overflow-hidden bg-black/60 border border-white/[0.12] hover:border-emerald-500/50 transition-all p-2 shadow-lg"
                            >
                              <div className="aspect-[9/16] overflow-hidden rounded-xl bg-black flex items-center justify-center">
                                <img
                                  src={s.src}
                                  alt={s.title}
                                  className="w-full h-full object-contain group-hover:scale-105 transition-transform"
                                />
                              </div>
                              <span className="text-xs text-zinc-300 font-medium block mt-2 px-1 text-center">{s.title}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}

                  {modalTab === 'specs' && (
                    <div className="space-y-6">
                      <div className="space-y-3">
                        <h4 className="text-xs font-mono uppercase text-zinc-400 font-bold tracking-wider">
                          Technical Highlights &amp; Integration:
                        </h4>
                        <div className="space-y-2">
                          {selectedProject.highlights.map((h, i) => (
                            <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-300">
                              <span className="text-emerald-400 font-bold">•</span>
                              <span>{h}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div>
                        <h4 className="text-xs font-mono uppercase text-zinc-400 font-bold tracking-wider mb-2.5">
                          Technology Badges:
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {selectedProject.tags.map((tag, i) => (
                            <span key={i} className="px-3 py-1 rounded-lg bg-[#141B2D] text-emerald-300 text-xs font-mono border border-emerald-500/30">
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="pt-4 border-t border-white/[0.1] flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      {selectedProject.playStoreTag ? (
                        <span className="text-xs font-bold text-emerald-400 flex items-center gap-1.5 font-mono">
                          <Sparkles className="w-4 h-4" />
                          <span>{selectedProject.playStoreTag}</span>
                        </span>
                      ) : (
                        <span className="text-xs font-mono text-zinc-400">Full-Stack Application</span>
                      )}
                    </div>

                    {selectedProject.link && (
                      <a
                        href={selectedProject.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-6 py-2.5 rounded-full bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 text-black font-extrabold text-xs flex items-center gap-2 shadow-lg shadow-emerald-500/25 hover:scale-105 transition-transform"
                      >
                        <Github className="w-4 h-4" />
                        <span>View Repository on GitHub</span>
                      </a>
                    )}
                  </div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
}

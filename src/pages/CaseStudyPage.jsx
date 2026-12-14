import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Cloud,
  Cpu,
  Database,
  Image as ImageIcon,
  Layers,
  Lock,
  Network,
  Server,
  ShieldCheck,
  Sparkles,
  Wrench,
  X,
  ZoomIn,
  FileCheck2,
  Activity,
} from 'lucide-react';
import { flagshipCaseStudies } from '../data/projectsData';
import TiltCard from '../components/TiltCard';

const sectionNav = [
  { id: 'overview', label: 'Overview' },
  { id: 'ecosystem', label: 'Ecosystem & Modules' },
  { id: 'architecture', label: 'Architecture' },
  { id: 'challenges', label: 'Challenges' },
  { id: 'security', label: 'Security & Backend' },
  { id: 'cloud', label: 'Cloud & Testing' },
  { id: 'screenshots', label: 'Screenshots' },
  { id: 'status', label: 'Stack & Status' },
];

export default function CaseStudyPage({ slug }) {
  const project = flagshipCaseStudies[slug];
  const otherSlug = slug === 'sfarmart' ? 'adpayon' : 'sfarmart';
  const otherProject = flagshipCaseStudies[otherSlug];
  const [lightboxImage, setLightboxImage] = useState(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    if (!project) return;

    const prevTitle = document.title;
    const descEl = document.querySelector('meta[name="description"]');
    const prevDesc = descEl ? descEl.getAttribute('content') : '';

    document.title = `${project.shortTitle} Case Study — Krishna Chandra Jha | Full Stack Software Developer`;
    if (descEl) {
      descEl.setAttribute('content', project.shortDescription);
    }

    return () => {
      document.title = prevTitle;
      if (descEl && prevDesc) {
        descEl.setAttribute('content', prevDesc);
      }
    };
  }, [project]);

  useEffect(() => {
    if (!lightboxImage) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setLightboxImage(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxImage]);

  if (!project) return null;

  return (
    <div className="min-h-screen bg-[#06080F] text-zinc-100 pb-20">
      {/* Top Sticky Case Study Navigation Bar */}
      <div className="sticky top-0 z-40 bg-[#06080F]/90 backdrop-blur-2xl border-b border-white/[0.08] px-6 sm:px-12 lg:px-20 py-3.5">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link
              to="/#projects"
              data-cursor="Back"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0D1424] border border-white/[0.1] hover:border-emerald-500/40 text-xs font-bold text-zinc-200 hover:text-emerald-300 transition-all"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Portfolio</span>
            </Link>
            <span className="hidden sm:inline-block text-xs font-mono text-zinc-500">
              /projects/{project.slug}
            </span>
          </div>

          <nav aria-label="Case study sections" className="hidden lg:flex items-center gap-1.5">
            {sectionNav.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="px-3 py-1.5 rounded-full text-xs font-semibold text-zinc-400 hover:text-white hover:bg-white/[0.05] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 text-black text-xs font-extrabold shadow-md shadow-emerald-500/20 hover:scale-105 transition-transform"
          >
            <span>Resume PDF</span>
          </a>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-20 pt-10 space-y-16">
        {/* Hero Header */}
        <motion.header
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="space-y-6 border-b border-white/[0.08] pb-12"
        >
          <div className="flex flex-wrap items-center gap-2.5">
            <span className={`inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-mono font-bold border ${project.badgeColor} uppercase tracking-wider`}>
              <span className={`w-2 h-2 rounded-full ${project.dotColor}`} />
              {project.categoryLabel}
            </span>
            <span className="px-3.5 py-1 rounded-full text-xs font-mono font-semibold bg-white/[0.05] text-zinc-200 border border-white/[0.1]">
              Role: {project.role}
            </span>
            <span className="px-3.5 py-1 rounded-full text-xs font-mono font-semibold bg-amber-500/10 text-amber-300 border border-amber-500/30">
              Status: {project.status}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight max-w-4xl">
            {project.title}
          </h1>

          <p className="text-zinc-300 text-sm sm:text-base leading-relaxed max-w-3xl">
            {project.shortDescription}
          </p>

          <div className="flex flex-wrap gap-2 pt-1">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 rounded-lg bg-[#0D1424] border border-white/[0.08] text-xs font-mono text-emerald-300"
              >
                {tag}
              </span>
            ))}
          </div>
        </motion.header>

        {/* 1, 2, 3, 4: Overview, Business Problem, Technical Solution & My Role */}
        <section id="overview" className="space-y-8 scroll-mt-24">
          <div className="space-y-2">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-emerald-400 block">
              01 — Project Context
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Overview, Problem Statement &amp; Engineering Solution
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <TiltCard maxTilt={4} scale={1.01} className="h-full">
              <div className="h-full bg-[#0C111E]/75 border border-white/[0.08] rounded-2xl p-6 space-y-3 backdrop-blur-md">
                <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-emerald-400">
                  <Sparkles className="w-4 h-4" />
                  <span>Project Overview</span>
                </div>
                <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">{project.overview}</p>
              </div>
            </TiltCard>

            <TiltCard maxTilt={4} scale={1.01} className="h-full">
              <div className="h-full bg-[#0C111E]/75 border border-white/[0.08] rounded-2xl p-6 space-y-3 backdrop-blur-md">
                <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-rose-400">
                  <Wrench className="w-4 h-4" />
                  <span>Business Problem</span>
                </div>
                <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">{project.businessProblem}</p>
              </div>
            </TiltCard>

            <TiltCard maxTilt={4} scale={1.01} className="h-full">
              <div className="h-full bg-[#0C111E]/75 border border-white/[0.08] rounded-2xl p-6 space-y-3 backdrop-blur-md">
                <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-cyan-400">
                  <Cpu className="w-4 h-4" />
                  <span>Technical Solution</span>
                </div>
                <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">{project.technicalSolution}</p>
              </div>
            </TiltCard>
          </div>

          {/* My Role & Contributions */}
          <div className="bg-[#0C111E]/75 border border-white/[0.08] rounded-2xl p-6 sm:p-8 space-y-5 backdrop-blur-md">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] pb-4">
              <div>
                <span className="text-xs font-mono uppercase tracking-wider text-emerald-400 font-bold block">
                  02 — Role &amp; Contributions
                </span>
                <h3 className="text-lg sm:text-xl font-bold text-white mt-0.5">
                  {project.role}
                </h3>
              </div>
              <span className="text-xs font-mono text-zinc-400">End-to-End Engineering Scope</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {project.myContributions.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3 p-3.5 rounded-xl bg-[#12192B]/70 border border-white/[0.06]"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span className="text-xs sm:text-sm text-zinc-200 leading-relaxed">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5 & 6: Application Ecosystem & Functional Modules */}
        <section id="ecosystem" className="space-y-8 scroll-mt-24">
          <div className="space-y-2">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-cyan-400 block">
              03 — Applications &amp; Modules
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Application Ecosystem &amp; Functional Modules
            </h2>
          </div>

          <div className={`grid grid-cols-1 md:grid-cols-2 ${project.ecosystem.length === 4 ? 'xl:grid-cols-4' : 'lg:grid-cols-3'} gap-5`}>
            {project.ecosystem.map((app) => (
              <div
                key={app.name}
                className="bg-[#0C111E]/75 border border-white/[0.08] hover:border-emerald-500/40 rounded-2xl p-5 space-y-3 transition-colors"
              >
                <div className="flex items-center gap-2 text-emerald-400">
                  <Layers className="w-4 h-4 shrink-0" />
                  <span className="text-[11px] font-mono font-bold uppercase tracking-wider">
                    {app.platform}
                  </span>
                </div>
                <h3 className="text-base font-bold text-white">{app.name}</h3>
                <p className="text-xs text-zinc-300 leading-relaxed">{app.summary}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {project.functionalModules.map((mod) => (
              <div
                key={mod.group}
                className="bg-[#0C111E]/75 border border-white/[0.08] rounded-2xl p-6 space-y-4"
              >
                <h3 className="text-sm font-mono font-bold uppercase tracking-wider text-emerald-300 flex items-center gap-2">
                  <Network className="w-4 h-4 text-emerald-400" />
                  <span>{mod.group}</span>
                </h3>
                <ul className="space-y-2.5">
                  {mod.items.map((feat, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-300">
                      <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* 7: System & Application Architecture Diagram */}
        <section id="architecture" className="space-y-6 scroll-mt-24">
          <div className="space-y-2">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-indigo-400 block">
              04 — System Topology
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Application &amp; Infrastructure Architecture
            </h2>
          </div>

          <div className="bg-[#0C111E]/85 border border-white/[0.1] rounded-3xl p-5 sm:p-8 space-y-4 shadow-2xl">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-mono text-zinc-400">
                {project.architectureDiagram.caption}
              </span>
              <button
                type="button"
                onClick={() =>
                  setLightboxImage({
                    src: project.architectureDiagram.src,
                    title: project.architectureDiagram.caption,
                  })
                }
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#141C30] border border-white/[0.1] text-xs font-mono text-zinc-200 hover:text-emerald-300 hover:border-emerald-500/40 transition-colors"
              >
                <ZoomIn className="w-3.5 h-3.5" />
                <span>Expand Diagram</span>
              </button>
            </div>

            <div
              onClick={() =>
                setLightboxImage({
                  src: project.architectureDiagram.src,
                  title: project.architectureDiagram.caption,
                })
              }
              className="cursor-pointer rounded-2xl overflow-hidden bg-black border border-white/[0.08] flex items-center justify-center p-3 sm:p-6"
            >
              <img
                src={project.architectureDiagram.src}
                alt={project.architectureDiagram.alt}
                className="max-h-[520px] w-auto object-contain mx-auto rounded-lg"
              />
            </div>
          </div>
        </section>

        {/* 8: Engineering Challenges */}
        <section id="challenges" className="space-y-6 scroll-mt-24">
          <div className="space-y-2">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-amber-400 block">
              05 — Problem Solving
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Engineering Challenges &amp; Architectural Decisions
            </h2>
          </div>

          <div className="space-y-5">
            {project.engineeringChallenges.map((item, idx) => (
              <div
                key={item.title}
                className="bg-[#0C111E]/75 border border-white/[0.08] rounded-2xl p-6 space-y-4"
              >
                <div className="flex items-center gap-3">
                  <span className="px-2.5 py-1 rounded-md bg-white/[0.06] text-xs font-mono text-zinc-300">
                    0{idx + 1}
                  </span>
                  <h3 className="text-base sm:text-lg font-bold text-white">{item.title}</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
                  <div className="p-4 rounded-xl bg-rose-500/[0.06] border border-rose-500/20 space-y-1.5">
                    <span className="text-[11px] font-mono font-bold uppercase text-rose-400 block">Problem</span>
                    <p className="text-xs text-zinc-300 leading-relaxed">{item.problem}</p>
                  </div>
                  <div className="p-4 rounded-xl bg-cyan-500/[0.06] border border-cyan-500/20 space-y-1.5">
                    <span className="text-[11px] font-mono font-bold uppercase text-cyan-400 block">Solution</span>
                    <p className="text-xs text-zinc-300 leading-relaxed">{item.solution}</p>
                  </div>
                  <div className="p-4 rounded-xl bg-emerald-500/[0.06] border border-emerald-500/20 space-y-1.5">
                    <span className="text-[11px] font-mono font-bold uppercase text-emerald-400 block">Engineering Outcome</span>
                    <p className="text-xs text-zinc-300 leading-relaxed">{item.outcome}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 9 & 10: Security Architecture & Database/Backend Engineering */}
        <section id="security" className="grid grid-cols-1 lg:grid-cols-2 gap-8 scroll-mt-24">
          <div className="bg-[#0C111E]/75 border border-white/[0.08] rounded-2xl p-6 sm:p-7 space-y-5">
            <div className="space-y-1">
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-emerald-400 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4" />
                <span>06 — Security Architecture</span>
              </span>
              <h2 className="text-xl font-bold text-white">Authentication, Authorization &amp; Protection</h2>
            </div>

            <div className="space-y-3">
              {project.securityArchitecture.map((sec) => (
                <div key={sec.title} className="p-3.5 rounded-xl bg-[#12192B]/80 border border-white/[0.06] space-y-1">
                  <div className="text-xs font-bold text-white flex items-center gap-2">
                    <Lock className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>{sec.title}</span>
                  </div>
                  <p className="text-xs text-zinc-400 leading-relaxed">{sec.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-[#0C111E]/75 border border-white/[0.08] rounded-2xl p-6 sm:p-7 space-y-5">
            <div className="space-y-1">
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-cyan-400 flex items-center gap-2">
                <Database className="w-4 h-4" />
                <span>07 — Database &amp; Backend Engineering</span>
              </span>
              <h2 className="text-xl font-bold text-white">Data Layer, Patterns &amp; Service Topology</h2>
            </div>

            <div className="space-y-3">
              {project.databaseAndBackend.map((db) => (
                <div key={db.title} className="p-3.5 rounded-xl bg-[#12192B]/80 border border-white/[0.06] space-y-1">
                  <div className="text-xs font-bold text-white flex items-center gap-2">
                    <Server className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                    <span>{db.title}</span>
                  </div>
                  <p className="text-xs text-zinc-400 leading-relaxed">{db.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 11 & 12: Cloud Infrastructure & Testing/Validation */}
        <section id="cloud" className="grid grid-cols-1 lg:grid-cols-2 gap-8 scroll-mt-24">
          <div className="bg-[#0C111E]/75 border border-white/[0.08] rounded-2xl p-6 sm:p-7 space-y-5">
            <div className="space-y-1">
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-indigo-400 flex items-center gap-2">
                <Cloud className="w-4 h-4" />
                <span>08 — Cloud &amp; Release Infrastructure</span>
              </span>
              <h2 className="text-xl font-bold text-white">Deployment, Containers &amp; Store Pipelines</h2>
            </div>

            <div className="space-y-3">
              {project.cloudInfrastructure.map((c) => (
                <div key={c.title} className="p-3.5 rounded-xl bg-[#12192B]/80 border border-white/[0.06] space-y-1">
                  <div className="text-xs font-bold text-white">{c.title}</div>
                  <p className="text-xs text-zinc-400 leading-relaxed">{c.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-[#0C111E]/75 border border-white/[0.08] rounded-2xl p-6 sm:p-7 space-y-5">
            <div className="space-y-1">
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-amber-400 flex items-center gap-2">
                <FileCheck2 className="w-4 h-4" />
                <span>09 — Testing &amp; Validation</span>
              </span>
              <h2 className="text-xl font-bold text-white">Automated Checks &amp; Release Verification</h2>
            </div>

            <div className="space-y-3">
              {project.testingAndValidation.map((t) => (
                <div key={t.title} className="p-3.5 rounded-xl bg-[#12192B]/80 border border-white/[0.06] space-y-1">
                  <div className="text-xs font-bold text-white">{t.title}</div>
                  <p className="text-xs text-zinc-400 leading-relaxed">{t.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 13: Real Application Screenshots & Organized Placeholders */}
        <section id="screenshots" className="space-y-6 scroll-mt-24">
          <div className="space-y-2">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-teal-400 block">
              10 — Visual Evidence &amp; Assets
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Application Screenshots &amp; Release Tracks
            </h2>
          </div>

          {project.screenshots && project.screenshots.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {project.screenshots.map((shot) => (
                <div
                  key={shot.src}
                  onClick={() => setLightboxImage(shot)}
                  className="cursor-pointer group bg-[#0C111E]/80 border border-white/[0.1] hover:border-emerald-500/50 rounded-2xl p-3 space-y-3 transition-all shadow-lg"
                >
                  <div className="aspect-[9/16] rounded-xl overflow-hidden bg-black flex items-center justify-center">
                    <img
                      src={shot.src}
                      alt={shot.title}
                      className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <p className="text-xs font-semibold text-zinc-200 text-center px-2 pb-1">
                    {shot.title}
                  </p>
                </div>
              ))}
            </div>
          )}

          {project.screenshotPlaceholders && project.screenshotPlaceholders.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {project.screenshotPlaceholders.map((ph) => (
                <div
                  key={ph.label}
                  className="rounded-2xl border border-dashed border-white/[0.16] bg-[#0A0F1D]/70 p-5 flex flex-col justify-between space-y-4 min-h-[210px]"
                >
                  <div className="space-y-2">
                    <div className="inline-flex items-center gap-2 text-[11px] font-mono font-bold uppercase tracking-wider text-zinc-400">
                      <ImageIcon className="w-3.5 h-3.5 text-cyan-400" />
                      <span>{ph.label}</span>
                    </div>
                    <h3 className="text-sm font-bold text-white">{ph.title}</h3>
                    <p className="text-xs text-zinc-400 leading-relaxed">{ph.note}</p>
                  </div>
                  <div className="pt-2 border-t border-white/[0.06]">
                    <span className="text-[10px] font-mono text-emerald-400/90 break-all block">
                      Asset slot: {ph.slotPath}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* 14: Technology Stack & Current Project Status */}
        <section id="status" className="grid grid-cols-1 lg:grid-cols-12 gap-8 scroll-mt-24">
          <div className="lg:col-span-7 bg-[#0C111E]/75 border border-white/[0.08] rounded-2xl p-6 sm:p-7 space-y-5">
            <div className="space-y-1">
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-emerald-400 block">
                11 — Technology Stack
              </span>
              <h2 className="text-xl font-bold text-white">Tools, Frameworks &amp; Services Used</h2>
            </div>

            <div className="space-y-4">
              {project.techStack.map((grp) => (
                <div key={grp.group} className="space-y-2">
                  <span className="text-xs font-mono font-semibold text-zinc-400 uppercase tracking-wider block">
                    {grp.group}
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {grp.items.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 rounded-lg bg-[#12192B] border border-white/[0.08] text-xs font-mono text-zinc-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#0C111E]/75 border border-white/[0.08] rounded-2xl p-6 sm:p-7 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="space-y-1">
                <span className="text-xs font-mono font-bold uppercase tracking-widest text-amber-400 flex items-center gap-2">
                  <Activity className="w-4 h-4" />
                  <span>12 — Current Development Status</span>
                </span>
                <h2 className="text-xl font-bold text-white">{project.currentStatus.stage}</h2>
              </div>
              <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                {project.currentStatus.summary}
              </p>
            </div>

            <div className="pt-4 border-t border-white/[0.08] flex flex-col gap-3">
              <span className="text-xs font-mono text-zinc-400">Next Case Study</span>
              <Link
                to={otherProject.route}
                className="flex items-center justify-between p-4 rounded-xl bg-[#12192B]/90 border border-white/[0.1] hover:border-emerald-500/40 transition-all group"
              >
                <div>
                  <span className="text-[11px] font-mono text-emerald-400 block">
                    {otherProject.categoryLabel}
                  </span>
                  <span className="text-sm font-bold text-white group-hover:text-emerald-300 transition-colors">
                    {otherProject.title}
                  </span>
                </div>
                <ArrowRight className="w-4 h-4 text-emerald-400 shrink-0 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </section>
      </div>

      {/* Lightbox Modal for Diagrams / Screenshots */}
      <AnimatePresence>
        {lightboxImage && (
          <div
            className="fixed inset-0 z-[99999] bg-black/90 backdrop-blur-xl flex items-center justify-center p-4"
            onClick={(e) => {
              if (e.target === e.currentTarget) setLightboxImage(null);
            }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              className="relative max-w-5xl w-full bg-[#090D17] border border-white/[0.2] rounded-2xl p-4 sm:p-6 space-y-3"
            >
              <button
                type="button"
                onClick={() => setLightboxImage(null)}
                aria-label="Close preview"
                className="absolute top-4 right-4 p-2 rounded-full bg-[#141B2D] border border-white/[0.15] text-zinc-300 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="rounded-xl bg-black flex items-center justify-center max-h-[78vh] overflow-hidden p-2">
                <img
                  src={lightboxImage.src}
                  alt={lightboxImage.title}
                  className="max-h-[74vh] w-auto object-contain mx-auto"
                />
              </div>
              <p className="text-xs font-mono text-zinc-300 text-center">{lightboxImage.title}</p>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Code,
  Layout,
  Smartphone,
  Server,
  Database,
  Cloud,
  ShieldCheck,
  Wrench,
  Trophy,
  GraduationCap,
  Search,
} from 'lucide-react';
import TiltCard from '../TiltCard';

const skills = [
  {
    category: 'Programming Languages',
    icon: Code,
    color: 'text-emerald-400 border-emerald-500/20 bg-emerald-500/10',
    items: ['JavaScript', 'TypeScript', 'SQL'],
  },
  {
    category: 'Frontend Engineering',
    icon: Layout,
    color: 'text-cyan-400 border-cyan-500/20 bg-cyan-500/10',
    items: ['React.js', 'HTML', 'CSS', 'Tailwind CSS'],
  },
  {
    category: 'Mobile Engineering',
    icon: Smartphone,
    color: 'text-teal-400 border-teal-500/20 bg-teal-500/10',
    items: ['React Native', 'Expo', 'Android', 'iOS', 'EAS'],
  },
  {
    category: 'Backend Engineering',
    icon: Server,
    color: 'text-indigo-400 border-indigo-500/20 bg-indigo-500/10',
    items: ['Node.js', 'Express.js', 'REST APIs', 'Socket.IO'],
  },
  {
    category: 'Database and Infrastructure',
    icon: Database,
    color: 'text-sky-400 border-sky-500/20 bg-sky-500/10',
    items: ['MongoDB', 'MongoDB Atlas', 'PostgreSQL', 'Redis'],
  },
  {
    category: 'Cloud and DevOps',
    icon: Cloud,
    color: 'text-amber-400 border-amber-500/20 bg-amber-500/10',
    items: ['AWS EC2', 'Render', 'Docker', 'Docker Compose', 'Linux', 'Vercel'],
  },
  {
    category: 'Security and Architecture',
    icon: ShieldCheck,
    color: 'text-rose-400 border-rose-500/20 bg-rose-500/10',
    items: [
      'JWT',
      'RBAC',
      'OTP Authentication',
      'Rate Limiting',
      'Concurrency Control',
      'Database Transactions',
      'Background Workers',
      'Transactional Outbox',
    ],
  },
  {
    category: 'Development Tools',
    icon: Wrench,
    color: 'text-purple-400 border-purple-500/20 bg-purple-500/10',
    items: [
      'Git',
      'GitHub',
      'Antigravity',
      'VS Code',
      'Automated Testing',
      'App Store Connect',
      'Google Play Console',
    ],
  },
];

const achievements = [
  { text: 'Solved 500+ Data Structures and Algorithms (DSA) problems across LeetCode & coding platforms', icon: '🏆' },
  { text: 'Engineered multi-role mobile & web ecosystems with RBAC, OTP security, and payment workflows', icon: '⚡' },
  { text: 'Configured containerized AWS EC2 and Render staging environments with hybrid databases', icon: '☁️' },
  { text: 'Prepared Android and iOS mobile release builds across Google Play Console and App Store Connect', icon: '📱' },
];

const education = [
  {
    degree: 'Master of Computer Applications (MCA)',
    institution: 'Chandigarh University, Mohali',
    period: '2023 – 2025',
    grade: 'First Division',
  },
  {
    degree: 'B.Sc. (Hons) Mathematics',
    institution: 'J.N. College, Darbhanga',
    period: '2019 – 2023',
    grade: 'Honours',
  },
];

export default function SkillsSection() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredSkills = skills
    .map((group) => ({
      ...group,
      items: group.items.filter((item) => item.toLowerCase().includes(searchTerm.toLowerCase())),
    }))
    .filter((group) => group.items.length > 0);

  return (
    <section id="skills" className="py-20 px-6 sm:px-12 lg:px-20 bg-transparent relative z-10 scroll-mt-20">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div>
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-emerald-400 block mb-2">
              Capabilities &amp; Tools
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Technical Stack &amp; Skills
            </h2>
            <p className="text-zinc-400 text-sm mt-1">
              Full-stack mobile, backend, database, security, cloud, and release engineering technologies.
            </p>
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              aria-label="Search technical skills"
              placeholder="Search technical skills..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-full bg-[#0C111E]/80 border border-white/[0.08] text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-emerald-500/50 shadow-inner transition-colors backdrop-blur-md"
            />
          </div>
        </div>

        {/* Skills Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredSkills.map((group, index) => {
            const Icon = group.icon;
            return (
              <motion.div
                key={group.category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
              >
                <TiltCard maxTilt={6} scale={1.02} className="h-full">
                  <div className="bg-[#0C111E]/70 border border-white/[0.08] hover:border-emerald-500/40 rounded-2xl p-6 h-full transition-colors shadow-xl group backdrop-blur-md">
                    <div className="flex items-center gap-3 mb-5">
                      <div className={`p-2.5 rounded-xl border ${group.color} group-hover:scale-110 transition-transform shadow-[0_0_12px_rgba(16,185,129,0.15)]`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <h3 className="text-sm font-bold text-white leading-snug">
                        {group.category}
                      </h3>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {group.items.map((item) => (
                        <span
                          key={item}
                          className="px-2.5 py-1 rounded-lg bg-[#12192B]/80 text-zinc-200 text-xs font-mono border border-white/[0.06] hover:border-emerald-500/50 hover:text-emerald-300 transition-colors"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>

        {/* Achievements & Education Split */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pt-4">
          <TiltCard maxTilt={4} scale={1.01}>
            <div className="bg-[#0C111E]/70 border border-white/[0.08] rounded-2xl p-7 h-full space-y-6 shadow-xl backdrop-blur-md">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20 shadow-[0_0_15px_rgba(245,158,11,0.15)]">
                  <Trophy className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-bold text-white">Key Achievements</h3>
              </div>

              <div className="space-y-3.5">
                {achievements.map((item, i) => (
                  <div key={i} className="flex items-start gap-3 p-3.5 rounded-xl bg-[#12192B]/80 border border-white/[0.06]">
                    <span className="text-xl">{item.icon}</span>
                    <span className="text-xs sm:text-sm text-zinc-200 leading-relaxed font-medium">
                      {item.text}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </TiltCard>

          <TiltCard maxTilt={4} scale={1.01}>
            <div className="bg-[#0C111E]/70 border border-white/[0.08] rounded-2xl p-7 h-full space-y-6 shadow-xl backdrop-blur-md">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 shadow-[0_0_15px_rgba(16,185,129,0.15)]">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-bold text-white">Academic History</h3>
              </div>

              <div className="space-y-3.5">
                {education.map((item, i) => (
                  <div key={i} className="p-4 rounded-xl bg-[#12192B]/80 border border-white/[0.06] space-y-1.5">
                    <span className="text-sm font-bold text-white block">{item.degree}</span>
                    <span className="text-xs text-emerald-400 font-semibold block">{item.institution}</span>
                    <div className="flex items-center justify-between text-xs text-zinc-400 font-mono pt-1">
                      <span>{item.period}</span>
                      <span className="px-2.5 py-0.5 rounded-full bg-[#0C111E] text-zinc-300 border border-white/[0.08]">{item.grade}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </TiltCard>
        </div>
      </div>
    </section>
  );
}

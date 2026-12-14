import { motion } from 'framer-motion';
import { Code2, Database, Cloud, ShieldCheck } from 'lucide-react';
import TiltCard from '../TiltCard';

const pillars = [
  {
    icon: Code2,
    title: 'Multi-Role Mobile & Web Apps',
    desc: 'Building connected React Native (Expo) mobile applications and React.js administrative dashboards sharing clean business contracts.',
    color: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
  },
  {
    icon: Database,
    title: 'Backend & Hybrid Data Systems',
    desc: 'Designing Node.js / Express REST APIs, Socket.IO real-time layers, MongoDB replica sets, PostgreSQL ledger workflows, and Redis caching.',
    color: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20',
  },
  {
    icon: ShieldCheck,
    title: 'Security & Concurrency Controls',
    desc: 'Implementing JWT authentication, granular RBAC, OTP rate limiting and replay protection, atomic locks, and transactional outbox patterns.',
    color: 'text-amber-400 bg-amber-500/10 border-amber-500/20',
  },
  {
    icon: Cloud,
    title: 'Cloud Staging & Release Pipelines',
    desc: 'Containerizing multi-instance services with Docker & Compose on AWS EC2, deploying on Render, and preparing Android/iOS store releases.',
    color: 'text-indigo-400 bg-indigo-500/10 border-indigo-500/20',
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="py-16 px-6 sm:px-12 lg:px-20 bg-transparent relative z-10 scroll-mt-20">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 space-y-5"
          >
            <div>
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-emerald-400 block mb-2">
                About Me
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                Engineering Complete Software Ecosystems
              </h2>
            </div>

            <p className="text-zinc-300 text-sm sm:text-base leading-relaxed">
              I&apos;m a <strong className="text-white">Full Stack Software Developer</strong> holding a Master of Computer Applications (MCA) from Chandigarh University, focused on building practical, multi-role business applications rather than isolated UI screens.
            </p>
            <p className="text-zinc-400 text-sm leading-relaxed">
              Through my work at <strong className="text-zinc-200">VIZ Digital</strong> and flagship systems like <strong className="text-emerald-400">S-Farmart</strong> and <strong className="text-cyan-400">ADPAYON</strong>, I&apos;ve contributed across the full lifecycle—mobile app engineering, backend APIs, concurrency and OTP security, hybrid MongoDB/PostgreSQL/Redis data layers, Dockerized AWS EC2 and Render staging, automated validation, and Android/iOS release preparation.
            </p>
          </motion.div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {pillars.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: idx * 0.06 }}
                >
                  <TiltCard maxTilt={5} scale={1.02} className="h-full">
                    <div className="h-full bg-[#0C111E]/70 border border-white/[0.08] hover:border-emerald-500/40 rounded-2xl p-6 space-y-3 transition-colors backdrop-blur-md">
                      <div className={`inline-flex p-2.5 rounded-xl border ${item.color}`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <h3 className="text-base font-bold text-white">{item.title}</h3>
                      <p className="text-xs text-zinc-400 leading-relaxed">{item.desc}</p>
                    </div>
                  </TiltCard>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

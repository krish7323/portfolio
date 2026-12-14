import { motion } from 'framer-motion';
import { Building2, Calendar, MapPin, CheckCircle2 } from 'lucide-react';
import TiltCard from '../TiltCard';

const experiences = [
  {
    id: 1,
    company: 'VIZ Digital',
    role: 'Web Developer',
    period: 'March 2026 – Present',
    location: 'Zirakpur, Punjab, India',
    summary:
      'End-to-end software development across cross-platform React Native mobile applications, React.js web panels, Node.js REST APIs, database architecture, application security, automated testing, cloud staging infrastructure, and mobile release pipelines.',
    bullets: [
      'Deliver end-to-end web and cross-platform mobile applications using React Native, Expo, React.js, Node.js, Express.js, and MongoDB',
      'Design, build, and integrate modular REST APIs and real-time Socket.IO workflows supporting multi-role Customer, Partner, Rider, and Administrative ecosystems',
      'Implement core business workflows including product catalogues, store inventory management, order fulfilment, referral systems, and Razorpay payment verification',
      'Engineer application security and concurrency controls including JWT authentication, Role-Based Access Control (RBAC), OTP verification, rate limiting, and atomic database operations',
      'Configure cloud staging infrastructure and database architecture across AWS EC2, Docker, Docker Compose, Render, MongoDB, PostgreSQL, and Redis',
      'Debug cross-platform runtime, Metro/Hermes, and backend issues while executing automated test suites and managing Android/iOS release preparation (EAS, Google Play Console, App Store Connect)',
      'Collaborate through Git/GitHub code workflows and AI-assisted software engineering practices to accelerate implementation and code auditing',
    ],
    tags: [
      'React Native',
      'Expo',
      'React.js',
      'TypeScript',
      'Node.js',
      'Express.js',
      'MongoDB',
      'PostgreSQL',
      'Redis',
      'Docker',
      'AWS EC2',
      'Render',
      'RBAC & JWT',
      'EAS Release',
    ],
  },
];

export default function ExperienceSection() {
  return (
    <section id="experience" className="py-20 px-6 sm:px-12 lg:px-20 bg-transparent relative z-10 scroll-mt-20">
      <div className="max-w-7xl mx-auto space-y-12">
        <div>
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-emerald-400 block mb-2">
            Career Timeline &amp; Impact
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Work Experience
          </h2>
          <p className="text-zinc-400 text-sm mt-1">
            Verified professional experience and documented engineering responsibilities.
          </p>
        </div>

        <div className="space-y-8">
          {experiences.map((exp) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <TiltCard maxTilt={5} scale={1.01}>
                <div className="bg-[#0C111E]/70 border border-white/[0.08] hover:border-emerald-500/40 rounded-2xl p-7 sm:p-9 transition-colors shadow-2xl space-y-6 backdrop-blur-md">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/[0.08] pb-6">
                    <div>
                      <div className="flex items-center gap-3">
                        <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/25 shadow-[0_0_15px_rgba(16,185,129,0.2)]">
                          <Building2 className="w-6 h-6" />
                        </div>
                        <h3 className="text-2xl font-bold text-white">{exp.company}</h3>
                      </div>
                      <span className="text-sm font-semibold text-emerald-400 block mt-1.5">
                        {exp.role}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-zinc-300">
                      <span className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#12192B]/80 border border-white/[0.08]">
                        <Calendar className="w-3.5 h-3.5 text-emerald-400" />
                        {exp.period}
                      </span>
                      <span className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#12192B]/80 border border-white/[0.08]">
                        <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  <p className="text-sm text-zinc-200 leading-relaxed font-medium">
                    {exp.summary}
                  </p>

                  <div className="space-y-2.5">
                    {exp.bullets.map((b, i) => (
                      <div key={i} className="flex items-start gap-3 text-xs sm:text-sm text-zinc-300">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                        <span className="leading-relaxed">{b}</span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-2 flex flex-wrap gap-2">
                    {exp.tags.map((tag, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 rounded-lg bg-[#12192B]/80 text-zinc-200 text-xs font-mono border border-white/[0.08] hover:border-emerald-500/40 hover:text-emerald-300 transition-colors"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

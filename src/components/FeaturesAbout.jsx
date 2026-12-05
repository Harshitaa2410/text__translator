import { Zap, Volume2, Star, ShieldCheck, Globe2, Layers } from 'lucide-react';
import { motion } from 'framer-motion';

const FEATURES = [
  {
    icon: Zap,
    title: 'Instant RapidAPI Engine',
    description:
      'Real-time neural machine translation powered by RapidAPI with clean error handling and zero fake data.',
    gradient: 'from-cyan-500 to-blue-500',
  },
  {
    icon: Volume2,
    title: 'Native Text-to-Speech',
    description:
      'Listen to accurate pronunciation in your selected target language using browser speech synthesis.',
    gradient: 'from-purple-500 to-fuchsia-500',
  },
  {
    icon: Star,
    title: 'Favourite Languages & History',
    description:
      'Pin your most-used languages for one-click switching and revisit your last 5 translations anytime.',
    gradient: 'from-amber-400 to-pink-500',
  },
  {
    icon: Layers,
    title: '3D Glassmorphism UI',
    description:
      'Depth-rich animated gradients, floating 3D spheres, and interactive card tilt for a futuristic experience.',
    gradient: 'from-indigo-500 to-cyan-400',
  },
];

export default function FeaturesAbout({ isDark }) {
  return (
    <>
      {/* Features Section */}
      <section id="features" className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="mb-10 text-center">
          <h2
            className={`font-display text-2xl font-bold sm:text-3xl ${
              isDark ? 'text-white' : 'text-slate-900'
            }`}
          >
            Powerful Features Built for{' '}
            <span className="bg-gradient-to-r from-cyan-400 to-fuchsia-400 bg-clip-text text-transparent">
              Seamless Communication
            </span>
          </h2>
          <p className={`mt-2 text-sm sm:text-base ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            Everything you need for fast, accurate, and interactive translation.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <motion.div
                key={feat.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                whileHover={{ y: -6 }}
                className={`rounded-2xl border p-5 backdrop-blur-xl transition-colors ${
                  isDark
                    ? 'border-white/15 bg-slate-900/45 hover:border-purple-400/40'
                    : 'border-white/80 bg-white/65 hover:border-indigo-300'
                }`}
              >
                <div
                  className={`mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${feat.gradient} text-white shadow-lg`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <h3
                  className={`font-display text-base font-semibold ${
                    isDark ? 'text-white' : 'text-slate-900'
                  }`}
                >
                  {feat.title}
                </h3>
                <p
                  className={`mt-2 text-sm leading-relaxed ${
                    isDark ? 'text-slate-400' : 'text-slate-600'
                  }`}
                >
                  {feat.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className={`rounded-3xl border p-6 backdrop-blur-2xl sm:p-10 ${
            isDark
              ? 'border-white/15 bg-slate-900/45'
              : 'border-white/80 bg-white/65'
          }`}
        >
          <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-3">
            <div className="md:col-span-2">
              <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-indigo-500/15 px-3 py-1 text-xs font-semibold text-indigo-400">
                <Globe2 className="h-3.5 w-3.5" />
                About Lingua3D
              </div>
              <h2
                className={`font-display text-2xl font-bold sm:text-3xl ${
                  isDark ? 'text-white' : 'text-slate-900'
                }`}
              >
                Designed for Speed, Clarity & Global Connection
              </h2>
              <p
                className={`mt-3 text-sm leading-relaxed sm:text-base ${
                  isDark ? 'text-slate-300' : 'text-slate-600'
                }`}
              >
                Lingua3D combines React, Tailwind CSS, Framer Motion, and RapidAPI to deliver a
                responsive, privacy-conscious translator. Your API credentials stay in environment
                variables, your translation history stays in your browser, and every interaction is
                crafted for clarity across desktop, tablet, and mobile.
              </p>
            </div>

            <div
              className={`rounded-2xl border p-5 ${
                isDark
                  ? 'border-white/10 bg-slate-950/50'
                  : 'border-indigo-100 bg-white/80'
              }`}
            >
              <div className="flex items-center gap-2.5 text-sm font-semibold text-emerald-400">
                <ShieldCheck className="h-5 w-5" />
                <span>Secure Architecture</span>
              </div>
              <ul
                className={`mt-3 space-y-2 text-xs leading-relaxed ${
                  isDark ? 'text-slate-400' : 'text-slate-600'
                }`}
              >
                <li>• Environment-based RapidAPI credentials</li>
                <li>• 12+ popular global languages supported</li>
                <li>• One-click copy, TXT export & speech output</li>
                <li>• Dark & Light glassmorphic themes</li>
              </ul>
            </div>
          </div>
        </motion.div>
      </section>
    </>
  );
}

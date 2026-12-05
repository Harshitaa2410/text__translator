import { Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Hero({ isDark }) {
  return (
    <section id="home" className="mx-auto max-w-5xl px-4 pt-12 pb-8 text-center sm:pt-16 sm:pb-10">
      {/* Animated Badge */}
      <motion.div
        initial={{ opacity: 0, y: 16, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="mb-6 inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-semibold tracking-wide uppercase backdrop-blur-md sm:text-sm"
        style={{
          borderColor: isDark ? 'rgba(192, 132, 252, 0.35)' : 'rgba(99, 102, 241, 0.3)',
          background: isDark
            ? 'linear-gradient(90deg, rgba(99,102,241,0.2), rgba(236,72,153,0.18))'
            : 'linear-gradient(90deg, rgba(99,102,241,0.12), rgba(236,72,153,0.12))',
        }}
      >
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-fuchsia-400 opacity-75" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-fuchsia-500" />
        </span>
        <Sparkles className={`h-3.5 w-3.5 ${isDark ? 'text-fuchsia-300' : 'text-indigo-600'}`} />
        <span className={isDark ? 'text-fuchsia-200' : 'text-indigo-800'}>
          Smart Translation Experience
        </span>
      </motion.div>

      {/* Main Heading */}
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className={`font-display text-4xl leading-tight font-extrabold tracking-tight sm:text-5xl lg:text-6xl ${
          isDark ? 'text-white' : 'text-slate-900'
        }`}
      >
        Break Language Barriers.{' '}
        <span className="bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
          Connect with the World.
        </span>
      </motion.h1>

      {/* Subtitle */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className={`mx-auto mt-5 max-w-2xl text-base leading-relaxed sm:text-lg ${
          isDark ? 'text-slate-300' : 'text-slate-600'
        }`}
      >
        Translate your words instantly into the language you love.
      </motion.p>
    </section>
  );
}

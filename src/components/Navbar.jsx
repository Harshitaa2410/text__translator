import { Globe, Moon, Sun, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Navbar({ isDark, onToggleTheme }) {
  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'Features', href: '#features' },
    { label: 'About', href: '#about' },
  ];

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="sticky top-0 z-40 px-4 pt-4 sm:px-6 lg:px-8"
    >
      <nav
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-2xl border px-4 py-3 backdrop-blur-xl transition-colors duration-300 sm:px-6 ${
          isDark
            ? 'border-white/15 bg-slate-900/45 text-white shadow-[0_8px_32px_rgba(0,0,0,0.35)]'
            : 'border-white/70 bg-white/60 text-slate-900 shadow-[0_8px_32px_rgba(99,102,241,0.12)]'
        }`}
      >
        {/* Logo */}
        <a href="#home" className="group flex items-center gap-3">
          <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 text-white shadow-lg shadow-purple-500/30 transition-transform duration-300 group-hover:scale-105 group-hover:rotate-6">
            <Globe className="h-5 w-5" />
            <Sparkles className="absolute -top-1 -right-1 h-3.5 w-3.5 text-cyan-200" />
          </div>
          <div className="flex flex-col">
            <span className="font-display text-lg font-bold tracking-tight">
              Lingua<span className="bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">3D</span>
            </span>
          </div>
        </a>

        {/* Navigation Links */}
        <div className="hidden items-center gap-1 sm:flex">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className={`rounded-xl px-4 py-2 text-sm font-medium transition-all duration-200 ${
                isDark
                  ? 'text-slate-300 hover:bg-white/10 hover:text-white'
                  : 'text-slate-600 hover:bg-indigo-500/10 hover:text-indigo-700'
              }`}
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Theme Toggle */}
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 sm:hidden">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className={`rounded-lg px-2 py-1 text-xs font-medium ${
                  isDark ? 'text-slate-300 hover:text-white' : 'text-slate-600 hover:text-indigo-700'
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            title={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            className={`relative flex h-10 w-10 items-center justify-center rounded-xl border transition-all duration-300 hover:scale-105 active:scale-95 ${
              isDark
                ? 'border-white/15 bg-white/10 text-amber-300 hover:bg-white/20'
                : 'border-indigo-200 bg-white/80 text-indigo-600 hover:bg-indigo-50'
            }`}
          >
            {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </button>
        </div>
      </nav>
    </motion.header>
  );
}

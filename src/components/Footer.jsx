import { Globe } from 'lucide-react';

export default function Footer({ isDark }) {
  return (
    <footer className="mx-auto max-w-6xl px-4 pb-8 sm:px-6 lg:px-8">
      <div
        className={`flex flex-col items-center justify-between gap-4 rounded-2xl border px-6 py-5 backdrop-blur-xl sm:flex-row ${
          isDark
            ? 'border-white/15 bg-slate-900/45 text-slate-300'
            : 'border-white/80 bg-white/60 text-slate-600'
        }`}
      >
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-fuchsia-500 text-white">
            <Globe className="h-4 w-4" />
          </div>
          <span className={`font-display text-sm font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
            Lingua3D
          </span>
          <span className="text-xs opacity-75">• AI-Powered Text Translator</span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2 text-xs">
          {['React', 'Tailwind CSS', 'Framer Motion', 'RapidAPI'].map((tech) => (
            <span
              key={tech}
              className={`rounded-full border px-2.5 py-0.5 font-medium ${
                isDark
                  ? 'border-white/10 bg-white/5 text-slate-300'
                  : 'border-indigo-200 bg-white/80 text-indigo-700'
              }`}
            >
              {tech}
            </span>
          ))}
        </div>

        <p className="text-xs opacity-75">
          © {new Date().getFullYear()} Lingua3D. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

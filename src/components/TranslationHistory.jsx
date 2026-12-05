import { Clock, Copy, RotateCcw, Trash2, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { getLanguageByCode } from '../constants/languages';

export default function TranslationHistory({
  history,
  isDark,
  onRestore,
  onClearHistory,
  showToast,
}) {
  const handleCopyItem = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      showToast('History translation copied!', 'success');
    } catch {
      showToast('Failed to copy text.', 'error');
    }
  };

  return (
    <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 lg:px-8">
      <div
        className={`rounded-3xl border p-6 backdrop-blur-2xl ${
          isDark
            ? 'border-white/15 bg-slate-900/40 shadow-[0_16px_50px_rgba(0,0,0,0.4)]'
            : 'border-white/80 bg-white/60 shadow-[0_16px_50px_rgba(79,70,229,0.12)]'
        }`}
      >
        <div className="mb-5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500/30 to-purple-500/30 text-purple-300">
              <Clock className="h-4 w-4" />
            </div>
            <div>
              <h3 className={`font-display text-lg font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                Recent Translation History
              </h3>
              <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                Your last 5 translations are saved locally
              </p>
            </div>
          </div>

          {history.length > 0 && (
            <button
              type="button"
              onClick={onClearHistory}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-medium transition-colors ${
                isDark
                  ? 'border-white/15 bg-white/5 text-slate-300 hover:bg-rose-500/20 hover:text-rose-200'
                  : 'border-slate-200 bg-white/80 text-slate-600 hover:bg-rose-50 hover:text-rose-600'
              }`}
            >
              <Trash2 className="h-3.5 w-3.5" />
              Clear History
            </button>
          )}
        </div>

        {history.length === 0 ? (
          <div
            className={`rounded-2xl border border-dashed py-10 text-center text-sm ${
              isDark
                ? 'border-white/15 text-slate-400'
                : 'border-indigo-200 text-slate-500'
            }`}
          >
            No translations yet. Translate something above and it will appear here!
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence>
              {history.map((item) => {
                const src = getLanguageByCode(item.sourceLang);
                const tgt = getLanguageByCode(item.targetLang);

                return (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className={`group flex flex-col justify-between rounded-2xl border p-4 transition-all duration-200 hover:-translate-y-0.5 ${
                      isDark
                        ? 'border-white/10 bg-slate-950/45 hover:border-purple-400/40'
                        : 'border-indigo-100 bg-white/80 hover:border-indigo-300'
                    }`}
                  >
                    <div>
                      <div className="mb-2.5 flex items-center justify-between text-xs">
                        <span
                          className={`inline-flex items-center gap-1.5 font-semibold ${
                            isDark ? 'text-cyan-300' : 'text-indigo-600'
                          }`}
                        >
                          <span>{src.flag}</span>
                          <span>{src.name}</span>
                          <ArrowRight className="h-3 w-3 opacity-70" />
                          <span>{tgt.flag}</span>
                          <span>{tgt.name}</span>
                        </span>
                        <span className={isDark ? 'text-slate-500' : 'text-slate-400'}>
                          {item.timestamp}
                        </span>
                      </div>

                      <p
                        className={`line-clamp-2 text-xs leading-relaxed ${
                          isDark ? 'text-slate-400' : 'text-slate-500'
                        }`}
                      >
                        {item.sourceText}
                      </p>
                      <p
                        dir={item.targetLang === 'ar' ? 'rtl' : 'ltr'}
                        className={`mt-1.5 line-clamp-2 text-sm font-medium leading-relaxed ${
                          isDark ? 'text-white' : 'text-slate-800'
                        }`}
                      >
                        {item.translatedText}
                      </p>
                    </div>

                    <div
                      className={`mt-3 flex items-center justify-end gap-2 border-t pt-2.5 ${
                        isDark ? 'border-white/10' : 'border-slate-200/70'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => onRestore(item)}
                        className={`inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium transition-colors ${
                          isDark
                            ? 'text-slate-300 hover:bg-white/10 hover:text-white'
                            : 'text-slate-600 hover:bg-indigo-50 hover:text-indigo-700'
                        }`}
                      >
                        <RotateCcw className="h-3 w-3" />
                        Restore
                      </button>
                      <button
                        type="button"
                        onClick={() => handleCopyItem(item.translatedText)}
                        className={`inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium transition-colors ${
                          isDark
                            ? 'text-slate-300 hover:bg-white/10 hover:text-white'
                            : 'text-slate-600 hover:bg-indigo-50 hover:text-indigo-700'
                        }`}
                      >
                        <Copy className="h-3 w-3" />
                        Copy
                      </button>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        )}
      </div>
    </section>
  );
}

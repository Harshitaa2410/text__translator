import { useState, useRef, useEffect } from 'react';
import { ChevronDown, Star, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { LANGUAGES } from '../constants/languages';

export default function LanguageSelector({
  selectedCode,
  onSelect,
  favourites = [],
  onToggleFavourite,
  excludeCode = null,
  isDark,
  label,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  const selectedLang = LANGUAGES.find((l) => l.code === selectedCode) || LANGUAGES[0];
  const availableLanguages = LANGUAGES.filter((l) => l.code !== excludeCode);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Sort favourites first while preserving original order
  const sortedLanguages = [...availableLanguages].sort((a, b) => {
    const aFav = favourites.includes(a.code) ? 0 : 1;
    const bFav = favourites.includes(b.code) ? 0 : 1;
    return aFav - bFav;
  });

  return (
    <div ref={dropdownRef} className="relative">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-label={label || 'Select language'}
        className={`flex w-full items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-sm font-medium transition-all duration-200 ${
          isDark
            ? 'border-white/15 bg-white/10 text-white hover:border-purple-400/50 hover:bg-white/15'
            : 'border-indigo-200/80 bg-white/80 text-slate-800 hover:border-indigo-400 hover:bg-white'
        }`}
      >
        <span className="flex items-center gap-2.5 truncate">
          <span className="text-lg leading-none">{selectedLang.flag}</span>
          <span className="truncate font-semibold">{selectedLang.name}</span>
          <span className={`hidden text-xs sm:inline ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
            ({selectedLang.nativeName})
          </span>
        </span>
        <ChevronDown
          className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.97 }}
            transition={{ duration: 0.16 }}
            role="listbox"
            className={`absolute right-0 left-0 z-50 mt-2 max-h-64 overflow-y-auto rounded-2xl border p-1.5 backdrop-blur-2xl ${
              isDark
                ? 'border-white/15 bg-slate-900/95 text-white shadow-[0_20px_50px_rgba(0,0,0,0.6)]'
                : 'border-indigo-100 bg-white/95 text-slate-800 shadow-[0_20px_50px_rgba(79,70,229,0.18)]'
            }`}
          >
            {sortedLanguages.map((lang) => {
              const isSelected = lang.code === selectedCode;
              const isFav = favourites.includes(lang.code);

              return (
                <div
                  key={lang.code}
                  className={`flex items-center justify-between rounded-xl px-2.5 py-2 transition-colors ${
                    isSelected
                      ? isDark
                        ? 'bg-gradient-to-r from-indigo-500/30 to-purple-500/30 text-white'
                        : 'bg-indigo-50 text-indigo-700'
                      : isDark
                        ? 'hover:bg-white/10'
                        : 'hover:bg-slate-100'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => {
                      onSelect(lang.code);
                      setIsOpen(false);
                    }}
                    className="flex flex-1 items-center gap-2.5 text-left text-sm"
                  >
                    <span className="text-base leading-none">{lang.flag}</span>
                    <span className="font-medium">{lang.name}</span>
                    <span className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                      {lang.nativeName}
                    </span>
                  </button>

                  <div className="flex items-center gap-1.5">
                    {isSelected && <Check className="h-4 w-4 text-cyan-400" />}
                    {onToggleFavourite && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onToggleFavourite(lang.code);
                        }}
                        title={isFav ? 'Remove from favourites' : 'Add to favourites'}
                        aria-label={isFav ? `Unstar ${lang.name}` : `Star ${lang.name}`}
                        className={`rounded-lg p-1 transition-colors ${
                          isFav
                            ? 'text-amber-400 hover:bg-amber-400/15'
                            : isDark
                              ? 'text-slate-500 hover:bg-white/10 hover:text-amber-300'
                              : 'text-slate-400 hover:bg-slate-200 hover:text-amber-500'
                        }`}
                      >
                        <Star className={`h-3.5 w-3.5 ${isFav ? 'fill-amber-400' : ''}`} />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

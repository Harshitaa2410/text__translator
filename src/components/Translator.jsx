import { useState, useRef } from 'react';
import {
  ArrowLeftRight,
  Copy,
  Download,
  Loader2,
  Sparkles,
  Star,
  Trash2,
  Volume2,
  VolumeX,
  AlertCircle,
  Eraser,
} from 'lucide-react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import LanguageSelector from './LanguageSelector';
import { LANGUAGES, getLanguageByCode } from '../constants/languages';
import { translateText, isApiKeyConfigured } from '../services/translationService';

const MAX_CHARS = 5000;

export default function Translator({
  isDark,
  sourceLang,
  setSourceLang,
  targetLang,
  setTargetLang,
  sourceText,
  setSourceText,
  translatedText,
  setTranslatedText,
  favourites,
  onToggleFavourite,
  onAddHistory,
  showToast,
}) {
  const [isLoading, setIsLoading] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [swapRotation, setSwapRotation] = useState(0);
  const [errorMsg, setErrorMsg] = useState('');

  const cardRef = useRef(null);
  const apiKeyReady = isApiKeyConfigured();

  // Subtle 3D tilt on mouse movement
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 140, damping: 22 });
  const springY = useSpring(mouseY, { stiffness: 140, damping: 22 });
  const rotateX = useTransform(springY, [-0.5, 0.5], [2.2, -2.2]);
  const rotateY = useTransform(springX, [-0.5, 0.5], [-2.2, 2.2]);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const handleSwapLanguages = () => {
    setSwapRotation((prev) => prev + 180);
    const prevSource = sourceLang;
    const prevTarget = targetLang;
    setSourceLang(prevTarget);
    setTargetLang(prevSource);

    if (translatedText.trim()) {
      setSourceText(translatedText);
      setTranslatedText(sourceText);
    }
    setErrorMsg('');
  };

  const handleTranslate = async () => {
    setErrorMsg('');

    if (!sourceText.trim()) {
      const msg = 'Please enter some text to translate.';
      setErrorMsg(msg);
      showToast(msg, 'error');
      return;
    }

    if (sourceLang === targetLang) {
      const msg = 'Source and target languages cannot be the same.';
      setErrorMsg(msg);
      showToast(msg, 'error');
      return;
    }

    setIsLoading(true);
    try {
      const result = await translateText({
        text: sourceText,
        sourceLang,
        targetLang,
      });

      setTranslatedText(result);
      onAddHistory({
        id: Date.now().toString(),
        sourceLang,
        targetLang,
        sourceText: sourceText.trim(),
        translatedText: result,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      });

      const targetInfo = getLanguageByCode(targetLang);
      showToast(`Translated to ${targetInfo.name} successfully!`, 'success');
    } catch (err) {
      const message = err.message || 'Translation failed. Please try again.';
      setErrorMsg(message);
      showToast(message, 'error');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = async (text, label) => {
    if (!text.trim()) {
      showToast(`Nothing to copy from ${label}.`, 'error');
      return;
    }
    try {
      await navigator.clipboard.writeText(text);
      showToast(`${label} copied to clipboard!`, 'success');
    } catch {
      showToast('Clipboard access denied by browser.', 'error');
    }
  };

  const handleClearInput = () => {
    setSourceText('');
    setErrorMsg('');
    showToast('Input text cleared.', 'info');
  };

  const handleClearAll = () => {
    setSourceText('');
    setTranslatedText('');
    setErrorMsg('');
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
    showToast('Cleared all text fields.', 'info');
  };

  const handleSpeak = () => {
    if (!translatedText.trim()) {
      showToast('Translate some text first to listen.', 'error');
      return;
    }

    if (!('speechSynthesis' in window)) {
      showToast('Text-to-Speech is not supported in your browser.', 'error');
      return;
    }

    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(translatedText);
    const targetInfo = getLanguageByCode(targetLang);
    utterance.lang = targetInfo.speechCode;

    // Pick a matching voice if available
    const voices = window.speechSynthesis.getVoices();
    const matchingVoice = voices.find((v) =>
      v.lang.toLowerCase().startsWith(targetLang.toLowerCase())
    );
    if (matchingVoice) {
      utterance.voice = matchingVoice;
    }

    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => {
      setIsSpeaking(false);
      showToast('Could not play audio for this language.', 'error');
    };

    window.speechSynthesis.speak(utterance);
  };

  const handleDownloadTxt = () => {
    if (!translatedText.trim()) {
      showToast('No translated text available to download.', 'error');
      return;
    }

    const sourceInfo = getLanguageByCode(sourceLang);
    const targetInfo = getLanguageByCode(targetLang);
    const content = [
      'Lingua3D Translation Export',
      `From: ${sourceInfo.name} (${sourceInfo.code})`,
      `To: ${targetInfo.name} (${targetInfo.code})`,
      `Date: ${new Date().toLocaleString()}`,
      '',
      '--- Original Text ---',
      sourceText,
      '',
      '--- Translated Text ---',
      translatedText,
      '',
    ].join('\n');

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `lingua3d-${sourceLang}-to-${targetLang}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showToast('Translation downloaded as TXT file!', 'success');
  };

  const handleKeyDown = (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      handleTranslate();
    }
  };

  const favouriteLanguages = LANGUAGES.filter(
    (l) => favourites.includes(l.code) && l.code !== sourceLang
  );

  return (
    <section className="mx-auto max-w-6xl px-4 pb-12 sm:px-6 lg:px-8">
      {/* Missing API Key Banner */}
      {!apiKeyReady && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className={`mb-6 flex items-start gap-3 rounded-2xl border p-4 backdrop-blur-xl ${
            isDark
              ? 'border-amber-400/30 bg-amber-500/10 text-amber-200'
              : 'border-amber-400/60 bg-amber-50/90 text-amber-900'
          }`}
        >
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
          <div className="text-sm">
            <p className="font-semibold">RapidAPI Key Not Configured</p>
            <p className="mt-0.5 opacity-90">
              Add your RapidAPI key to <code className="rounded bg-black/20 px-1.5 py-0.5 font-mono text-xs">.env</code> as{' '}
              <code className="rounded bg-black/20 px-1.5 py-0.5 font-mono text-xs">VITE_RAPIDAPI_KEY</code> and restart the dev server to enable live translations.
            </p>
          </div>
        </motion.div>
      )}

      {/* Main 3D Glassmorphic Translator Card */}
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.25 }}
        style={{
          perspective: 1200,
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        className={`relative rounded-3xl border p-5 backdrop-blur-2xl transition-colors duration-300 sm:p-8 ${
          isDark
            ? 'border-white/15 bg-slate-900/45 shadow-[0_24px_80px_rgba(0,0,0,0.55),inset_0_1px_1px_rgba(255,255,255,0.12)]'
            : 'border-white/80 bg-white/65 shadow-[0_24px_80px_rgba(79,70,229,0.16),inset_0_1px_1px_rgba(255,255,255,0.9)]'
        }`}
      >
        {/* Top bar: Favourite quick-select pills + Clear All */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`flex items-center gap-1.5 text-xs font-semibold tracking-wider uppercase ${
                isDark ? 'text-slate-400' : 'text-slate-500'
              }`}
            >
              <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
              Favourites:
            </span>
            {favouriteLanguages.length > 0 ? (
              favouriteLanguages.map((lang) => {
                const active = targetLang === lang.code;
                return (
                  <button
                    key={lang.code}
                    type="button"
                    onClick={() => setTargetLang(lang.code)}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition-all duration-200 hover:scale-105 ${
                      active
                        ? 'border-purple-400 bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-md shadow-purple-500/30'
                        : isDark
                          ? 'border-white/15 bg-white/5 text-slate-300 hover:bg-white/15'
                          : 'border-indigo-200 bg-white/80 text-slate-700 hover:bg-indigo-50'
                    }`}
                  >
                    <span>{lang.flag}</span>
                    <span>{lang.name}</span>
                  </button>
                );
              })
            ) : (
              <span className={`text-xs ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
                Star languages in the dropdown to pin them here
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={handleClearAll}
            disabled={!sourceText && !translatedText}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-medium transition-all disabled:cursor-not-allowed disabled:opacity-40 ${
              isDark
                ? 'border-white/15 bg-white/5 text-slate-300 hover:bg-rose-500/20 hover:text-rose-200'
                : 'border-slate-200 bg-white/80 text-slate-600 hover:bg-rose-50 hover:text-rose-600'
            }`}
          >
            <Eraser className="h-3.5 w-3.5" />
            Clear All
          </button>
        </div>

        {/* Two-column Translator Grid with Center Swap Button */}
        <div className="grid grid-cols-1 items-stretch gap-4 lg:grid-cols-[1fr_auto_1fr] lg:gap-5">
          {/* LEFT PANEL: Input */}
          <div
            className={`flex flex-col rounded-2xl border p-4 transition-colors sm:p-5 ${
              isDark
                ? 'border-white/10 bg-slate-950/45'
                : 'border-indigo-100 bg-white/75'
            }`}
          >
            <div className="mb-3 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <h2
                className={`font-display text-sm font-semibold tracking-wide uppercase ${
                  isDark ? 'text-cyan-300' : 'text-indigo-600'
                }`}
              >
                Translate From
              </h2>
              <div className="w-full sm:w-52">
                <LanguageSelector
                  selectedCode={sourceLang}
                  onSelect={(code) => {
                    if (code === targetLang) {
                      setTargetLang(sourceLang);
                    }
                    setSourceLang(code);
                  }}
                  favourites={favourites}
                  onToggleFavourite={onToggleFavourite}
                  isDark={isDark}
                  label="Source language"
                />
              </div>
            </div>

            <textarea
              value={sourceText}
              onChange={(e) => {
                if (e.target.value.length <= MAX_CHARS) {
                  setSourceText(e.target.value);
                  if (errorMsg) setErrorMsg('');
                }
              }}
              onKeyDown={handleKeyDown}
              placeholder="Enter your text here..."
              rows={7}
              aria-label="Text to translate"
              className={`w-full flex-1 resize-none bg-transparent text-base leading-relaxed outline-none placeholder:opacity-60 sm:text-lg ${
                isDark
                  ? 'text-white placeholder:text-slate-400'
                  : 'text-slate-800 placeholder:text-slate-400'
              }`}
            />

            <div
              className={`mt-3 flex flex-wrap items-center justify-between gap-2 border-t pt-3 ${
                isDark ? 'border-white/10' : 'border-slate-200/80'
              }`}
            >
              <span
                className={`text-xs font-medium ${
                  sourceText.length > MAX_CHARS * 0.9
                    ? 'text-amber-400'
                    : isDark
                      ? 'text-slate-400'
                      : 'text-slate-500'
                }`}
              >
                {sourceText.length} / {MAX_CHARS} characters
              </span>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleClearInput}
                  disabled={!sourceText}
                  title="Clear input text"
                  className={`inline-flex items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-xs font-medium transition-all disabled:cursor-not-allowed disabled:opacity-40 ${
                    isDark
                      ? 'bg-white/10 text-slate-300 hover:bg-white/20 hover:text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
                  }`}
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Clear
                </button>
                <button
                  type="button"
                  onClick={() => handleCopy(sourceText, 'Input text')}
                  disabled={!sourceText}
                  title="Copy input text"
                  className={`inline-flex items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-xs font-medium transition-all disabled:cursor-not-allowed disabled:opacity-40 ${
                    isDark
                      ? 'bg-white/10 text-slate-300 hover:bg-white/20 hover:text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
                  }`}
                >
                  <Copy className="h-3.5 w-3.5" />
                  Copy
                </button>
              </div>
            </div>
          </div>

          {/* CENTER: Swap Button */}
          <div className="flex items-center justify-center">
            <motion.button
              type="button"
              onClick={handleSwapLanguages}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.92 }}
              title="Swap languages"
              aria-label="Swap source and target languages"
              className={`group flex h-12 w-12 items-center justify-center rounded-2xl border shadow-lg transition-colors ${
                isDark
                  ? 'border-purple-400/35 bg-gradient-to-br from-indigo-500/30 to-fuchsia-500/30 text-white shadow-purple-500/20 hover:border-purple-300/60'
                  : 'border-indigo-200 bg-white text-indigo-600 shadow-indigo-500/15 hover:bg-indigo-50'
              }`}
            >
              <motion.div
                animate={{ rotate: swapRotation }}
                transition={{ type: 'spring', stiffness: 260, damping: 20 }}
              >
                <ArrowLeftRight className="h-5 w-5" />
              </motion.div>
            </motion.button>
          </div>

          {/* RIGHT PANEL: Output */}
          <div
            className={`flex flex-col rounded-2xl border p-4 transition-colors sm:p-5 ${
              isDark
                ? 'border-white/10 bg-slate-950/45'
                : 'border-indigo-100 bg-white/75'
            }`}
          >
            <div className="mb-3 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <h2
                className={`font-display text-sm font-semibold tracking-wide uppercase ${
                  isDark ? 'text-fuchsia-300' : 'text-purple-600'
                }`}
              >
                Translate To
              </h2>
              <div className="w-full sm:w-52">
                <LanguageSelector
                  selectedCode={targetLang}
                  onSelect={(code) => setTargetLang(code)}
                  favourites={favourites}
                  onToggleFavourite={onToggleFavourite}
                  excludeCode={sourceLang}
                  isDark={isDark}
                  label="Target language"
                />
              </div>
            </div>

            <div
              dir={targetLang === 'ar' ? 'rtl' : 'ltr'}
              className={`min-h-[176px] flex-1 overflow-y-auto whitespace-pre-wrap text-base leading-relaxed sm:text-lg ${
                isDark ? 'text-white' : 'text-slate-800'
              }`}
            >
              {isLoading ? (
                <div className="flex h-full min-h-[160px] flex-col items-center justify-center gap-3">
                  <Loader2 className="h-7 w-7 animate-spin text-purple-400" />
                  <span className={`text-sm ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                    Translating your text...
                  </span>
                </div>
              ) : translatedText ? (
                translatedText
              ) : (
                <span className={isDark ? 'text-slate-500' : 'text-slate-400'}>
                  Your translation will appear here...
                </span>
              )}
            </div>

            <div
              className={`mt-3 flex flex-wrap items-center justify-between gap-2 border-t pt-3 ${
                isDark ? 'border-white/10' : 'border-slate-200/80'
              }`}
            >
              <span className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                {translatedText ? `${translatedText.length} characters` : 'Ready'}
              </span>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleSpeak}
                  disabled={!translatedText}
                  title={isSpeaking ? 'Stop speaking' : 'Listen to translation'}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-xs font-medium transition-all disabled:cursor-not-allowed disabled:opacity-40 ${
                    isSpeaking
                      ? 'bg-fuchsia-500/25 text-fuchsia-300 ring-1 ring-fuchsia-400/50'
                      : isDark
                        ? 'bg-white/10 text-slate-300 hover:bg-white/20 hover:text-white'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
                  }`}
                >
                  {isSpeaking ? (
                    <VolumeX className="h-3.5 w-3.5" />
                  ) : (
                    <Volume2 className="h-3.5 w-3.5" />
                  )}
                  {isSpeaking ? 'Stop' : 'Listen'}
                </button>

                <button
                  type="button"
                  onClick={() => handleCopy(translatedText, 'Translated text')}
                  disabled={!translatedText}
                  title="Copy translated text"
                  className={`inline-flex items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-xs font-medium transition-all disabled:cursor-not-allowed disabled:opacity-40 ${
                    isDark
                      ? 'bg-white/10 text-slate-300 hover:bg-white/20 hover:text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
                  }`}
                >
                  <Copy className="h-3.5 w-3.5" />
                  Copy
                </button>

                <button
                  type="button"
                  onClick={handleDownloadTxt}
                  disabled={!translatedText}
                  title="Download translation as TXT"
                  className={`inline-flex items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-xs font-medium transition-all disabled:cursor-not-allowed disabled:opacity-40 ${
                    isDark
                      ? 'bg-white/10 text-slate-300 hover:bg-white/20 hover:text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
                  }`}
                >
                  <Download className="h-3.5 w-3.5" />
                  TXT
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Inline Error Message */}
        {errorMsg && (
          <div
            role="alert"
            className={`mt-4 flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm ${
              isDark
                ? 'border-rose-400/30 bg-rose-500/15 text-rose-200'
                : 'border-rose-300 bg-rose-50 text-rose-700'
            }`}
          >
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Translate Now Button */}
        <div className="mt-6 flex flex-col items-center justify-center gap-2">
          <motion.button
            type="button"
            onClick={handleTranslate}
            disabled={isLoading}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="group relative inline-flex w-full items-center justify-center gap-2.5 overflow-hidden rounded-2xl bg-gradient-to-r from-cyan-500 via-indigo-500 to-fuchsia-500 px-8 py-4 font-display text-base font-semibold text-white shadow-[0_12px_35px_rgba(139,92,246,0.45)] transition-all duration-300 hover:shadow-[0_16px_45px_rgba(236,72,153,0.55)] disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto sm:min-w-[260px]"
          >
            <span className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            {isLoading ? (
              <>
                <Loader2 className="h-5 w-5 animate-spin" />
                <span>Translating...</span>
              </>
            ) : (
              <>
                <Sparkles className="h-5 w-5" />
                <span>Translate Now</span>
              </>
            )}
          </motion.button>
          <span className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
            Tip: Press Ctrl + Enter to translate quickly
          </span>
        </div>
      </motion.div>
    </section>
  );
}

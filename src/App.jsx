import { useState, useEffect, useCallback, useRef } from 'react';
import Background3D from './components/Background3D';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Translator from './components/Translator';
import TranslationHistory from './components/TranslationHistory';
import FeaturesAbout from './components/FeaturesAbout';
import Footer from './components/Footer';
import Toast from './components/Toast';

const HISTORY_STORAGE_KEY = 'lingua3d_history';
const FAVOURITES_STORAGE_KEY = 'lingua3d_favourites';
const THEME_STORAGE_KEY = 'lingua3d_theme';

export default function App() {
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    return saved ? saved === 'dark' : true;
  });

  const [sourceLang, setSourceLang] = useState('en');
  const [targetLang, setTargetLang] = useState('es');
  const [sourceText, setSourceText] = useState('');
  const [translatedText, setTranslatedText] = useState('');

  const [favourites, setFavourites] = useState(() => {
    try {
      const saved = localStorage.getItem(FAVOURITES_STORAGE_KEY);
      return saved ? JSON.parse(saved) : ['hi', 'es', 'fr', 'ja'];
    } catch {
      return ['hi', 'es', 'fr', 'ja'];
    }
  });

  const [history, setHistory] = useState(() => {
    try {
      const saved = localStorage.getItem(HISTORY_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [toast, setToast] = useState(null);
  const toastTimerRef = useRef(null);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem(THEME_STORAGE_KEY, isDark ? 'dark' : 'light');
  }, [isDark]);

  useEffect(() => {
    localStorage.setItem(FAVOURITES_STORAGE_KEY, JSON.stringify(favourites));
  }, [favourites]);

  useEffect(() => {
    localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(history));
  }, [history]);

  const showToast = useCallback((message, type = 'info') => {
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }
    setToast({ id: Date.now(), message, type });
    toastTimerRef.current = setTimeout(() => {
      setToast(null);
    }, 3500);
  }, []);

  const handleToggleFavourite = (langCode) => {
    setFavourites((prev) => {
      const exists = prev.includes(langCode);
      const updated = exists ? prev.filter((c) => c !== langCode) : [...prev, langCode];
      showToast(
        exists ? 'Removed language from favourites.' : 'Added language to favourites!',
        'info'
      );
      return updated;
    });
  };

  const handleAddHistory = (entry) => {
    setHistory((prev) => [entry, ...prev].slice(0, 5));
  };

  const handleRestoreHistory = (item) => {
    setSourceLang(item.sourceLang);
    setTargetLang(item.targetLang);
    setSourceText(item.sourceText);
    setTranslatedText(item.translatedText);
    showToast('Restored translation from history.', 'info');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleClearHistory = () => {
    setHistory([]);
    showToast('Translation history cleared.', 'info');
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <Background3D isDark={isDark} />

      <Navbar isDark={isDark} onToggleTheme={() => setIsDark((prev) => !prev)} />

      <main>
        <Hero isDark={isDark} />

        <Translator
          isDark={isDark}
          sourceLang={sourceLang}
          setSourceLang={setSourceLang}
          targetLang={targetLang}
          setTargetLang={setTargetLang}
          sourceText={sourceText}
          setSourceText={setSourceText}
          translatedText={translatedText}
          setTranslatedText={setTranslatedText}
          favourites={favourites}
          onToggleFavourite={handleToggleFavourite}
          onAddHistory={handleAddHistory}
          showToast={showToast}
        />

        <TranslationHistory
          history={history}
          isDark={isDark}
          onRestore={handleRestoreHistory}
          onClearHistory={handleClearHistory}
          showToast={showToast}
        />

        <FeaturesAbout isDark={isDark} />
      </main>

      <Footer isDark={isDark} />

      <Toast toast={toast} onClose={() => setToast(null)} />
    </div>
  );
}

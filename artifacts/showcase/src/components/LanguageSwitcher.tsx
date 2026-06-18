import { useLanguage, Lang } from "@/lib/i18n";

interface LanguageSwitcherProps {
  variant?: 'light' | 'dark';
}

export function LanguageSwitcher({ variant = 'light' }: LanguageSwitcherProps) {
  const { lang, setLang } = useLanguage();

  const handleLangChange = (l: Lang) => {
    setLang(l);
  };

  const isDark = variant === 'dark';

  return (
    <div data-testid="lang-switcher" className={`flex border rounded text-xs font-bold uppercase ${isDark ? 'border-white/30 text-white/50' : 'border-black/30 text-black/50'} z-50 pointer-events-auto`}>
      <button 
        onClick={() => handleLangChange("ar")} 
        className={`px-2 py-1 ${lang === "ar" ? (isDark ? 'bg-white text-black' : 'bg-black text-white') : `hover:${isDark ? 'text-white' : 'text-black'} transition-colors`}`}
      >
        ع
      </button>
      <button 
        onClick={() => handleLangChange("fr")} 
        className={`px-2 py-1 ${lang === "fr" ? (isDark ? 'bg-white text-black' : 'bg-black text-white') : `hover:${isDark ? 'text-white' : 'text-black'} transition-colors`} border-x ${isDark ? 'border-white/30' : 'border-black/30'}`}
      >
        FR
      </button>
      <button 
        onClick={() => handleLangChange("en")} 
        className={`px-2 py-1 ${lang === "en" ? (isDark ? 'bg-white text-black' : 'bg-black text-white') : `hover:${isDark ? 'text-white' : 'text-black'} transition-colors`}`}
      >
        EN
      </button>
    </div>
  );
}

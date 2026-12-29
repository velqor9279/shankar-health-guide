import { Translation } from '@/lib/translations';

export default function Navbar({ lang, toggleLang, t }: { lang: 'hi' | 'en', toggleLang: () => void, t: Translation }) {
  const waUrl = `https://wa.me/919430027047?text=${encodeURIComponent(t.waGreeting)}`;
  
  return (
    <nav className="sticky top-0 bg-surface/90 backdrop-blur-sm border-b border-surfaceBorder p-4 flex justify-between items-center z-50">
      <div className="font-bold text-xl text-primary">{t.nav.name}</div>
      <div className="flex gap-2">
        <button onClick={toggleLang} className="px-3 py-1 bg-surface border border-surfaceBorder rounded-full text-sm font-medium hover:bg-bg">
          {t.nav.toggle}
        </button>
        <a href={waUrl} target="_blank" className="px-3 py-1 bg-waGreen text-white rounded-full text-sm font-medium hover:bg-waGreenHover">
          {t.nav.cta}
        </a>
      </div>
    </nav>
  );
}

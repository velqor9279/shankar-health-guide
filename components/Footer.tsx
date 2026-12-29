import { siteConfig } from '@/lib/siteConfig';
import { Language, translations } from '@/lib/translations';

export default function Footer({ lang = 'hi' }: { lang?: Language }) {
  const t = translations[lang].footer;
  return (
    <footer className="bg-deep text-white pt-16 pb-24 sm:pb-16">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div className="md:col-span-2">
            <h3 className="font-bold text-2xl mb-4">{siteConfig.name}</h3>
            <p className="text-soft opacity-80 max-w-sm leading-relaxed">
               {lang === 'hi' 
                 ? 'पर्सनल डाइट और वेलनेस गाइडेंस के ज़रिए लोगों को एक हेल्दी लाइफ जीने में मदद करना।' 
                 : 'Helping people live healthier lives through personalized nutrition and wellness guidance.'}
            </p>
          </div>
          
          <div>
            <h4 className="font-bold mb-6 text-primary">{lang === 'hi' ? 'खास लिंक' : 'Quick Links'}</h4>
            <div className="space-y-4">
                <a href="/privacy-policy" className="block text-soft hover:text-white transition-colors">{t.privacy}</a>
                <a href="/terms" className="block text-soft hover:text-white transition-colors">{t.terms}</a>
                <a href="/health-disclaimer" className="block text-soft hover:text-white transition-colors">{t.disclaimer}</a>
            </div>
          </div>
          
          <div>
            <h4 className="font-bold mb-6 text-primary">{lang === 'hi' ? 'ज़रूरी लिंक' : 'External Links'}</h4>
            <div className="space-y-4">
                <a href={siteConfig.externalLinks.herbalife} target="_blank" rel="noopener noreferrer" className="block text-soft hover:text-white transition-colors">Herbalife India</a>
                <a href={siteConfig.externalLinks.fssaiGov} target="_blank" rel="noopener noreferrer" className="block text-soft hover:text-white transition-colors">FSSAI India</a>
            </div>
          </div>
        </div>
        
        <div className="pt-12 border-t border-white/10 text-center">
            <p className="text-soft opacity-60 text-sm">&copy; 2026 {siteConfig.name}. {t.copyright}</p>
            <p className="mt-4 text-xs text-soft opacity-40 uppercase tracking-widest font-bold">
               {t.note}
            </p>
        </div>
      </div>
    </footer>
  );
}

import { siteConfig } from '@/lib/siteConfig';
import { translations, Language } from '@/lib/translations';
import { CheckCircle, MessageCircle, ChevronRight } from 'lucide-react';

export default function Hero({ lang = 'hi' }: { lang?: Language }) {
  const t = translations[lang];

  return (
    <section id="home" className="relative py-20 lg:py-24 bg-cover bg-center bg-no-repeat" style={{ backgroundImage: "url('/images/hero-top-bg.jpeg')" }}>
      <div className="absolute inset-0 bg-white/35 pointer-events-none" />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <h1 className="font-heading font-extrabold text-4xl lg:text-5xl text-deep mb-6">
            {t.hero.headline}
          </h1>
          <p className="font-body text-lg text-ink mb-8">
            {t.hero.description}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <a href="#contact" className="bg-primary text-white px-6 py-3 rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-deep transition-colors">
              {t.hero.ctaPrimary}
            </a>
            <a href="#programs" className="bg-soft text-primary px-6 py-3 rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-white border border-soft hover:border-primary transition-colors">
              {t.hero.ctaSecondary} <ChevronRight size={18} />
            </a>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              lang === 'hi' ? 'पर्सनल गाइडेंस' : 'Personalized Guidance',
              lang === 'hi' ? 'लगातार सपोर्ट' : 'Ongoing Support',
              lang === 'hi' ? 'आसान वेलनेस' : 'Flexible Wellness'
            ].map((point) => (
              <div key={point} className="flex items-center gap-2 text-sm font-medium text-ink">
                <CheckCircle size={18} className="text-primary" /> {point}
              </div>
            ))}
          </div>
        </div>

        <div className="relative bg-cover bg-center bg-no-repeat rounded-2xl overflow-hidden shadow-2xl" style={{ backgroundImage: "url('/images/hero-card-bg.jpeg')" }}>
            <div className="absolute inset-0 bg-gradient-to-br from-[#0B3028]/85 via-[#0B3028]/55 to-[#0B3028]/45 pointer-events-none" />
            <div className="relative z-10 p-8 text-white">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-20 h-20 bg-white rounded-full overflow-hidden border-2 border-primary flex items-center justify-center text-primary font-bold text-2xl">
                     SK
                  </div>
                  <div>
                    <h3 className="font-bold text-xl">{siteConfig.name}</h3>
                    <p className="text-soft font-semibold text-sm opacity-90">
                      {lang === 'hi' ? 'हर्बलाइफ सुपरवाइज़र' : siteConfig.designation}
                    </p>
                  </div>
                </div>
                <div className="bg-white/10 backdrop-blur-sm p-5 rounded-xl border border-white/20">
                  <h4 className="font-bold mb-2">
                    {lang === 'hi' ? 'FSSAI रजिस्ट्रेशन' : 'FSSAI Registration'}
                  </h4>
                  <div className="space-y-1 text-sm opacity-90">
                    <p>{lang === 'hi' ? 'नंबर' : 'No'}: {siteConfig.fssai.number}</p>
                    <p>{lang === 'hi' ? 'कैटेगरी' : 'Category'}: {lang === 'hi' ? 'डायरेक्ट सेलर' : siteConfig.fssai.category}</p>
                    <p className="font-bold text-soft">{lang === 'hi' ? 'कब तक वैलिड है' : 'Valid till'}: {siteConfig.fssai.validTill}</p>
                  </div>
                  <a href={siteConfig.fssai.link} target="_blank" rel="noopener noreferrer" className="text-xs text-soft underline mt-4 block hover:text-white transition-colors">
                    {lang === 'hi' ? 'FOSCOS पर चेक करें' : 'Verify on FOSCOS'}
                  </a>
                </div>
            </div>
        </div>
      </div>
    </section>
  );
}

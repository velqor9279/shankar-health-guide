import { Translation } from '@/lib/translations';
import { ShieldCheck } from 'lucide-react';

export default function Hero({ lang, t }: { lang: 'hi' | 'en'; t: Translation }) {
  const waUrl = `https://wa.me/919430027047?text=${encodeURIComponent(t.waGreeting)}`;

  return (
    <section className="relative bg-cover bg-center bg-no-repeat" style={{ backgroundImage: "url('/images/hero-top-bg.jpeg')" }}><div className="absolute inset-0 bg-white/55 pointer-events-none" /><div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20 flex flex-col md:flex-row items-center gap-10">
      <div className="flex-1">
        <span className="inline-block bg-emerald-100 text-[#1B5E3C] text-xs font-bold px-3.5 py-1.5 rounded-full mb-4">
          {t.hero.badge}
        </span>
        <h1 className="text-4xl md:text-5xl font-bold text-[#1A2421] leading-tight mb-4">
          {t.hero.headline}
        </h1>
        <p className="text-lg text-[#4B5B54] leading-relaxed mb-7">
          {t.hero.subheadline}
        </p>
        <div className="flex flex-wrap gap-4">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3.5 bg-[#1B5E3C] text-white rounded-2xl font-bold hover:bg-[#14472D] transition-colors shadow-sm"
          >
            {t.hero.ctaPrimary}
          </a>
          <a
            href="#programs"
            className="px-6 py-3.5 bg-white border border-[#E5E9E4] rounded-2xl font-bold text-[#1A2421] hover:bg-[#F6F4EC] transition-colors"
          >
            {t.hero.ctaSecondary}
          </a>
        </div>
      </div>

      {/* Right Column: Profile Card + FSSAI Badge Box */}
      <div className="flex-1 w-full flex flex-col gap-4">
        {/* Profile Card with Background Image */}
        <div
          className="relative w-full min-h-[260px] rounded-3xl overflow-hidden shadow-lg border border-emerald-900/20 flex items-center justify-center p-8 bg-cover bg-center"
          style={{ backgroundImage: "url('/images/hero-card-bg.jpeg')" }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-[#0F3D27]/85 via-[#0F3D27]/55 to-[#0F3D27]/45" />

          <div className="relative z-10 text-center">
            <div className="w-24 h-24 bg-white/95 backdrop-blur-sm rounded-full mx-auto mb-4 flex items-center justify-center text-[#1B5E3C] text-2xl font-extrabold shadow-md border-2 border-[#E6B84C]">
              SK
            </div>
            <h3 className="font-bold text-2xl text-white drop-shadow-sm">
              {t.nav.name}
            </h3>
            <p className="text-emerald-100 font-medium mt-1">
              {lang === 'hi' ? 'हर्बलाइफ सुपरवाइज़र' : 'Herbalife Supervisor'}
            </p>
          </div>
        </div>

        {/* FSSAI Registered / Approved Box right under Hero Card */}
        <div className="w-full bg-white rounded-2xl border border-[#E5E9E4] shadow-sm px-6 py-4 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-emerald-100 text-[#1B5E3C] flex items-center justify-center flex-shrink-0">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-bold text-[#1B5E3C]">
              {lang === 'hi' ? 'FSSAI पंजीकृत एवं स्वीकृत' : 'FSSAI Registered & Approved'}
            </p>
            <p className="text-base font-extrabold text-[#1A2421] tracking-wide">
              {lang === 'hi' ? 'पंजीकरण संख्या: 20426171000447' : 'Reg. No: 20426171000447'}
            </p>
            <p className="text-xs text-[#4B5B54] mt-0.5">
              {lang === 'hi'
                ? 'डायरेक्ट सेलर • वैधता: 19-12-2031 तक'
                : 'Direct Seller • Valid till: 19-12-2031'}
            </p>
          </div>
        </div>
      </div>
      </div>
    </section>
  );
}

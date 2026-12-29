'use client';
import { useState } from 'react';
import { Language, translations } from "@/lib/translations";
import { Star } from 'lucide-react';

export default function Reviews({ lang = 'hi' }: { lang?: Language }) {
  const [submitted, setSubmitted] = useState(false);
  const t = translations[lang].reviews;

  return (
    <section id="reviews" className="scroll-mt-24 relative py-20 bg-cover bg-center bg-no-repeat" style={{ backgroundImage: "url('/images/reviews-bg.jpg')" }}>
      <div className="absolute inset-0 bg-white/45 pointer-events-none" />
      <div className="relative z-10 max-w-3xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-deep mb-10 text-center">
            {t.title}
        </h2>
        
        <div className="bg-white/90 backdrop-blur-sm p-8 rounded-2xl border border-soft text-center text-ink mb-12 shadow-sm">
          <p className="italic">{t.empty}</p>
        </div>

        <form className="bg-white p-8 rounded-2xl border border-soft shadow-lg" onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}>
           <h3 className="font-bold text-deep text-xl mb-6">{t.submitTitle}</h3>
           <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
             <input type="text" placeholder={t.name} className="w-full p-3 rounded-xl border border-soft outline-none focus:ring-2 focus:ring-primary" required />
             <input type="text" placeholder={t.city} className="w-full p-3 rounded-xl border border-soft outline-none focus:ring-2 focus:ring-primary" required />
           </div>
           
           <div className="mb-4">
              <label className="block text-sm font-medium text-ink mb-2">{t.rating}</label>
              <div className="flex gap-2">
                {[1,2,3,4,5].map(s => <Star key={s} className="text-soft fill-soft hover:fill-primary hover:text-primary cursor-pointer transition-colors" size={24} />)}
              </div>
           </div>

           <textarea placeholder={t.review} className="w-full p-3 mb-4 rounded-xl border border-soft outline-none focus:ring-2 focus:ring-primary h-32" required />
           
           <label className="flex items-start gap-2 mb-6 cursor-pointer">
             <input type="checkbox" className="mt-1" required />
             <span className="text-sm text-ink">{t.consent}</span>
           </label>

           <button type="submit" className="w-full bg-primary text-white p-4 rounded-xl font-bold hover:bg-deep transition-colors shadow-md">
               {submitted ? t.submitting : t.submit}
           </button>

           {submitted && (
             <p className="mt-4 text-center text-primary font-medium animate-in fade-in">
               {t.success}
             </p>
           )}
           
           {/* Honeypot */}
           <input type="text" className="hidden" tabIndex={-1} autoComplete="off" />
        </form>
      </div>
    </section>
  );
}

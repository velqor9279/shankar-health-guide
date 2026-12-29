'use client';
import { useState } from 'react';
import { siteConfig } from '@/lib/siteConfig';
import { Language, translations } from '@/lib/translations';

export default function ContactForm({ lang = 'hi' }: { lang?: Language }) {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');
  const t = translations[lang].contactForm;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    // Actual API route: app/api/consultation/route.ts
    const formData = new FormData(e.target as HTMLFormElement);
    const data = Object.fromEntries(formData.entries());
    
    try {
      const res = await fetch('/api/consultation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (res.ok) setStatus('success');
      else setStatus('idle');
    } catch (err) {
      setStatus('idle');
    }
  };

  return (
    <section id="contact" className="scroll-mt-24 relative py-20 bg-cover bg-center bg-no-repeat" style={{ backgroundImage: "url('/images/consultation-bg.jpeg')" }}>
      <div className="absolute inset-0 bg-white/40 pointer-events-none" />
      <div className="relative z-10 max-w-2xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-deep mb-8 text-center">{t.title}</h2>
        
        {status === 'success' ? (
          <div className="bg-white/90 backdrop-blur-sm p-12 rounded-2xl border border-primary text-center shadow-xl">
             <div className="w-20 h-20 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
             </div>
             <h3 className="text-2xl font-bold text-deep mb-2">{t.success}</h3>
             <button onClick={() => setStatus('idle')} className="mt-6 text-primary font-bold underline">Send another request</button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="bg-white/90 backdrop-blur-sm p-8 rounded-2xl border border-soft shadow-xl space-y-4">
             <div>
                <input type="text" name="name" placeholder={t.name} className="w-full p-4 rounded-xl border border-soft outline-none focus:ring-2 focus:ring-primary" required />
             </div>
             <div>
                <input type="tel" name="mobile" placeholder={t.mobile} className="w-full p-4 rounded-xl border border-soft outline-none focus:ring-2 focus:ring-primary" required />
             </div>
             <div>
                <input type="text" name="city" placeholder={lang === 'hi' ? 'शहर या जिला' : 'City/District'} className="w-full p-4 rounded-xl border border-soft outline-none focus:ring-2 focus:ring-primary" required />
             </div>
             <div>
                <select name="goal" className="w-full p-4 rounded-xl border border-soft outline-none focus:ring-2 focus:ring-primary bg-white" required defaultValue="">
                   <option value="" disabled>{t.goal}</option>
                   <option value="Weight Loss">{lang === 'hi' ? 'वज़न घटाना' : 'Weight Loss'}</option>
                   <option value="Weight Gain">{lang === 'hi' ? 'वज़न बढ़ाना' : 'Weight Gain'}</option>
                   <option value="Healthy Aging">{lang === 'hi' ? 'बुढ़ापे में सेहत' : 'Healthy Aging'}</option>
                   <option value="Energy">{lang === 'hi' ? 'एनर्जी और फिटनेस' : 'Energy & Fitness'}</option>
                </select>
             </div>
             <div>
                <select name="method" className="w-full p-4 rounded-xl border border-soft outline-none focus:ring-2 focus:ring-primary bg-white" required defaultValue="">
                   <option value="" disabled>{t.method}</option>
                   <option value="WhatsApp">{t.methods.whatsapp}</option>
                   <option value="Phone">{t.methods.phone}</option>
                   <option value="In-Person">{t.methods.inPerson}</option>
                </select>
             </div>
             <div>
                <textarea name="message" placeholder={t.message} className="w-full p-4 rounded-xl border border-soft outline-none focus:ring-2 focus:ring-primary h-24" />
             </div>
             
             <label className="flex items-start gap-2 cursor-pointer">
               <input type="checkbox" className="mt-1" required />
               <span className="text-sm text-ink">{t.consent} <a href="/privacy-policy" className="text-primary underline">Privacy Policy</a></span>
             </label>
             
             {/* Honeypot */}
             <input type="text" name="honeypot" className="hidden" tabIndex={-1} autoComplete="off" />
             
             <button type="submit" disabled={status === 'submitting'} className="w-full bg-primary text-white p-4 rounded-xl font-bold hover:bg-deep transition-all shadow-md disabled:opacity-50">
               {status === 'submitting' ? t.submitting : t.submit}
             </button>
          </form>
        )}
      </div>
    </section>
  );
}

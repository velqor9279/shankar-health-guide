'use client';

import { useState } from 'react';
import { Language, translations, Translation } from '@/lib/translations';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import TrustStrip from '@/components/TrustStrip';
import Programs from '@/components/Programs';
import Steps from '@/components/Steps';
import ContactForm from '@/components/ContactForm';
import About from '@/components/About';
import BmiCalculator from '@/components/BmiCalculator';
import Reviews from '@/components/Reviews';
import LiveSessions from '@/components/LiveSessions';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';

export default function WellnessSite() {
  const [lang, setLang] = useState<Language>('hi');
  const t: Translation = translations[lang];

  const toggleLang = () => setLang(prev => prev === 'hi' ? 'en' : 'hi');

  return (
    <div className={`min-h-screen ${lang === 'hi' ? 'lang-hi' : 'lang-en'}`}>
      <Navbar lang={lang} toggleLang={toggleLang} t={t} />
      <main>
        <Hero lang={lang} t={t} />
        <TrustStrip lang={lang} />
        <div
          className="relative bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/images/about-programs-bg.jpg')" }}
        >
          <div className="absolute inset-0 bg-white/45 pointer-events-none" />
          <div className="relative z-10">
            <About lang={lang} />
            <Programs lang={lang} />
          </div>
        </div>
        <div
          className="relative bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/images/3-in-1.jpeg')" }}
        >
          <div className="absolute inset-0 bg-white/45 pointer-events-none" />
          <div className="relative z-10">
            <BmiCalculator lang={lang} />
            <Steps lang={lang} />
            <LiveSessions lang={lang} />
          </div>
        </div>
        <Reviews lang={lang} />
        <ContactForm lang={lang} t={t} />
      </main>
      <Footer t={t} />
      <FloatingWhatsApp lang={lang} t={t} />
    </div>
  );
}

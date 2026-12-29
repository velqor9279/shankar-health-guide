'use client';

import { useState } from 'react';
import { Leaf, Menu, X, MessageCircle } from 'lucide-react';
import { siteConfig } from '@/lib/siteConfig';
import { translations, Language } from '@/lib/translations';

export default function Navbar({ lang, toggleLang }: { lang: Language, toggleLang: () => void }) {
  const [isOpen, setIsOpen] = useState(false);
  const t = translations[lang];

  const links = [
    { name: t.nav.home, href: '#home' },
    { name: t.nav.about, href: '#about' },
    { name: t.nav.programs, href: '#programs' },
    { name: t.nav.howItWorks, href: '#how-it-works' },
    { name: t.nav.bmi, href: '#bmi' },
    { name: t.nav.reviews, href: '#reviews' },
    { name: t.nav.faq, href: '#faq' },
    { name: t.nav.contact, href: '#contact' },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md shadow-sm border-b border-soft">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div className="flex items-center gap-2">
            <Leaf className="text-primary w-8 h-8" />
            <div>
              <div className="font-heading font-bold text-deep text-lg leading-none">{siteConfig.name}</div>
              <div className="font-body text-ink text-xs">{lang === 'hi' ? 'वेलनेस और न्यूट्रिशन' : 'Wellness & Nutrition'}</div>
            </div>
          </div>
          
          <div className="hidden lg:flex items-center gap-6">
            {links.map((link) => (
              <a key={link.href} href={link.href} className="font-body text-ink hover:text-primary transition-colors text-sm font-medium">
                {link.name}
              </a>
            ))}
            <button 
              onClick={toggleLang}
              className="text-primary font-bold text-sm border border-primary px-2 py-1 rounded hover:bg-primary hover:text-white transition-colors"
            >
              {lang === 'en' ? 'हिंदी' : 'EN'}
            </button>
            <a href={siteConfig.whatsappUrl} target="_blank" rel="noopener noreferrer" className="bg-primary text-white px-4 py-2 rounded-xl flex items-center gap-2 text-sm font-semibold hover:bg-deep transition-colors">
              <MessageCircle size={18} />
              WhatsApp
            </a>
          </div>

          <div className="lg:hidden flex items-center gap-4">
             <button 
              onClick={toggleLang}
              className="text-primary font-bold text-sm border border-primary px-2 py-1 rounded"
            >
              {lang === 'en' ? 'हिंदी' : 'EN'}
            </button>
            <button onClick={() => setIsOpen(!isOpen)} className="text-ink">
              {isOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="lg:hidden bg-white border-t border-soft px-4 py-4 space-y-2">
           {links.map((link) => (
              <a key={link.href} href={link.href} onClick={() => setIsOpen(false)} className="block py-2 font-body text-ink hover:text-primary">
                {link.name}
              </a>
            ))}
            <a href={siteConfig.whatsappUrl} target="_blank" rel="noopener noreferrer" className="bg-primary text-white px-4 py-3 rounded-xl flex items-center justify-center gap-2 text-sm font-semibold">
              <MessageCircle size={18} />
              WhatsApp
            </a>
        </div>
      )}
    </nav>
  );
}

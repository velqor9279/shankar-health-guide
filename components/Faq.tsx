'use client';
import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { Language, translations } from '@/lib/translations';

export default function Faq({ lang = 'hi' }: { lang?: Language }) {
    const [open, setOpen] = useState<number | null>(null);
    const t = translations[lang].faq;

    return (
        <section id="faq" className="scroll-mt-24 py-20 bg-white">
            <div className="max-w-3xl mx-auto px-4">
                <h2 className="text-3xl font-bold text-deep mb-10 text-center">{t.title}</h2>
                <div className="space-y-4">
                    {t.items.map((item, i) => (
                        <div key={i} className={`border rounded-2xl transition-all duration-300 overflow-hidden ${open === i ? 'border-primary bg-soft/30' : 'border-soft'}`}>
                            <button 
                                onClick={() => setOpen(open === i ? null : i)} 
                                className="w-full flex justify-between items-center p-5 text-left font-bold text-deep hover:text-primary transition-colors focus:outline-none"
                                aria-expanded={open === i}
                            >
                                <span className="pr-4">{item.q}</span>
                                <div className={`flex-shrink-0 transition-transform duration-300 ${open === i ? 'rotate-180' : ''}`}>
                                    <ChevronDown className={open === i ? 'text-primary' : 'text-ink/40'} />
                                </div>
                            </button>
                            <div 
                                className={`transition-all duration-300 ease-in-out ${open === i ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'} overflow-hidden`}
                            >
                                <div className="p-5 pt-0 text-ink leading-relaxed border-t border-soft/50 mt-1">
                                    {item.a}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

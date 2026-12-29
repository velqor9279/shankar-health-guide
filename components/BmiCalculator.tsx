'use client';

import { useState } from 'react';
import { Language, translations } from '@/lib/translations';

export default function BmiCalculator({ lang = 'hi' }: { lang?: Language }) {
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [bmi, setBmi] = useState<number | null>(null);
  const [category, setCategory] = useState('');
  const t = translations[lang].bmi;

  const calculate = () => {
    const w = parseFloat(weight);
    const h = parseFloat(height) / 100; // cm to m
    if (w > 0 && h > 0) {
      const result = w / (h * h);
      setBmi(parseFloat(result.toFixed(1)));
      if (result < 18.5) setCategory(t.categories.underweight);
      else if (result < 25) setCategory(t.categories.normal);
      else if (result < 30) setCategory(t.categories.overweight);
      else setCategory(t.categories.obese);
    }
  };

  return (
    <section id="bmi" className="scroll-mt-24 py-20 bg-transparent">
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-deep mb-8 text-center">{t.title}</h2>
        <div className="bg-white/80 backdrop-blur-sm p-8 rounded-2xl border border-soft shadow-sm">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-ink mb-1">{t.weight}</label>
              <input type="number" placeholder="eg. 70" value={weight} onChange={e => setWeight(e.target.value)} className="w-full p-3 rounded-xl border border-soft focus:ring-2 focus:ring-primary outline-none" />
            </div>
            <div>
              <label className="block text-sm font-medium text-ink mb-1">{t.height}</label>
              <input type="number" placeholder="eg. 170" value={height} onChange={e => setHeight(e.target.value)} className="w-full p-3 rounded-xl border border-soft focus:ring-2 focus:ring-primary outline-none" />
            </div>
          </div>
          <button onClick={calculate} className="w-full bg-primary text-white p-3 rounded-xl font-bold hover:bg-deep transition-colors shadow-md">
            {t.calculate}
          </button>
          
          {bmi && (
            <div className="mt-8 p-6 bg-soft rounded-xl border border-primary/20 text-center animate-in fade-in slide-in-from-bottom-4 duration-500">
              <p className="text-sm uppercase tracking-wider font-bold text-primary mb-1">{t.result}</p>
              <p className="text-5xl font-black text-deep mb-2">{bmi}</p>
              <p className="text-lg font-bold text-ink">{t.category}: <span className="text-primary">{category}</span></p>
            </div>
          )}
          
          <div className="mt-8 pt-6 border-t border-soft">
            <p className="text-xs text-ink/70 leading-relaxed italic text-center">
              {t.disclaimer}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

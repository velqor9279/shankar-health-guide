import { useState } from 'react';
import { Translation } from '@/lib/translations';

export default function ContactForm({ lang, t }: { lang: 'hi' | 'en', t: Translation }) {
  const [form, setForm] = useState({ name: '', city: '', goal: '', msg: '' });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const goalText = form.goal || (lang === 'hi' ? 'सामान्य परामर्श' : 'General Consultation');
    const message = `${t.waGreeting}\n\n${t.contact.name}: ${form.name}\n${t.contact.city}: ${form.city}\n${t.contact.goal}: ${goalText}\n${t.contact.msg}: ${form.msg}`;
    const url = `https://wa.me/919430027047?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  return (
    <section style={{ backgroundImage: "url('/images/consultation-bg.jpeg')" }}  id="contact" className="bg-cover bg-center bg-no-repeat p-6 md:p-12 bg-surface">
      <h2 className="text-2xl font-bold text-center mb-6">{t.contact.title}</h2>
      <form onSubmit={handleSubmit} className="max-w-lg mx-auto space-y-4">
        <input
          type="text"
          name="name"
          placeholder={t.contact.name}
          required
          className="w-full p-3 border border-surfaceBorder rounded"
          value={form.name}
          onChange={handleChange}
        />
        <input
          type="text"
          name="city"
          placeholder={t.contact.city}
          required
          className="w-full p-3 border border-surfaceBorder rounded"
          value={form.city}
          onChange={handleChange}
        />
        <select
          name="goal"
          className="w-full p-3 border border-surfaceBorder rounded"
          value={form.goal}
          onChange={handleChange}
        >
          <option value="">{t.contact.goal}</option>
          <option value={t.programs.cards[0].title}>{t.programs.cards[0].title}</option>
          <option value={t.programs.cards[1].title}>{t.programs.cards[1].title}</option>
          <option value={t.programs.cards[2].title}>{t.programs.cards[2].title}</option>
          <option value={t.programs.cards[3].title}>{t.programs.cards[3].title}</option>
          <option value={lang === "hi" ? "वज़न घटाना (Weight Loss)" : "Weight Loss"}>{lang === "hi" ? "वज़न घटाना" : "Weight Loss"}</option>
          <option value={lang === "hi" ? "वज़न बढ़ाना (Weight Gain)" : "Weight Gain"}>{lang === "hi" ? "वज़न बढ़ाना" : "Weight Gain"}</option>
          <option value={lang === "hi" ? "सामान्य वज़न बनाए रखना (Normal Weight)" : "Maintain Normal Weight"}>{lang === "hi" ? "सामान्य वज़न बनाए रखना" : "Maintain Normal Weight"}</option>
          <option value={lang === "hi" ? "अन्य (Other)" : "Other"}>{lang === "hi" ? "अन्य" : "Other"}</option>
        </select>
        <textarea
          name="msg"
          placeholder={t.contact.msg}
          className="w-full p-3 border border-surfaceBorder rounded"
          rows={4}
          value={form.msg}
          onChange={handleChange}
        />
        <button type="submit" className="w-full bg-primary text-white py-3 rounded-full font-bold hover:bg-primary/90">
          {t.contact.submit}
        </button>
      </form>
    </section>
  );
}

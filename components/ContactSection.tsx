import { siteConfig } from '@/lib/siteConfig';
import { Mail, Phone, MapPin, MessageCircle } from 'lucide-react';
import { Language, translations } from '@/lib/translations';

export default function ContactSection({ lang = 'hi' }: { lang?: Language }) {
  const t = translations[lang].contactSection;
  return (
    <section className="scroll-mt-24 py-20 bg-bg">
      <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-4xl font-bold text-deep mb-6">{t.title}</h2>
          <p className="text-ink text-lg mb-8 leading-relaxed">{t.subtitle}</p>
          
          <div className="space-y-6">
            <a href={`tel:${siteConfig.phone}`} className="flex items-center gap-4 text-ink hover:text-primary transition-colors group">
              <div className="w-12 h-12 rounded-full bg-soft text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors">
                <Phone size={20} />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider opacity-60">{lang === 'hi' ? 'फ़ोन' : 'Phone'}</p>
                <p className="text-xl font-bold">{siteConfig.phone}</p>
              </div>
            </a>
            
            <a href={siteConfig.whatsappUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 text-ink hover:text-primary transition-colors group">
              <div className="w-12 h-12 rounded-full bg-soft text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors">
                <MessageCircle size={20} />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider opacity-60">WhatsApp</p>
                <p className="text-xl font-bold">{lang === 'hi' ? 'व्हाट्सएप पर बात करें' : 'Start Chat'}</p>
              </div>
            </a>
            
            <a href={`mailto:${siteConfig.email}`} className="flex items-center gap-4 text-ink hover:text-primary transition-colors group">
              <div className="w-12 h-12 rounded-full bg-soft text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors">
                <Mail size={20} />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider opacity-60">Email</p>
                <p className="text-xl font-bold break-all">{siteConfig.email}</p>
              </div>
            </a>
          </div>
        </div>
        
        <div className="bg-white p-8 rounded-3xl shadow-xl border border-soft">
           <div className="flex items-center gap-4 mb-8">
              <div className="w-14 h-14 rounded-2xl bg-primary text-white flex items-center justify-center">
                 <MapPin size={28} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-deep">{t.serving}</h3>
                <p className="text-ink opacity-70">{lang === 'hi' ? 'पूरे बिहार में' : 'Bihar Region'}</p>
              </div>
           </div>
           
           <div className="space-y-4">
              {siteConfig.serviceAreas.map((area, idx) => (
                <div key={idx} className="flex items-center gap-3 p-4 rounded-xl bg-bg border border-soft font-bold text-deep">
                   <div className="w-2 h-2 rounded-full bg-primary" />
                   {area}
                </div>
              ))}
           </div>
        </div>
      </div>
    </section>
  );
}

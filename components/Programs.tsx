import { Language, translations } from "@/lib/translations";
import { Scale, Zap, Utensils, Users, MessageCircle } from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";

export default function Programs({ lang = 'en' }: { lang?: Language }) {
  const t = translations[lang];
  const ICONS = [Scale, Zap, Utensils, Users];

  return (
    <section id="programs" className="scroll-mt-24 py-20 bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl font-bold text-deep mb-14 text-center">
          {t.programs.title}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {t.programs.items.map((card, idx) => {
            const Icon = ICONS[idx] ?? Scale;
            const waText = encodeURIComponent(
              lang === "hi"
                ? `नमस्ते, मुझे "${card.title}" प्रोग्राम के बारे में जानकारी चाहिए।`
                : `Hello, I would like to know more about the "${card.title}" program.`
            );

            return (
              <div
                key={idx}
                className="bg-bg rounded-2xl p-8 border border-soft flex flex-col justify-between"
              >
                <div>
                  <div className="w-14 h-14 rounded-2xl bg-soft text-primary flex items-center justify-center mb-6">
                    <Icon className="w-7 h-7" />
                  </div>
                  <h3 className="text-xl font-bold text-deep mb-3">
                    {card.title}
                  </h3>
                  <p className="text-ink leading-relaxed mb-6">
                    {card.desc}
                  </p>
                </div>

                <a
                  href={`${siteConfig.whatsappUrl}?text=${waText}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 w-full py-3 px-5 rounded-xl bg-primary hover:bg-deep text-white font-semibold transition-colors"
                >
                  <MessageCircle className="w-5 h-5" />
                  WhatsApp
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}



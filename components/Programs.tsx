import { Language, translations } from "@/lib/translations";
import { Scale, Zap, Utensils, Users, MessageCircle, Check } from "lucide-react";

const ICONS = [Scale, Zap, Utensils, Users];
const ICON_STYLES = [
  "bg-emerald-100 text-emerald-700",
  "bg-amber-100 text-amber-700",
  "bg-teal-100 text-teal-700",
  "bg-green-100 text-green-700",
];

export default function Programs({ lang }: { lang: Language }) {
  const t = translations[lang];

  return (
    <section id="programs" className="py-20 bg-transparent">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold text-[#1A2421] mb-4">
            {t.programs.title}
          </h2>
          <div className="w-16 h-1 bg-[#C9A227] mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {t.programs.cards.map((card, idx) => {
            const Icon = ICONS[idx] ?? Scale;
            const iconStyle = ICON_STYLES[idx] ?? ICON_STYLES[0];
            const waText = encodeURIComponent(
              lang === "hi"
                ? `नमस्ते, मुझे "${card.title}" प्रोग्राम के बारे में जानकारी चाहिए।`
                : `Hello, I would like to know more about the "${card.title}" program.`
            );

            return (
              <div
                key={idx}
                className="bg-white rounded-2xl p-8 border border-[#E5E9E4] shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div
                    className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 ${iconStyle}`}
                  >
                    <Icon className="w-7 h-7" />
                  </div>
                  <h3 className="text-xl font-bold text-[#1A2421] mb-3">
                    {card.title}
                  </h3>
                  <p className="text-[#4B5B54] leading-relaxed mb-5">
                    {card.desc}
                  </p>
                  {card.highlights && card.highlights.length > 0 && (
                    <ul className="space-y-2.5 mb-8">
                      {card.highlights.map((item, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2.5 text-sm text-[#1A2421]"
                        >
                          <span className="mt-0.5 flex-shrink-0 w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center">
                            <Check className="w-3.5 h-3.5" />
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <a
                  href={`https://wa.me/919430027047?text=${waText}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 w-full py-3 px-5 rounded-xl bg-[#25D366] hover:bg-[#1FB858] text-white font-semibold transition-colors shadow-sm"
                >
                  <MessageCircle className="w-5 h-5" />
                  {t.programs.cta}
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

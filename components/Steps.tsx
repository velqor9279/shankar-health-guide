import { Language, translations } from "@/lib/translations";
import { MessageCircle, PhoneCall, ClipboardCheck } from "lucide-react";

const STEP_ICONS = [MessageCircle, PhoneCall, ClipboardCheck];

export default function Steps({ lang }: { lang: Language }) {
  const t = translations[lang];

  return (
    <section id="process" className="py-20 bg-transparent">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold text-[#1A2421] mb-4">
            {t.steps.title}
          </h2>
          <div className="w-16 h-1 bg-[#1B5E3C] mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {t.steps.items.map((step, idx) => {
            const Icon = STEP_ICONS[idx] ?? MessageCircle;
            return (
              <div
                key={idx}
                className="relative bg-[#FBFBF7] rounded-2xl p-8 border border-[#E5E9E4] text-center hover:shadow-md transition-shadow"
              >
                <span className="inline-block text-xs font-bold tracking-widest uppercase px-3 py-1 rounded-full bg-emerald-100 text-[#1B5E3C] mb-5">
                  {step.num}
                </span>
                <div className="w-16 h-16 mx-auto rounded-2xl bg-[#1B5E3C] text-white flex items-center justify-center mb-5 shadow-sm">
                  <Icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-[#1A2421] mb-3">
                  {step.title}
                </h3>
                <p className="text-[#4B5B54] leading-relaxed">{step.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

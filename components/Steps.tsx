import { Language, translations } from "@/lib/translations";
import { UserPlus, MessageSquare, ClipboardCheck } from "lucide-react";

export default function Steps({ lang = 'en' }: { lang?: Language }) {
  const t = translations[lang];
  const ICONS = [UserPlus, MessageSquare, ClipboardCheck];

  return (
    <section id="how-it-works" className="scroll-mt-24 py-20 bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl font-bold text-deep mb-14 text-center">
          {t.steps.title}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {t.steps.items.map((step, idx) => {
            const Icon = ICONS[idx];
            return (
              <div key={idx} className="flex flex-col items-center text-center p-6 bg-bg rounded-2xl border border-soft">
                <div className="w-16 h-16 rounded-full bg-primary text-white flex items-center justify-center text-2xl font-bold mb-6">
                  {idx + 1}
                </div>
                <h3 className="text-xl font-bold text-deep mb-3">{step.title}</h3>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

import { Language } from "@/lib/translations";
import { MapPin, Award, ShieldCheck, Video } from "lucide-react";

const content = {
  hi: [
    { icon: MapPin, text: "गया, लखीसराय एवं आस-पास के ज़िलों में सेवा" },
    { icon: Award, text: "सक्रिय हर्बलाइफ सुपरवाइज़र • 1,000+ मासिक VP" },
    { icon: ShieldCheck, text: "FSSAI पंजीकृत (20426171000447)" },
    { icon: Video, text: "व्हाट्सएप परामर्श एवं लाइव ज़ूम ग्रुप" },
  ],
  en: [
    { icon: MapPin, text: "Serving Gaya, Lakhisarai & Nearby Districts" },
    { icon: Award, text: "Active Herbalife Supervisor • 1,000+ Monthly VP" },
    { icon: ShieldCheck, text: "FSSAI Registered (20426171000447)" },
    { icon: Video, text: "WhatsApp Guidance & Live Zoom Groups" },
  ],
};

export default function TrustStrip({ lang }: { lang?: Language }) {
  const items = content[lang === "en" ? "en" : "hi"];

  return (
    <section className="bg-gradient-to-r from-[#0F3D27] via-[#1B5E3C] to-[#0F3D27] text-white border-y border-emerald-900/30 shadow-inner">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-center sm:text-left">
          {items.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="flex items-center justify-center sm:justify-start gap-2.5 text-sm font-medium text-emerald-50"
              >
                <span className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center text-[#E6B84C] flex-shrink-0">
                  <Icon className="w-4 h-4" />
                </span>
                <span>{item.text}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

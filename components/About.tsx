import { Language } from "@/lib/translations";
import { CheckCircle2, HeartHandshake, Leaf, ShieldCheck } from "lucide-react";

const content = {
  hi: {
    badge: "हमारे बारे में",
    title: "हम आपकी सेहत में कैसे मदद करते हैं",
    intro:
      "हम किसी शॉर्टकट या दवा पर नहीं, बल्कि सही पोषण, संतुलित दिनचर्या और व्यक्तिगत मार्गदर्शन पर काम करते हैं। गया, लखीसराय और आस-पास के ज़िलों में हम सीधे व्हाट्सएप और कॉल के ज़रिए हर व्यक्ति के लक्ष्य के अनुसार आसान योजना बनाते हैं।",
    points: [
      {
        title: "व्यक्तिगत आहार और दिनचर्या योजना",
        desc: "आपकी उम्र, काम और रोज़ के खाने के हिसाब से आसान और व्यावहारिक सुझाव।",
      },
      {
        title: "नियमित फॉलो-अप और सहयोग",
        desc: "सिर्फ सलाह देकर छोड़ते नहीं — प्रगति देखने के लिए समय-समय पर मार्गदर्शन।",
      },
      {
        title: "वज़न प्रबंधन और ऊर्जा संतुलन",
        desc: "स्वस्थ वज़न घटाने, बढ़ाने या बनाए रखने के लिए सुरक्षित जीवनशैली पर ध्यान।",
      },
      {
        title: "पारदर्शी और भरोसेमंद मार्गदर्शन",
        desc: "FSSAI पंजीकृत डायरेक्ट सेलर और सक्रिय हर्बलाइफ सुपरवाइज़र (1,000+ मासिक VP)।",
      },
    ],
  },
  en: {
    badge: "About Us",
    title: "How We Help You Manage Your Wellness",
    intro:
      "We don't believe in shortcuts or extreme diets. We focus on balanced nutrition, practical daily habits, and one-on-one guidance. Whether you are in Gaya, Lakhisarai, or a nearby district, we help you build a simple routine that actually fits your lifestyle.",
    points: [
      {
        title: "Personalized Nutrition & Routine",
        desc: "Simple, realistic guidance tailored to your daily schedule, age, and local food habits.",
      },
      {
        title: "Consistent Follow-up & Support",
        desc: "We don't just share a plan and disappear—we check in regularly to help you stay on track.",
      },
      {
        title: "Goal-Focused Coaching",
        desc: "Support for healthy weight loss, weight gain, maintaining a normal weight, and daily energy.",
      },
      {
        title: "Transparent & Trusted Guidance",
        desc: "FSSAI registered direct seller and active Herbalife Supervisor (1,000+ monthly VP).",
      },
    ],
  },
};

const ICONS = [Leaf, HeartHandshake, CheckCircle2, ShieldCheck];

export default function About({ lang }: { lang: Language }) {
  const t = content[lang];

  return (
    <section id="about" className="py-20 bg-transparent">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5">
            <span className="inline-block text-xs font-bold tracking-widest uppercase px-3 py-1 rounded-full bg-emerald-100 text-[#1B5E3C] mb-4">
              {t.badge}
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#1A2421] mb-5 leading-tight">
              {t.title}
            </h2>
            <p className="text-[#4B5B54] text-lg leading-relaxed">{t.intro}</p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {t.points.map((point, idx) => {
              const Icon = ICONS[idx] ?? CheckCircle2;
              return (
                <div
                  key={idx}
                  className="bg-[#FBFBF7] rounded-2xl p-6 border border-[#E5E9E4] hover:shadow-md transition-shadow"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#1B5E3C] text-white flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-[#1A2421] mb-2">
                    {point.title}
                  </h3>
                  <p className="text-sm text-[#4B5B54] leading-relaxed">
                    {point.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

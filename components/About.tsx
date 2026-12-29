import { Language } from "@/lib/translations";
import { CheckCircle2, HeartHandshake, Leaf, ShieldCheck, User } from "lucide-react";

export default function About({ lang = 'en' }: { lang?: Language }) {
  const isEn = lang === 'en';
  
  const content = {
    en: {
      badge: "About",
      title: "Meet Your Wellness Guide",
      intro: "Shankar Kumar is an dedicated Herbalife Supervisor committed to providing personalized nutrition and wellness guidance. Serving Gaya, Lakhisarai and nearby districts in Bihar, he focuses on practical, goal-oriented lifestyle changes for a healthier future.",
      points: [
        { title: "Personalized Wellness Guidance", desc: "Tailored plans that fit your lifestyle and goals." },
        { title: "Ongoing Progress Support", desc: "Continuous guidance to keep you on track." },
        { title: "Goal-Based Lifestyle Guidance", desc: "Healthy habits for sustainable results." },
        { title: "Clear & Responsible Guidance", desc: "Transparency in all health and wellness advice." },
      ]
    },
    hi: {
      badge: "मेरे बारे में",
      title: "अपने वेलनेस गाइड से मिलें",
      intro: "शंकर कुमार एक हर्बलाइफ सुपरवाइज़र हैं जो आपको पर्सनल डाइट और वेलनेस गाइडेंस देने के लिए हमेशा तैयार हैं। बिहार के गया, लखीसराय और आस-पास के जिलों में, वे आपके गोल के हिसाब से डेली रूटीन बदलने में मदद करते हैं ताकि आपका भविष्य हेल्दी रहे।",
      points: [
        { title: "पर्सनल वेलनेस गाइडेंस", desc: "आपकी लाइफस्टाइल और गोल के हिसाब से खास प्लान।" },
        { title: "लगातार सपोर्ट", desc: "आपको सही ट्रैक पर रखने के लिए रेगुलर गाइडेंस।" },
        { title: "गोल के हिसाब से लाइफस्टाइल", desc: "लंबे समय तक अच्छे रिज़ल्ट के लिए हेल्दी आदतें।" },
        { title: "साफ़ और सही गाइडेंस", desc: "हेल्थ और वेलनेस की हर सलाह में पूरी सच्चाई।" },
      ]
    }
  };

  const t = content[lang];
  const ICONS = [User, HeartHandshake, CheckCircle2, ShieldCheck];

  return (
    <section id="about" className="scroll-mt-24 py-20 bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5">
            <span className="inline-block text-xs font-bold tracking-widest uppercase px-3 py-1 rounded-full bg-soft text-primary mb-4">
              {t.badge}
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-deep mb-5 leading-tight">
              {t.title}
            </h2>
            <p className="text-ink text-lg leading-relaxed">{t.intro}</p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {t.points.map((point, idx) => {
              const Icon = ICONS[idx] ?? CheckCircle2;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-2xl p-6 border border-soft hover:shadow-md transition-shadow flex flex-col"
                >
                  <div className="w-11 h-11 rounded-xl bg-primary text-white flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-deep mb-2">
                    {point.title}
                  </h3>
                  <p className="text-sm text-ink leading-relaxed flex-grow">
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

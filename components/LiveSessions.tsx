import { Language } from "@/lib/translations";
import { Video, Phone, Mail, MessageCircle } from "lucide-react";

const content = {
  hi: {
    badge: "लाइव इंटरैक्शन",
    title: "लाइव ज़ूम ग्रुप सेशन में जुड़ें",
    subtitle:
      "नियमित लाइव सत्रों में आप सीधे सवाल पूछ सकते हैं, दिनचर्या के सुझाव ले सकते हैं और समूह के साथ प्रेरित रह सकते हैं। ज़ूम लिंक हर सेशन से पहले व्यक्तिगत रूप से साझा किया जाता है।",
    note: "अगले लाइव ग्रुप सेशन की जानकारी और लिंक पाने के लिए नीचे कॉल या ईमेल करें:",
    phoneLabel: "कॉल / व्हाट्सएप",
    emailLabel: "ईमेल करें",
    cta: "लाइव सेशन लिंक के लिए व्हाट्सएप करें",
  },
  en: {
    badge: "Live Interaction",
    title: "Join Our Live Zoom Group Sessions",
    subtitle:
      "Interact live, ask your daily nutrition questions, and stay consistent with community support. Since Zoom links change for each session, we share the joining link directly before we go live.",
    note: "To get the schedule and joining link for the next live session, reach out via phone or email:",
    phoneLabel: "Call / WhatsApp",
    emailLabel: "Email Us",
    cta: "Request Live Session Link on WhatsApp",
  },
};

export default function LiveSessions({ lang }: { lang: Language }) {
  const t = content[lang];
  const waText = encodeURIComponent(
    lang === "hi"
      ? "नमस्ते, मुझे अगले लाइव ज़ूम ग्रुप सेशन का समय और लिंक चाहिए।"
      : "Hello, I would like to get the schedule and link for the next live Zoom group session."
  );

  return (
    <section id="live" className="py-20 bg-transparent">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-[#0F3D27] to-[#1B5E3C] rounded-3xl p-8 sm:p-12 text-white shadow-xl">
          <div className="max-w-2xl mx-auto text-center">
            <span className="inline-flex items-center gap-2 text-xs font-bold tracking-widest uppercase px-3.5 py-1.5 rounded-full bg-white/15 text-[#E6B84C] mb-5">
              <Video className="w-4 h-4" />
              {t.badge}
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">{t.title}</h2>
            <p className="text-emerald-100 leading-relaxed mb-6">{t.subtitle}</p>
            <p className="text-sm text-emerald-200 mb-8">{t.note}</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-xl mx-auto mb-8">
              <a
                href="tel:+919430027047"
                className="flex items-center justify-center gap-3 px-5 py-4 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/20 transition-colors"
              >
                <Phone className="w-5 h-5 text-[#E6B84C]" />
                <div className="text-left">
                  <div className="text-xs text-emerald-200">{t.phoneLabel}</div>
                  <div className="font-semibold text-white">+91 9430027047</div>
                </div>
              </a>

              <a
                href="mailto:shankarkumar.wellness@gmail.com"
                className="flex items-center justify-center gap-3 px-5 py-4 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/20 transition-colors"
              >
                <Mail className="w-5 h-5 text-[#E6B84C]" />
                <div className="text-left">
                  <div className="text-xs text-emerald-200">{t.emailLabel}</div>
                  <div className="font-semibold text-white text-sm">
                    Email for Link
                  </div>
                </div>
              </a>
            </div>

            <a
              href={`https://wa.me/919430027047?text=${waText}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-[#25D366] hover:bg-[#1FB858] text-white font-semibold transition-colors shadow-md"
            >
              <MessageCircle className="w-5 h-5" />
              {t.cta}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

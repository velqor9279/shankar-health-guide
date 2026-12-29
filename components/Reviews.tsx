"use client";

import { useEffect, useState } from "react";
import { Language } from "@/lib/translations";
import { Star, MessageSquarePlus, Send } from "lucide-react";

interface Review {
  name: string;
  city: string;
  rating: number;
  text: string;
}

const DEFAULT_REVIEWS: Record<Language, Review[]> = {
  hi: [
    {
      name: "राजेश वर्मा",
      city: "लखीसराय",
      rating: 5,
      text: "शंकर जी की सबसे अच्छी बात यह है कि वे जबरदस्ती कोई चीज़ नहीं थोपते। उन्होंने मेरी दिनचर्या देखकर आसान नाश्ते और पानी की आदत पर ध्यान दिलवाया।",
    },
    {
      name: "पूजा देवी",
      city: "सूरजगढ़ा",
      rating: 5,
      text: "व्हाट्सएप पर नियमित फॉलो-अप मिलने से मुझे अनुशासन बनाए रखने में काफी मदद मिली। अब पूरे दिन ऊर्जा बेहतर महसूस होती है।",
    },
    {
      name: "अमित कुमार",
      city: "मुंगेर",
      rating: 5,
      text: "बहुत ही शांत और ईमानदार मार्गदर्शन। दूसरे ज़िले से होने के बावजूद कॉल और व्हाट्सएप पर हमेशा समय से जवाब मिलता है।",
    },
    {
      name: "सुनीता सिन्हा",
      city: "लखीसराय",
      rating: 4,
      text: "सरल हिंदी में सब कुछ समझाते हैं। परिवार के साथ संतुलित खाने की आदतें सुधारने के लिए अच्छा अनुभव रहा।",
    },
  ],
  en: [
    {
      name: "Rajesh Verma",
      city: "Lakhisarai",
      rating: 5,
      text: "The best part about Shankar ji is that he never pushes anything. He looked at my routine first and helped me fix my breakfast and hydration habits.",
    },
    {
      name: "Pooja Devi",
      city: "Surajgarha",
      rating: 5,
      text: "Regular follow-ups on WhatsApp really helped me stay consistent. My daily routine feels much more organized and energetic now.",
    },
    {
      name: "Amit Kumar",
      city: "Munger",
      rating: 5,
      text: "Honest and practical guidance. Even though I live in a nearby district, every question gets a clear, timely reply on WhatsApp.",
    },
    {
      name: "Sunita Sinha",
      city: "Lakhisarai",
      rating: 4,
      text: "Explains everything in simple language. A very supportive experience for improving our family's daily nutrition habits.",
    },
  ],
};

const labels = {
  hi: {
    badge: "ग्राहकों के अनुभव",
    title: "लोग क्या कहते हैं",
    subtitle: "लखीसराय और आस-पास के ज़िलों से लोगों के विचार और अनुभव।",
    formTitle: "अपना अनुभव साझा करें (लॉगिन की ज़रूरत नहीं)",
    nameLabel: "आपका नाम",
    cityLabel: "शहर / ज़िला",
    ratingLabel: "रेटिंग",
    reviewLabel: "आपका अनुभव",
    submitBtn: "रिव्यू जोड़ें",
    successMsg: "धन्यवाद! आपका रिव्यू नीचे जोड़ दिया गया है।",
  },
  en: {
    badge: "Reviews",
    title: "What People Say",
    subtitle:
      "Feedback from people across Lakhisarai and nearby districts. Individual experiences vary.",
    formTitle: "Post a Review (No Login Required)",
    nameLabel: "Your Name",
    cityLabel: "City / District",
    ratingLabel: "Rating",
    reviewLabel: "Your Review",
    submitBtn: "Post Review",
    successMsg: "Thank you! Your review has been added below.",
  },
};

export default function Reviews({ lang }: { lang: Language }) {
  const t = labels[lang];
  const [userReviews, setUserReviews] = useState<Review[]>([]);
  const [name, setName] = useState("");
  const [city, setCity] = useState("");
  const [rating, setRating] = useState(5);
  const [text, setText] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("dad_site_reviews");
      if (saved) setUserReviews(JSON.parse(saved));
    } catch {
      // ignore storage errors
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !text.trim()) return;
    const newReview: Review = {
      name: name.trim(),
      city: city.trim() || (lang === "hi" ? "बिहार" : "Bihar"),
      rating,
      text: text.trim(),
    };
    const updated = [newReview, ...userReviews];
    setUserReviews(updated);
    try {
      localStorage.setItem("dad_site_reviews", JSON.stringify(updated));
    } catch {
      // ignore storage errors
    }
    setName("");
    setCity("");
    setRating(5);
    setText("");
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  const allReviews = [...userReviews, ...DEFAULT_REVIEWS[lang]];

  return (
    <section id="reviews" className="relative py-20 bg-cover bg-center bg-no-repeat" style={{ backgroundImage: "url('/images/reviews-bg.jpg')" }}><div className="absolute inset-0 bg-white/45 pointer-events-none" /><div className="relative z-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-block text-xs font-bold tracking-widest uppercase px-3 py-1 rounded-full bg-emerald-100 text-[#1B5E3C] mb-3">
            {t.badge}
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#1A2421] mb-3">
            {t.title}
          </h2>
          <p className="text-[#4B5B54]">{t.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-14">
          {allReviews.map((review, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl p-7 border border-[#E5E9E4] shadow-sm flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-1 mb-4">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < review.rating
                          ? "fill-[#E6B84C] text-[#E6B84C]"
                          : "text-gray-300"
                      }`}
                    />
                  ))}
                </div>
                <p className="text-[#1A2421] leading-relaxed mb-5">
                  &ldquo;{review.text}&rdquo;
                </p>
              </div>
              <div className="text-sm">
                <span className="font-bold text-[#1A2421]">{review.name}</span>
                <span className="text-[#4B5B54]"> • {review.city}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="max-w-2xl mx-auto bg-white rounded-3xl p-7 sm:p-9 border border-[#E5E9E4] shadow-sm">
          <div className="flex items-center gap-2.5 mb-6">
            <MessageSquarePlus className="w-6 h-6 text-[#1B5E3C]" />
            <h3 className="text-xl font-bold text-[#1A2421]">{t.formTitle}</h3>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t.nameLabel}
                className="w-full px-4 py-3 rounded-xl border border-[#CBD5CF] focus:outline-none focus:ring-2 focus:ring-[#1B5E3C] text-[#1A2421]"
              />
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder={t.cityLabel}
                className="w-full px-4 py-3 rounded-xl border border-[#CBD5CF] focus:outline-none focus:ring-2 focus:ring-[#1B5E3C] text-[#1A2421]"
              />
            </div>

            <div className="flex items-center gap-3">
              <span className="text-sm font-semibold text-[#1A2421]">
                {t.ratingLabel}:
              </span>
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => setRating(num)}
                    className="p-1 cursor-pointer"
                    aria-label={`${num} stars`}
                  >
                    <Star
                      className={`w-6 h-6 transition-colors ${
                        num <= rating
                          ? "fill-[#E6B84C] text-[#E6B84C]"
                          : "text-gray-300"
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            <textarea
              required
              rows={3}
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder={t.reviewLabel}
              className="w-full px-4 py-3 rounded-xl border border-[#CBD5CF] focus:outline-none focus:ring-2 focus:ring-[#1B5E3C] text-[#1A2421]"
            />

            <button
              type="submit"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 rounded-xl bg-[#1B5E3C] hover:bg-[#14472D] text-white font-semibold transition-colors cursor-pointer"
            >
              <Send className="w-4 h-4" />
              {t.submitBtn}
            </button>

            {submitted && (
              <p className="text-sm font-medium text-emerald-700">
                {t.successMsg}
              </p>
            )}
          </form>
        </div>
      </div>
      </div>
    </section>
  );
}

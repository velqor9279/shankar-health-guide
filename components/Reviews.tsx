"use client";

import { useState } from "react";
import { Star, Quote, CheckCircle2 } from "lucide-react";

type Review = {
  id: string;
  name: string;
  city: string;
  rating: number;
  text: string;
  date: string;
};

// Replace placeholder names & quotes with verified, approved customer reviews
const INITIAL_REVIEWS: Review[] = [
  {
    id: "1",
    name: "Rajesh K.",
    city: "Gaya",
    rating: 5,
    text: "शंकर जी की सलाह से मेरा डेली रूटीन और खान-पान काफी बेहतर हुआ है। WhatsApp पर लगातार सपोर्ट मिलता रहता है।",
    date: "Dec 2026",
  },
  {
    id: "2",
    name: "Priya S.",
    city: "Gaya",
    rating: 5,
    text: "बहुत ही साफ़ और सिंपल तरीके से गाइड करते हैं। बिना किसी दबाव के सही लाइफस्टाइल अपनाने में काफी मदद मिली।",
    date: "Dec 2026",
  },
  {
    id: "3",
    name: "Amit V.",
    city: "Lakhisarai",
    rating: 4,
    text: "अच्छा सपोर्ट और प्रैक्टिकल टिप्स मिलती हैं। लोकल में ऐसे आसान हिंदी गाइडेंस के लिए बढ़िया है।",
    date: "Nov 2026",
  },
  {
    id: "4",
    name: "Sunita D.",
    city: "Munger",
    rating: 4,
    text: "ऑनलाइन बातचीत और ज़ूम सेशन से घर बैठे ही हेल्दी हैबिट्स सीखने को मिल रही हैं।",
    date: "Nov 2026",
  },
];

export default function Reviews({ lang = "hi" }: { lang?: "hi" | "en" }) {
  const isHi = lang === "hi";
  const [reviews, setReviews] = useState<Review[]>(INITIAL_REVIEWS);
  const [name, setName] = useState("");
  const [city, setCity] = useState("");
  const [rating, setRating] = useState<number>(5);
  const [hoverRating, setHoverRating] = useState<number>(0);
  const [text, setText] = useState("");
  const [consent, setConsent] = useState(true);
  const [honeypot, setHoneypot] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (honeypot) return;

    if (!name.trim() || !city.trim() || !text.trim()) {
      setError(
        isHi
          ? "कृपया नाम, शहर और अपना अनुभव लिखें।"
          : "Please fill in your name, city, and review."
      );
      return;
    }
    if (rating < 1 || rating > 5) {
      setError(isHi ? "कृपया स्टार रेटिंग चुनें।" : "Please select a star rating.");
      return;
    }
    if (!consent) {
      setError(
        isHi
          ? "कृपया रिव्यू शेयर करने की सहमति दें।"
          : "Please agree to publish your review."
      );
      return;
    }

    const newReview: Review = {
      id: Date.now().toString(),
      name: name.trim(),
      city: city.trim(),
      rating,
      text: text.trim(),
      date: new Date().toLocaleDateString("en-IN", {
        month: "short",
        year: "numeric",
      }),
    };

    setReviews((prev) => [newReview, ...prev]);
    setName("");
    setCity("");
    setText("");
    setRating(5);
    setError("");
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section
      id="reviews"
      className="scroll-mt-24 py-16 md:py-24 bg-[#F5F7F5] px-4 sm:px-6"
    >
      <div className="max-w-[1200px] mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-[#0B3028] mb-3">
            {isHi ? "लोगों का अनुभव" : "What Our Community Says"}
          </h2>
          <p className="text-[#263B34]/80 max-w-2xl mx-auto text-base sm:text-lg">
            {isHi
              ? "गया, लखीसराय, मुंगेर और आस-पास के लोगों के रियल फीडबैक।"
              : "Feedback from people across Gaya, Lakhisarai, Munger, and nearby districts."}
          </p>
        </div>

        {/* Review Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-14">
          {reviews.map((rev) => (
            <div
              key={rev.id}
              className="bg-white rounded-2xl p-6 shadow-sm border border-[#075B43]/10 flex flex-col justify-between hover:shadow-md transition-shadow"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className={`w-4 h-4 ${
                          star <= rev.rating
                            ? "fill-amber-400 text-amber-400"
                            : "text-gray-300"
                        }`}
                      />
                    ))}
                  </div>
                  <Quote className="w-5 h-5 text-[#075B43]/20" />
                </div>
                <p className="text-[#263B34] text-sm leading-relaxed mb-4">
                  "{rev.text}"
                </p>
              </div>
              <div className="pt-3 border-t border-gray-100 flex items-center justify-between text-xs">
                <div>
                  <p className="font-semibold text-[#0B3028]">{rev.name}</p>
                  <p className="text-[#263B34]/60">{rev.city}</p>
                </div>
                <span className="text-[#263B34]/50">{rev.date}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Submit Review Form */}
        <div className="max-w-xl mx-auto bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-[#075B43]/10">
          <h3 className="text-xl font-bold text-[#0B3028] mb-2">
            {isHi ? "अपना अनुभव शेयर करें" : "Share Your Experience"}
          </h3>
          <p className="text-sm text-[#263B34]/70 mb-6">
            {isHi
              ? "अगर आपको शंकर जी की गाइडेंस से मदद मिली हो, तो अपना फीडबैक ज़रूर लिखें।"
              : "Let others know how the wellness guidance worked for you."}
          </p>

          {submitted && (
            <div className="mb-5 p-4 rounded-xl bg-[#E9F5EE] text-[#075B43] flex items-center gap-2 text-sm font-medium">
              <CheckCircle2 className="w-5 h-5 shrink-0" />
              {isHi
                ? "धन्यवाद! आपका रिव्यू जोड़ दिया गया है।"
                : "Thank you! Your review has been added."}
            </div>
          )}

          {error && (
            <div className="mb-4 p-3 rounded-xl bg-red-50 text-red-700 text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Honeypot */}
            <input
              type="text"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
              className="hidden"
              tabIndex={-1}
              autoComplete="off"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-[#263B34] mb-1">
                  {isHi ? "आपका नाम *" : "Your Name *"}
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={isHi ? "जैसे: अमित कुमार" : "e.g. Amit Kumar"}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#075B43]/30 focus:border-[#075B43]"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#263B34] mb-1">
                  {isHi ? "शहर / ज़िला *" : "City / District *"}
                </label>
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder={isHi ? "जैसे: गया" : "e.g. Gaya"}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#075B43]/30 focus:border-[#075B43]"
                />
              </div>
            </div>

            {/* Interactive Star Rating */}
            <div>
              <label className="block text-sm font-medium text-[#263B34] mb-2">
                {isHi ? "रेटिंग चुनें *" : "Your Rating *"}
              </label>
              <div className="flex items-center gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    aria-label={`Rate ${star} stars`}
                    onClick={() => setRating(star)}
                    onMouseEnter={() => setHoverRating(star)}
                    onMouseLeave={() => setHoverRating(0)}
                    className="p-1 focus:outline-none transition-transform active:scale-90"
                  >
                    <Star
                      className={`w-8 h-8 transition-colors ${
                        star <= (hoverRating || rating)
                          ? "fill-amber-400 text-amber-400"
                          : "fill-transparent text-gray-300"
                      }`}
                    />
                  </button>
                ))}
                <span className="ml-2 text-sm font-medium text-[#075B43]">
                  {rating}/5
                </span>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-[#263B34] mb-1">
                {isHi ? "आपका अनुभव *" : "Your Review *"}
              </label>
              <textarea
                rows={3}
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder={
                  isHi
                    ? "अपना छोटा सा अनुभव यहाँ लिखें..."
                    : "Write a few words about your experience..."
                }
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#075B43]/30 focus:border-[#075B43]"
              />
            </div>

            <label className="flex items-start gap-2 text-xs text-[#263B34]/80 cursor-pointer">
              <input
                type="checkbox"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                className="mt-0.5 accent-[#075B43]"
              />
              <span>
                {isHi
                  ? "मैं अपना रिव्यू इस वेबसाइट पर दिखाने की अनुमति देता/देती हूँ।"
                  : "I agree to have my review displayed on this website."}
              </span>
            </label>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-[#075B43] hover:bg-[#0B3028] text-white font-semibold transition-colors"
            >
              {isHi ? "रिव्यू पोस्ट करें" : "Post Review"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

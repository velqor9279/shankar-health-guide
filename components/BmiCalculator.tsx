"use client";

import { useState } from "react";
import { Language } from "@/lib/translations";
import { Calculator, MessageCircle } from "lucide-react";

const content = {
  hi: {
    badge: "BMI कैलकुलेटर",
    title: "अपना BMI (बॉडी मास इंडेक्स) जानें",
    subtitle:
      "अपना वज़न और लंबाई डालकर तुरंत देखें कि आपका वज़न सामान्य, कम या अधिक श्रेणी में है।",
    weightLabel: "वज़न (किलोग्राम में)",
    weightPlaceholder: "जैसे: 65",
    heightLabel: "लंबाई (सेंटीमीटर में)",
    heightPlaceholder: "जैसे: 170",
    calcBtn: "BMI कैलकुलेट करें",
    resultLabel: "आपका BMI स्कोर",
    underweight: "कम वज़न (Underweight)",
    normal: "सामान्य और स्वस्थ (Normal)",
    overweight: "अधिक वज़न (Overweight)",
    obese: "मोटापा श्रेणी (Obese)",
    adviceUnder:
      "स्वस्थ तरीके से वज़न और ताकत बढ़ाने के लिए संतुलित पोषण और कैलोरी परामर्श उपयोगी हो सकता है।",
    adviceNormal:
      "बढ़िया! आप सामान्य श्रेणी में हैं। इस संतुलन और रोज़ की ऊर्जा को बनाए रखने पर ध्यान दें।",
    adviceOver:
      "स्वस्थ जीवनशैली, संतुलित नाश्ते और सही दिनचर्या से वज़न को धीरे-धीरे संतुलित किया जा सकता है।",
    adviceObese:
      "एक व्यावहारिक और व्यक्तिगत पोषण योजना से आप सुरक्षित रूप से शुरुआत कर सकते हैं।",
    cta: "इस रिपोर्ट पर व्हाट्सएप पर सलाह लें",
    disclaimer:
      "नोट: BMI केवल एक सामान्य संकेतक है, यह कोई चिकित्सकीय निदान नहीं है।",
  },
  en: {
    badge: "BMI Calculator",
    title: "Check Your Body Mass Index (BMI)",
    subtitle:
      "Enter your weight and height to instantly see whether you fall into the underweight, normal, or overweight range.",
    weightLabel: "Weight (in kg)",
    weightPlaceholder: "e.g. 65",
    heightLabel: "Height (in cm)",
    heightPlaceholder: "e.g. 170",
    calcBtn: "Calculate BMI",
    resultLabel: "Your BMI Score",
    underweight: "Underweight",
    normal: "Normal / Healthy Weight",
    overweight: "Overweight",
    obese: "Obese Range",
    adviceUnder:
      "A balanced nutrition and routine plan can help you work toward healthy weight gain and daily strength.",
    adviceNormal:
      "Great job! You are in the normal range. Focus on maintaining your energy and healthy daily habits.",
    adviceOver:
      "With balanced meals and consistent daily habits, you can work steadily toward a healthier weight.",
    adviceObese:
      "Starting with a simple, personalized nutrition routine can help you take steady, sustainable steps.",
    cta: "Discuss This Result on WhatsApp",
    disclaimer:
      "Note: BMI is a general screening indicator and not a medical diagnosis.",
  },
};

export default function BmiCalculator({ lang }: { lang: Language }) {
  const t = content[lang];
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [bmi, setBmi] = useState<number | null>(null);

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    const w = parseFloat(weight);
    const h = parseFloat(height);
    if (!w || !h || w <= 0 || h <= 0) return;
    const hMeters = h / 100;
    setBmi(parseFloat((w / (hMeters * hMeters)).toFixed(1)));
  };

  let status = "";
  let advice = "";
  let badgeClass = "";

  if (bmi !== null) {
    if (bmi < 18.5) {
      status = t.underweight;
      advice = t.adviceUnder;
      badgeClass = "bg-blue-100 text-blue-800 border-blue-200";
    } else if (bmi < 25) {
      status = t.normal;
      advice = t.adviceNormal;
      badgeClass = "bg-emerald-100 text-emerald-800 border-emerald-200";
    } else if (bmi < 30) {
      status = t.overweight;
      advice = t.adviceOver;
      badgeClass = "bg-amber-100 text-amber-800 border-amber-200";
    } else {
      status = t.obese;
      advice = t.adviceObese;
      badgeClass = "bg-rose-100 text-rose-800 border-rose-200";
    }
  }

  const waMessage = encodeURIComponent(
    lang === "hi"
      ? `नमस्ते, मैंने वेबसाइट पर अपना BMI चेक किया। मेरा वज़न ${weight} kg, लंबाई ${height} cm और BMI ${bmi} (${status}) आया है। मुझे सही सलाह चाहिए।`
      : `Hello, I checked my BMI on your website. My weight is ${weight} kg, height is ${height} cm, and my BMI is ${bmi} (${status}). I would like free guidance.`
  );

  return (
    <section id="bmi" className="py-20 bg-transparent">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="inline-block text-xs font-bold tracking-widest uppercase px-3 py-1 rounded-full bg-white text-[#1B5E3C] mb-3 shadow-sm">
            {t.badge}
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#1A2421] mb-3">
            {t.title}
          </h2>
          <p className="text-[#4B5B54]">{t.subtitle}</p>
        </div>

        <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-sm border border-[#E5E9E4]">
          <form
            onSubmit={handleCalculate}
            className="grid grid-cols-1 sm:grid-cols-2 gap-6"
          >
            <div>
              <label className="block text-sm font-semibold text-[#1A2421] mb-2">
                {t.weightLabel}
              </label>
              <input
                type="number"
                step="0.1"
                min="20"
                max="250"
                required
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                placeholder={t.weightPlaceholder}
                className="w-full px-4 py-3 rounded-xl border border-[#CBD5CF] focus:outline-none focus:ring-2 focus:ring-[#1B5E3C] text-[#1A2421]"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-[#1A2421] mb-2">
                {t.heightLabel}
              </label>
              <input
                type="number"
                step="0.1"
                min="100"
                max="230"
                required
                value={height}
                onChange={(e) => setHeight(e.target.value)}
                placeholder={t.heightPlaceholder}
                className="w-full px-4 py-3 rounded-xl border border-[#CBD5CF] focus:outline-none focus:ring-2 focus:ring-[#1B5E3C] text-[#1A2421]"
              />
            </div>

            <div className="sm:col-span-2">
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-[#1B5E3C] hover:bg-[#14472D] text-white font-semibold transition-colors shadow-sm cursor-pointer"
              >
                <Calculator className="w-5 h-5" />
                {t.calcBtn}
              </button>
            </div>
          </form>

          {bmi !== null && (
            <div className="mt-8 pt-8 border-t border-[#E5E9E4] text-center">
              <p className="text-sm text-[#4B5B54] mb-1">{t.resultLabel}</p>
              <div className="text-5xl font-extrabold text-[#1A2421] mb-3">
                {bmi}
              </div>
              <span
                className={`inline-block px-4 py-1.5 rounded-full text-sm font-bold border mb-4 ${badgeClass}`}
              >
                {status}
              </span>
              <p className="text-[#4B5B54] max-w-xl mx-auto mb-6 leading-relaxed">
                {advice}
              </p>
              <a
                href={`https://wa.me/919430027047?text=${waMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#25D366] hover:bg-[#1FB858] text-white font-semibold transition-colors shadow-sm"
              >
                <MessageCircle className="w-5 h-5" />
                {t.cta}
              </a>
            </div>
          )}

          <p className="text-xs text-center text-[#6B7A73] mt-6">
            {t.disclaimer}
          </p>
        </div>
      </div>
    </section>
  );
}

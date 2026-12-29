export type Language = 'en' | 'hi';

export const translations = {
  en: {
    nav: {
      home: "Home",
      about: "About",
      programs: "Programs",
      howItWorks: "How It Works",
      bmi: "BMI Calculator",
      reviews: "Reviews",
      faq: "FAQ",
      contact: "Contact",
    },
    hero: {
      headline: "A Healthier Lifestyle Starts With the Right Guidance.",
      description: "Personalized nutrition and wellness guidance designed around your lifestyle, daily routine and goals. Get consistent support from Shankar Kumar, serving Gaya, Lakhisarai and nearby districts.",
      ctaPrimary: "Book a Free Consultation",
      ctaSecondary: "Explore Wellness Programs",
    },
    about: {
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
    programs: {
      title: "Wellness Programs",
      items: [
        { title: "Healthy Weight Management", desc: "Balanced approach to your goals." },
        { title: "Balanced Nutrition", desc: "Nutritional guidance for daily needs." },
        { title: "Active Lifestyle", desc: "Support for an energetic life." },
        { title: "Family Wellness", desc: "Health guidance for the whole family." },
      ],
      whatsapp: "WhatsApp"
    },
    bmi: {
      title: "BMI Calculator",
      weight: "Weight (kg)",
      height: "Height (cm)",
      calculate: "Calculate",
      result: "Your BMI",
      category: "Category",
      disclaimer: "BMI is a general screening indicator and is not a medical diagnosis. Adult BMI categories should not be used for children and teenagers.",
      categories: {
        underweight: "Underweight",
        normal: "Normal weight",
        overweight: "Overweight",
        obese: "Obese"
      }
    },
    steps: {
      title: "How It Works",
      items: [
        { title: "Share Your Goals" },
        { title: "Discuss Your Needs" },
        { title: "Receive Ongoing Guidance" },
      ]
    },
    liveSessions: {
      title: "Join Our Live Wellness Community",
      whatsapp: "Contact on WhatsApp",
      email: "Email for Information",
      requestLink: "Request Session Link"
    },
    reviews: {
      title: "What Our Community Says",
      empty: "No approved reviews yet. Share your experience!",
      submitTitle: "Submit Your Review",
      name: "Name",
      city: "City/District",
      rating: "Rating",
      review: "Review",
      consent: "I consent to publishing this review.",
      submit: "Submit Review",
      submitting: "Submitted for review before publishing",
      success: "Thank you! Your review is submitted for moderation."
    },
    contactForm: {
      title: "Let's Talk About Your Wellness Goals",
      name: "Full Name",
      mobile: "Mobile Number",
      goal: "Wellness Goal",
      method: "Preferred Consultation Method",
      methods: {
        whatsapp: "WhatsApp",
        phone: "Phone Call",
        inPerson: "In-Person"
      },
      message: "Message (Optional)",
      consent: "I agree to the Privacy Policy",
      submit: "Submit",
      submitting: "Submitting...",
      success: "Consultation request sent successfully!"
    },
    contactSection: {
      title: "Get in Touch",
      subtitle: "Ready to start your wellness journey? Reach out to me directly.",
      serving: "Serving"
    },
    faq: {
      title: "Frequently Asked Questions",
      items: [
        { q: "Who is Shankar Kumar?", a: "Shankar Kumar is an independent Herbalife Supervisor dedicated to providing personalized wellness guidance." },
        { q: "What kind of wellness guidance is available?", a: "Guidance includes personalized nutrition plans, weight management support, and lifestyle coaching." },
        { q: "Are consultations free?", a: "Initial consultations are generally free to discuss your goals and how we can support you." },
        { q: "Are online consultations available?", a: "Yes, we provide consultations via WhatsApp, phone calls, and Zoom." },
        { q: "Is Hindi-language support available?", a: "Yes, we provide full support in both Hindi and English." },
        { q: "How can I join live Zoom sessions?", a: "Contact us on WhatsApp to receive the link for our next community session." },
        { q: "Are Herbalife products compulsory?", a: "No, while we recommend them as part of a balanced plan, guidance focuses on overall lifestyle and nutrition." },
        { q: "How does the follow-up process work?", a: "We maintain regular contact to track progress and adjust your plan as needed." },
        { q: "Can people outside Gaya and Lakhisarai contact you?", a: "Absolutely, we provide online guidance to anyone interested in improving their wellness." },
        { q: "Do you provide medical treatment?", a: "No, we provide wellness and nutrition guidance only. We do not provide medical diagnosis or treatment." }
      ]
    },
    footer: {
      privacy: "Privacy Policy",
      terms: "Terms",
      disclaimer: "Health Disclaimer",
      copyright: "All rights reserved.",
      note: "Independent wellness guidance, not a medical clinic."
    },
    waGreeting: "Hello! I am interested in your wellness services."
  },
  hi: {
    nav: {
      home: "होम",
      about: "मेरे बारे में",
      programs: "प्रोग्राम्स",
      howItWorks: "यह कैसे काम करता है",
      bmi: "BMI कैलकुलेटर",
      reviews: "लोगों की राय",
      faq: "सवाल-जवाब",
      contact: "संपर्क करें",
    },
    hero: {
      headline: "सही गाइडेंस से ही एक हेल्दी लाइफस्टाइल की शुरुआत होती है।",
      description: "आपकी लाइफस्टाइल, डेली रूटीन और गोल के हिसाब से पर्सनल डाइट और वेलनेस गाइडेंस। गया, लखीसराय और आस-पास के इलाकों में शंकर कुमार से लगातार सपोर्ट पाएं।",
      ctaPrimary: "फ्री सलाह के लिए बुक करें",
      ctaSecondary: "वेलनेस प्रोग्राम देखें",
    },
    about: {
      badge: "मेरे बारे में",
      title: "अपने वेलनेस गाइड से मिलें",
      intro: "शंकर कुमार एक हर्बलाइफ सुपरवाइज़र हैं जो आपको पर्सनल डाइट और वेलनेस गाइडेंस देने के लिए हमेशा तैयार हैं। गया, लखीसराय और बिहार के आस-पास के जिलों में, वे आपके गोल के हिसाब से डेली रूटीन बदलने में मदद करते हैं ताकि आपका भविष्य हेल्दी रहे।",
      points: [
        { title: "पर्सनल वेलनेस गाइडेंस", desc: "आपकी लाइफस्टाइल और गोल के हिसाब से खास प्लान।" },
        { title: "लगातार सपोर्ट", desc: "आपको सही ट्रैक पर रखने के लिए रेगुलर गाइडेंस।" },
        { title: "गोल के हिसाब से लाइफस्टाइल", desc: "लंबे समय तक अच्छे रिज़ल्ट के लिए हेल्दी आदतें।" },
        { title: "साफ़ और सही गाइडेंस", desc: "हेल्थ और वेलनेस की हर सलाह में पूरी सच्चाई।" },
      ]
    },
    programs: {
      title: "वेलनेस प्रोग्राम",
      items: [
        { title: "वज़न कंट्रोल", desc: "आपके गोल के हिसाब से सही तरीका।" },
        { title: "सही खान-पान", desc: "रोज़ की ज़रूरतों के लिए पोषण की सलाह।" },
        { title: "एक्टिव लाइफस्टाइल", desc: "एनर्जी से भरी लाइफ के लिए सपोर्ट।" },
        { title: "फैमिली वेलनेस", desc: "पूरे परिवार की सेहत के लिए गाइडेंस।" },
      ],
      whatsapp: "व्हाट्सएप"
    },
    bmi: {
      title: "BMI कैलकुलेटर",
      weight: "वज़न (किलोग्राम)",
      height: "लंबाई (सेंटीमीटर)",
      calculate: "चेक करें",
      result: "आपका BMI",
      category: "कैटेगरी",
      disclaimer: "BMI सिर्फ एक अंदाज़ा है, यह कोई मेडिकल रिपोर्ट नहीं है। बड़ों का BMI स्केल बच्चों और किशोरों के लिए नहीं है।",
      categories: {
        underweight: "कम वज़न",
        normal: "सही वज़न",
        overweight: "ज़्यादा वज़न",
        obese: "मोटापा"
      }
    },
    steps: {
      title: "यह कैसे काम करता है",
      items: [
        { title: "अपने गोल बताएं" },
        { title: "अपनी ज़रूरतों पर बात करें" },
        { title: "लगातार गाइडेंस पाएं" },
      ]
    },
    liveSessions: {
      title: "हमारे लाइव वेलनेस ग्रुप से जुड़ें",
      whatsapp: "व्हाट्सएप पर बात करें",
      email: "जानकारी के लिए ईमेल करें",
      requestLink: "सेशन लिंक मांगें"
    },
    reviews: {
      title: "हमारे ग्रुप के लोग क्या कहते हैं",
      empty: "अभी कोई रिव्यू नहीं है। अपना अनुभव बताएं!",
      submitTitle: "अपना रिव्यू दें",
      name: "नाम",
      city: "शहर/जिला",
      rating: "रेटिंग",
      review: "रिव्यू",
      consent: "मैं यह रिव्यू पब्लिश करने की इजाज़त देता हूँ।",
      submit: "रिव्यू भेजें",
      submitting: "पब्लिश करने से पहले रिव्यू किया जा रहा है",
      success: "शुक्रिया! आपका रिव्यू भेज दिया गया है।"
    },
    contactForm: {
      title: "आइए आपके वेलनेस गोल पर बात करते हैं",
      name: "पूरा नाम",
      mobile: "मोबाइल नंबर",
      goal: "आपका गोल",
      method: "बातचीत का तरीका",
      methods: {
        whatsapp: "व्हाट्सएप",
        phone: "फ़ोन कॉल",
        inPerson: "मिलकर बात करें"
      },
      message: "कुछ और कहना चाहें (वैकल्पिक)",
      consent: "मैं प्राइवेसी पॉलिसी से सहमत हूँ",
      submit: "भेजें",
      submitting: "भेजा जा रहा है...",
      success: "परामर्श के लिए आपकी रिक्वेस्ट मिल गई है!"
    },
    contactSection: {
      title: "संपर्क करें",
      subtitle: "अपनी वेलनेस जर्नी शुरू करने के लिए तैयार हैं? सीधे मुझसे बात करें।",
      serving: "सेवा क्षेत्र"
    },
    faq: {
      title: "अक्सर पूछे जाने वाले सवाल",
      items: [
        { q: "शंकर कुमार कौन हैं?", a: "शंकर कुमार एक स्वतंत्र हर्बलाइफ सुपरवाइज़र हैं जो आपको पर्सनल वेलनेस गाइडेंस देने में मदद करते हैं।" },
        { q: "किस तरह की वेलनेस गाइडेंस मिलेगी?", a: "इसमें पर्सनल डाइट प्लान, वज़न कंट्रोल करने में मदद और लाइफस्टाइल कोचिंग शामिल है।" },
        { q: "क्या सलाह लेना फ्री है?", a: "शुरुआत में आपके गोल और मदद पर चर्चा करने के लिए बातचीत आम तौर पर फ्री होती है।" },
        { q: "क्या ऑनलाइन सलाह ले सकते हैं?", a: "हाँ, हम व्हाट्सएप, फ़ोन कॉल और ज़ूम के ज़रिए गाइडेंस देते हैं।" },
        { q: "क्या हिंदी में सपोर्ट मिलेगा?", a: "हाँ, हम हिंदी और इंग्लिश दोनों में पूरी मदद करते हैं।" },
        { q: "मैं लाइव ज़ूम सेशन में कैसे जुड़ूँ?", a: "अगले ग्रुप सेशन का लिंक पाने के लिए हमें व्हाट्सएप पर मैसेज करें।" },
        { q: "क्या हर्बलाइफ प्रोडक्ट्स लेना ज़रूरी है?", a: "नहीं, हम इन्हें एक बैलेंस्ड प्लान के लिए बताते ज़रूर हैं, लेकिन हमारा ज़ोर आपकी लाइफस्टाइल और खान-पान सुधारने पर रहता है।" },
        { q: "फॉलो-अप कैसे होता है?", a: "हम लगातार आपके टच में रहते हैं ताकि आपकी प्रोग्रेस देख सकें और ज़रूरत पड़ने पर प्लान बदल सकें।" },
        { q: "क्या गया और लखीसराय के बाहर के लोग भी जुड़ सकते हैं?", a: "बिलकुल, जो भी अपनी सेहत सुधारना चाहता है, हम उन्हें ऑनलाइन गाइडेंस देते हैं।" },
        { q: "क्या आप इलाज करते हैं?", a: "नहीं, हम सिर्फ वेलनेस और डाइट की सलाह देते हैं। हम कोई मेडिकल इलाज या चेकअप नहीं करते।" }
      ]
    },
    footer: {
      privacy: "प्राइवेसी पॉलिसी",
      terms: "शर्तें",
      disclaimer: "डिस्क्लेमर",
      copyright: "सभी अधिकार सुरक्षित।",
      note: "स्वतंत्र वेलनेस गाइडेंस, यह कोई डॉक्टर का क्लिनिक नहीं है।"
    },
    waGreeting: "नमस्ते! मैं आपकी वेलनेस सर्विस के बारे में जानना चाहता हूँ।"
  },
};

export type Translation = typeof translations.en;

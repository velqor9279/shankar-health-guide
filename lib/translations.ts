export type Language = 'hi' | 'en';

export const translations = {
  hi: {
    nav: {
      name: "शंकर कुमार",
      toggle: "हिंदी | EN",
      cta: "व्हाट्सएप",
      links: {
        programs: "प्रोग्राम",
        process: "प्रक्रिया",
        faq: "सवाल-जवाब",
        contact: "संपर्क"
      }
    },
    hero: {
      badge: "सक्रिय हर्बलाइफ सुपरवाइज़र",
      vp: "1,000+ मासिक वॉल्यूम पॉइंट्स",
      headline: "व्यक्तिगत पोषण और बेहतर जीवनशैली की ओर आपका पहला कदम",
      subheadline: "गया, लखीसराय और आस-पास के ज़िलों में, स्वस्थ वजन प्रबंधन और ऊर्जा बढ़ाने के लिए विशेषज्ञ मार्गदर्शन।",
      ctaPrimary: "मुफ़्त व्हाट्सएप परामर्श",
      ctaSecondary: "प्रोग्राम देखें",
      stats: {
        vp: "1,000+ VP/माह",
        reg: "FSSAI पंजीकृत",
        coach: "सीधा मार्गदर्शन"
      }
    },
    trust: {
      items: [
        { title: "FSSAI पंजीकृत", desc: "Reg. No: 20426171000447" },
        { title: "सक्रिय सुपरवाइज़र", desc: "हर्बलाइफ इंडिपेंडेंट" },
        { title: "भरोसेमंद मार्गदर्शन", desc: "1,000+ मासिक पॉइंट्स" }
      ]
    },
    quotes: [
      { text: "पोषण केवल वजन कम करना नहीं है, बल्कि शरीर को सही ऊर्जा देना है।", author: "स्वस्थ जीवनशैली" },
      { text: "आपकी आज की छोटी आदतें आपके कल के बड़े परिणाम तय करती हैं।", author: "निरंतरता" },
      { text: "एक स्वस्थ परिवार की शुरुआत एक जागरूक फैसले से होती है।", author: "पारिवारिक वेलनेस" }
    ],
    programs: {
      title: "हमारे वेलनेस प्रोग्राम",
      cta: "व्हाट्सएप पर चैट करें",
      cards: [
        {
          title: "स्वस्थ वजन प्रबंधन",
          desc: "वैज्ञानिक तरीकों से वजन घटाने या बढ़ाने में मदद।",
          highlights: ["व्यक्तिगत डाइट प्लान", "साप्ताहिक प्रगति ट्रैकिंग", "आसान जीवनशैली बदलाव"]
        },
        {
          title: "ऊर्जावान जीवनशैली",
          desc: "दिनभर ऊर्जावान रहने के लिए आहार और आदतों में बदलाव।",
          highlights: ["ऊर्जा स्तर में सुधार", "बेहतर नींद के टिप्स", "सक्रिय दिनचर्या"]
        },
        {
          title: "संतुलित आहार",
          desc: "स्वस्थ और पौष्टिक आहार के लिए सही मार्गदर्शन।",
          highlights: ["पोषक तत्वों से भरपूर", "बनाने में आसान", "मेटाबॉलिज्म में सुधार"]
        },
        {
          title: "पारिवारिक वेलनेस",
          desc: "पूरे परिवार के पोषण और सेहत की देखभाल।",
          highlights: ["बच्चों के लिए पोषण", "बुजुर्गों की सेहत", "सामूहिक स्वास्थ्य लक्ष्य"]
        }
      ]
    },
    steps: {
      title: "हमारी प्रक्रिया",
      items: [
        { num: "01", title: "व्हाट्सएप संदेश", desc: "अपनी सेहत के लक्ष्यों के साथ हमें संदेश भेजें।" },
        { num: "02", title: "मुफ़्त परामर्श", desc: "हम आपकी जरूरतों को समझने के लिए बात करेंगे।" },
        { num: "03", title: "पोषण योजना", desc: "आपके लिए विशेष डाइट और रूटीन चार्ट तैयार होगा।" }
      ]
    },
    faq: {
      title: "अक्सर पूछे जाने वाले सवाल",
      items: [
        { q: "क्या हर्बलाइफ उत्पाद सुरक्षित हैं?", a: "हाँ, हर्बलाइफ उत्पाद उच्च गुणवत्ता वाले पोषक तत्वों से बने होते हैं और दुनिया भर में लाखों लोगों द्वारा उपयोग किए जाते हैं।" },
        { q: "परिणाम दिखने में कितना समय लगता है?", a: "परिणाम व्यक्ति की वर्तमान स्थिति और लक्ष्यों के प्रति उनकी प्रतिबद्धता पर निर्भर करते हैं।" },
        { q: "क्या मुझे कोई विशेष व्यायाम करना होगा?", a: "हम एक सक्रिय जीवनशैली की सलाह देते हैं, जिसमें सरल व्यायाम शामिल हो सकते हैं।" },
        { q: "परामर्श शुल्क क्या है?", a: "व्हाट्सएप पर प्रारंभिक परामर्श पूरी तरह से मुफ़्त है।" },
        { q: "क्या मैं घर बैठे शुरुआत कर सकता हूँ?", a: "हाँ, हमारी अधिकांश सेवाएं ऑनलाइन और व्हाट्सएप के माध्यम से उपलब्ध हैं।" }
      ]
    },
    areas: {
      title: "सेवा क्षेत्र",
      desc: "लखीसराय (सहूर, सूरजगढ़ा) में व्यक्तिगत मार्गदर्शन और बिहार के अन्य जिलों में व्हाट्सएप/कॉल द्वारा सेवा उपलब्ध।"
    },
    contact: {
      title: "मुफ़्त परामर्श शुरू करें",
      name: "आपका पूरा नाम",
      city: "शहर या ज़िला",
      goal: "अपना लक्ष्य चुनें",
      msg: "संदेश (वैकल्पिक)",
      submit: "व्हाट्सएप पर भेजें",
      validation: "कृपया नाम और शहर भरें"
    },
    footer: {
      disclaimer: "स्वतंत्र हर्बलाइफ वितरक / सुपरवाइज़र। परिणाम अलग-अलग हो सकते हैं। उत्पाद और कोचिंग किसी भी बीमारी के निदान, उपचार, इलाज या रोकथाम के उद्देश्य से नहीं हैं।",
      address: "ग्राम-सहूर, थाना-सूरजगढ़ा, पोस्ट-सहूर, लखीसराय, बिहार - 811310",
      fssai: "FSSAI पंजीकरण संख्या: 20426171000447 (Direct Seller, मान्य: 19-12-2031)"
    },
    waGreeting: "नमस्ते शंकर जी, मुझे वेलनेस कोचिंग के बारे में जानकारी चाहिए।"
  },
  en: {
    nav: {
      name: "Shankar Kumar",
      toggle: "हिंदी | EN",
      cta: "WhatsApp",
      links: {
        programs: "Programs",
        process: "Process",
        faq: "FAQ",
        contact: "Contact"
      }
    },
    hero: {
      badge: "Active Herbalife Supervisor",
      vp: "1,000+ Monthly Volume Points",
      headline: "Your First Step Toward Personalized Nutrition and a Better Lifestyle",
      subheadline: "Expert guidance for healthy weight management and daily energy in Gaya, Lakhisarai, and nearby districts.",
      ctaPrimary: "Free WhatsApp Consultation",
      ctaSecondary: "View Programs",
      stats: {
        vp: "1,000+ VP/mo",
        reg: "FSSAI Registered",
        coach: "Direct Guidance"
      }
    },
    trust: {
      items: [
        { title: "FSSAI Registered", desc: "Reg. No: 20426171000447" },
        { title: "Active Supervisor", desc: "Herbalife Independent" },
        { title: "Trusted Guidance", desc: "1,000+ Monthly Points" }
      ]
    },
    quotes: [
      { text: "Nutrition is not just about losing weight, it's about fueling your body right.", author: "Healthy Lifestyle" },
      { text: "Your small habits today define your big results tomorrow.", author: "Consistency" },
      { text: "A healthy family begins with one conscious decision.", author: "Family Wellness" }
    ],
    programs: {
      title: "Our Wellness Programs",
      cta: "Chat on WhatsApp",
      cards: [
        {
          title: "Healthy Weight Management",
          desc: "Scientific approach to weight management and fitness goals.",
          highlights: ["Personalized Diet Plan", "Weekly Progress Tracking", "Sustainable Habit Changes"]
        },
        {
          title: "Energy & Active Lifestyle",
          desc: "Guidance on habits to stay energetic and active all day.",
          highlights: ["Improved Energy Levels", "Sleep Hygiene Tips", "Active Routine Design"]
        },
        {
          title: "Balanced Diet",
          desc: "Proper guidance for a healthy and nutritious start to your day.",
          highlights: ["Nutrient Dense", "Easy to Prepare", "Metabolism Boost"]
        },
        {
          title: "Family Wellness",
          desc: "Comprehensive nutrition guidance for your entire family.",
          highlights: ["Kids Nutrition", "Senior Health", "Collective Fitness Goals"]
        }
      ]
    },
    steps: {
      title: "Our Process",
      items: [
        { num: "01", title: "WhatsApp Message", desc: "Send us a message with your health goals." },
        { num: "02", title: "Free Consultation", desc: "We'll have a call to understand your needs." },
        { num: "03", title: "Nutrition Plan", desc: "Receive your custom diet and routine chart." }
      ]
    },
    faq: {
      title: "Frequently Asked Questions",
      items: [
        { q: "Are Herbalife products safe?", a: "Yes, Herbalife products are made with high-quality nutrients and used by millions worldwide." },
        { q: "How soon can I see results?", a: "Results depend on your current status and your commitment to the goals." },
        { q: "Do I need to do heavy exercise?", a: "We recommend an active lifestyle, which can include simple, daily exercises." },
        { q: "What is the consultation fee?", a: "The initial consultation on WhatsApp is completely free." },
        { q: "Can I start from home?", a: "Yes, most of our guidance is provided online and through WhatsApp." }
      ]
    },
    areas: {
      title: "Service Areas",
      desc: "In-person guidance in Lakhisarai (Sahur, Surajgarha) and WhatsApp/Call support across all districts of Bihar."
    },
    contact: {
      title: "Start Your Free Consultation",
      name: "Your Full Name",
      city: "City or District",
      goal: "Select Your Goal",
      msg: "Message (Optional)",
      submit: "Send on WhatsApp",
      validation: "Please fill Name and City"
    },
    footer: {
      disclaimer: "Independent Herbalife Distributor / Supervisor. Results vary by individual. Products and coaching are not intended to diagnose, treat, cure, or prevent any disease.",
      address: "Gram-Sahur, Thana-Surajgarha, Post-Sahur, Lakhisarai, Bihar - 811310",
      fssai: "FSSAI Registration No: 20426171000447 (Direct Seller, Valid up to: 19-12-2031)"
    },
    waGreeting: "Hello Shankar Ji, I would like to know more about wellness coaching."
  }
} as const;

export type Translation = typeof translations['hi'] | typeof translations['en'];

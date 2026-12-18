const portfolio = {
  showreel: null,
  projects: [
    {
      id: "fetta",
      category: "ads",
      brand: "FETTA",
      bg: "#ae2016",
      ink: "#fff1d2",
      image: "fetta.webp",
      en: {
        title: "The last slice",
        line: "Who gets the last slice?",
        brief: "Turn Thursday group chats into pizza orders for a local pizzeria in Maadi.",
        approach:
          "Start with three hands reaching for one slice. Pull back to reveal the second box. Run the cut before dinner within the delivery area, with a WhatsApp order link.",
        deliverables: "A 12-second Reel, a square feed ad and two Story variations.",
        measure: "Compare cost per confirmed order for the cheese pull and the second-box reveal.",
      },
      ar: {
        title: "آخر حتة",
        line: "مين له آخر حتة؟",
        brief: "نحوّل حيرة شِلّة صحاب في المعادي ليلة الخميس لطلب بيتزا من الفرع القريب.",
        approach:
          "نفتح على ٣ إيدين رايحين على آخر حتة. الكاميرا تبعد ونكتشف إن فيه علبة تانية. الإعلان ينزل قبل العشا في نطاق التوصيل مع لينك طلب واتساب.",
        deliverables: "ريل ١٢ ثانية، إعلان مربع للإنستجرام ونسختين للستوري.",
        measure: "نقارن تكلفة الطلب المؤكد بين افتتاحية مطّة الجبنة وافتتاحية العلبة التانية.",
      },
    },
    {
      id: "sayl",
      category: "brand",
      brand: "SAYL",
      bg: "#231812",
      ink: "#f6d29b",
      image: "sayl.webp",
      en: {
        title: "Amber at dusk",
        line: "The scent of sundown",
        brief: "Introduce an amber fragrance online to shoppers who cannot try it first.",
        approach:
          "Use one sliver of light to reveal the bottle against dark stone. Carry the amber glow from the launch image into a three-frame sequence of resin, wood and glass.",
        deliverables: "A launch visual, three carousel slides and a storefront banner.",
        measure: "Track sample requests from the carousel and the single product image separately.",
      },
      ar: {
        title: "عنبر وقت الغروب",
        line: "للغروب ريحة",
        brief: "نقرّب إحساس عطر عنبري لحد بيشتري أونلاين من غير ما يجرّبه.",
        approach:
          "شعاع نور واحد يكشف الإزازة على حجر غامق. نكمّل بنفس اللون الدافي في ٣ لقطات للعنبر والخشب والزجاج، ونختم بدعوة لتجربة العيّنة.",
        deliverables: "تصميم الإطلاق، ٣ صور كاروسيل وبانر للمتجر.",
        measure: "نتابع طلبات العيّنات من الكاروسيل ونقارنها بطلبات صورة المنتج لوحدها.",
      },
    },
    {
      id: "marsa",
      category: "video",
      brand: "MARSA",
      bg: "#153b98",
      ink: "#f8f4e9",
      image: "marsa.webp",
      en: {
        title: "The coast in linen",
        line: "One shirt, all summer",
        brief: "Show how one linen shirt can carry a weekend on the North Coast.",
        approach:
          "At breakfast, the shirt is buttoned. Cut on a movement of the sleeve to an open beach look. Match the same gesture at sunset with the sleeves rolled up.",
        deliverables: "A 15-second vertical film storyboard, three styling stills and a size guide.",
        measure: "Compare saves and size-guide visits for each look.",
      },
      ar: {
        title: "كتّان على البحر",
        line: "قميص واحد للصيف كله",
        brief: "نوري إزاي قميص كتّان واحد يكفي ويك إند على الساحل.",
        approach:
          "على الفطار القميص مقفول. مع حركة الكُم ننقل للشاطئ والقميص مفتوح فوق تيشيرت. نكرر الحركة وقت الغروب والكُم متشمّر.",
        deliverables: "سيناريو مصوّر لريل ١٥ ثانية، ٣ صور تنسيق ودليل مقاسات.",
        measure: "نقارن مرات الحفظ وزيارات دليل المقاسات لكل لوك.",
      },
    },
    {
      id: "zesto",
      category: "ads",
      brand: "ZESTO",
      bg: "#ffda54",
      ink: "#003f41",
      image: "zesto.webp",
      en: {
        title: "Pick a flavor",
        line: "Lemon or grapefruit?",
        brief: "Help a new sparkling drink find its first customers at summer tasting stands.",
        approach:
          "Give each flavor a color and a Story poll. Follow the vote with a map to the nearest stand and a different sampling code for each flavor.",
        deliverables: "Two vertical ads, a Story poll and a counter display.",
        measure: "Compare poll votes with samples collected using each code.",
      },
      ar: {
        title: "اختار طعمك",
        line: "ليمون ولا جريب فروت؟",
        brief: "نشجّع الناس تجرّب مشروب غازي جديد في أكشاك التذوّق الصيفية.",
        approach:
          "لكل طعم لون في تصويت الستوري. بعدها ننزّل خريطة لأقرب كشك وكود مختلف لكل نكهة عشان الناس تجرّب اختيارها.",
        deliverables: "إعلانين رأسيين، تصويت ستوري وتصميم لافتة للكشك.",
        measure: "نقارن أصوات كل نكهة بعدد العيّنات اللي اتصرفت بالكود بتاعها.",
      },
    },
    {
      id: "coffee",
      image: "project3.webp",
      category: "video",
      en: {
        title: "From first pour to pickup",
        brief: "Give commuters a reason to stop for coffee before work.",
        approach:
          "Open with the espresso pouring. Cut on the beat to the lid snapping shut, then show the pickup counter and a map pin.",
        measure: "Compare direction requests from two opening shots.",
      },
      ar: {
        title: "من أول صبّة لحد الاستلام",
        brief: "نشجع الناس تعدّي على الكافيه في طريق الشغل.",
        approach: "نبدأ بصبّة الإسبريسو، ومع الإيقاع نقفل الكوباية ونختم بلقطة الاستلام وموقع الفرع.",
        measure: "نقارن طلبات الاتجاهات للفرع بين نسختين ببدايتين مختلفتين.",
      },
    },
    {
      id: "beauty",
      image: "project10.webp",
      category: "brand",
      en: {
        title: "One palette, three looks",
        brief: "Help shoppers picture how one palette fits their routine.",
        approach:
          "Keep the palette fixed in the frame and change the lighting and swatches for work, dinner and a night out. Use the same three colors on the product page.",
        measure: "Track saves and product page visits from the carousel.",
      },
      ar: {
        title: "باليت واحدة وثلاث إطلالات",
        brief: "نوضح إزاي باليت واحدة تناسب أكتر من وقت في اليوم.",
        approach:
          "نثبّت الباليت في الكادر ونغيّر الإضاءة ودرجات اللون للشغل والعشا والسهر. ونكرر نفس الدرجات على صفحة المنتج.",
        measure: "نتابع مرات الحفظ وزيارات صفحة المنتج من البوست.",
      },
    },
    {
      id: "fitness",
      image: "project8.webp",
      category: "ads",
      en: {
        title: "The first gym visit",
        brief: "Reach beginners who hesitate to book their first session.",
        approach:
          "Test a coach-led walkthrough against a tour of the equipment. Keep the trial offer and local audience identical.",
        measure: "Compare cost per attended trial using check-in records.",
      },
      ar: {
        title: "أول يوم في الجيم",
        brief: "نوصل للمبتدئين المترددين في حجز أول تمرين.",
        approach: "نختبر فيديو ترحيب من الكابتن قدام جولة في الأجهزة بنفس عرض التجربة والجمهور المحلي.",
        measure: "نقارن تكلفة كل تجربة حضرها العميل فعلاً من سجل الحضور.",
      },
    },
    {
      id: "interiors",
      image: "project9.webp",
      category: "brand",
      en: {
        title: "A room in natural light",
        brief: "Show how materials work together in a furnished space.",
        approach:
          "Pair a wide room photograph with close-ups of wood grain and fabric. Label each finish with its catalog reference.",
        measure: "Count sample requests by finish.",
      },
      ar: {
        title: "غرفة في ضوء النهار",
        brief: "نبيّن إزاي الخامات بتكمل بعض في غرفة مفروشة.",
        approach: "نربط لقطة واسعة للغرفة بتفاصيل الخشب والقماش ونكتب كود كل خامة في الكتالوج.",
        measure: "نتابع طلبات العينات لكل خامة.",
      },
    },
    {
      id: "dining",
      image: "project7.webp",
      category: "video",
      en: {
        title: "A table for two",
        brief: "Turn a restaurant walkthrough into a dinner invitation.",
        approach:
          "Follow a guest from the doorway to the table in a single vertical shot. End on the dish arriving and a booking link.",
        measure: "Match completed bookings to the reel link.",
      },
      ar: {
        title: "ترابيزة لاتنين",
        brief: "نحوّل جولة في المطعم لدعوة على العشا.",
        approach: "نتابع ضيف من الباب للترابيزة بلقطة رأسية واحدة. نختم بوصول الطبق ورابط الحجز.",
        measure: "نتابع الحجوزات المكتملة من رابط الريل.",
      },
    },
    {
      id: "watch",
      image: "project11.webp",
      category: "ads",
      en: {
        title: "Details worth a closer look",
        brief: "Help buyers evaluate a watch online.",
        approach:
          "Test a macro shot of the dial against a wrist shot that shows scale. Send both ads to the same product page.",
        measure: "Compare add-to-cart rate and purchase cost.",
      },
      ar: {
        title: "تفاصيل تستاهل نظرة أقرب",
        brief: "نساعد العميل يختار الساعة أونلاين.",
        approach: "نختبر صورة مقرّبة للمينا مقابل صورة على المعصم توضّح الحجم. الإعلانين لنفس صفحة المنتج.",
        measure: "نقارن معدل الإضافة للسلة وتكلفة الشراء.",
      },
    },
  ],
  clients: [
    {
      sector: "food",
      image: "client_pizza_mood.jpg",
      en: "Pizza Mood",
      ar: "Pizza MOOD",
    },
    {
      sector: "food",
      image: "client_chicken_wings.jpg",
      en: "Chicken Wings",
      ar: "تشيكن وينجز",
    },
    {
      sector: "food",
      image: "client_velvetbean.jpg",
      en: "Velvetbean Qatar",
      ar: "Velvetbean (Qatar)",
    },
    {
      sector: "medical",
      image: "client_angy.jpg",
      en: "Angy Clinics",
      ar: "Angy Clinics",
    },
    {
      sector: "medical",
      image: "client_mindcare.jpg",
      en: "Mind Care Center",
      ar: "Mind Care Center",
    },
    {
      sector: "medical",
      image: "client_mostafa.png",
      en: "Dr Mostafa Talaat",
      ar: "د. مصطفى طلعت",
    },
    {
      sector: "medical",
      image: "client_medhat.png",
      en: "Dr Medhat Soliman",
      ar: "د. محمد مدحت",
    },
    {
      sector: "fashion",
      image: "client_captain.jpg",
      en: "Al Captain Sports",
      ar: "الكابتن الرياضي",
    },
    {
      sector: "fashion",
      image: "client_lolis.jpg",
      en: "Loli's Brands",
      ar: "Loli's Brands",
    },
    {
      sector: "fashion",
      image: "client_noora.jpg",
      en: "Noora Perfume",
      ar: "Noora Perfume",
    },
    {
      sector: "fashion",
      image: "client_gawish.jpg",
      en: "Gawish Store",
      ar: "Gawish Store",
    },
    {
      sector: "decor",
      image: "client_decor_home.png",
      en: "Decor Home",
      ar: "Decor Home",
    },
    {
      sector: "decor",
      image: "client_triple_a.png",
      en: "Triple A Decor",
      ar: "Triple A Décor",
    },
    {
      sector: "decor",
      image: "client_woody.jpg",
      en: "Woody Decorations",
      ar: "Woody Décor",
    },
    {
      sector: "fashion",
      image: "client_aya_essa.jpg",
      en: "Aya Essa Atelier",
      ar: "Aya Essa Atelier",
    },
    {
      sector: "events",
      image: "client_best_occasion.jpg",
      en: "Best Occasion",
      ar: "Best Occasion EG",
    },
    {
      sector: "events",
      image: "client_tawoos.jpg",
      en: "Al Tawoos Hall",
      ar: "قاعة الطاووس",
    },
    {
      sector: "events",
      image: "client_milano.jpg",
      en: "Milano Plaza",
      ar: "قاعة ميلانو بلازا",
    },
    {
      sector: "events",
      image: "client_rayhana.jpg",
      en: "Rayhana Hall",
      ar: "قاعة ريحانة",
    },
    {
      sector: "events",
      image: "client_dar_almlok.jpg",
      en: "Dar Al Molok",
      ar: "دار الملوك",
    },
    {
      sector: "decor",
      image: "client_mostafa_furniture.jpg",
      en: "Mostafa Furniture",
      ar: "موبيليات المصطفى",
    },
    {
      sector: "decor",
      image: "client_seyofi.jpg",
      en: "Al Seyofi",
      ar: "السيوفي للألومنتال",
    },
    {
      sector: "decor",
      image: "client_juhayna_alum.jpg",
      en: "Juhayna UPVC",
      ar: "جهينة للألوميتال & UPVC",
    },
    {
      sector: "decor",
      image: "client_samir_ayad.png",
      en: "Samir Ayad",
      ar: "محلات سمير عياد",
    },
    {
      sector: "tech",
      image: "client_mas_academy.jpg",
      en: "MAS Academy",
      ar: "MAS Academy",
    },
    {
      sector: "tech",
      image: "client_iit.jpg",
      en: "IIT Institute",
      ar: "IIT Institute",
    },
    {
      sector: "tech",
      image: "client_hosein_laptop.jpg",
      en: "Al Hosein Laptop",
      ar: "الحسين لاب توب",
    },
    {
      sector: "tech",
      image: "client_bab_rezk.jpg",
      en: "Bab Rezk",
      ar: "باب رزق",
    },
    {
      sector: "food",
      image: "client_sahari.png",
      en: "Sahari",
      ar: "Sahari Food",
    },
  ],
};

// ========== NILEVOYAGE — TRANSLATION SYSTEM ==========
// Languages: English (default), Arabic, French, German, Spanish

(function () {
  "use strict";

  const TRANSLATIONS = {
    en: {
      dir: "ltr",
      lang: "en",
      label: "EN",

      nav_home: "Home",
      nav_destinations: "Destinations",
      nav_tours: "Tours",
      nav_packages: "Packages",
      nav_offers: "Special Offers",
      nav_gallery: "Gallery",
      nav_why: "Why Us",
      nav_contact: "Contact",
      nav_book: "BOOK NOW",

      hero_h1_line1: "Discover Egypt With The",
      hero_h1_accent: "Best Travel",
      hero_h1_line2: "Experiences",
      hero_sub:
        "From the timeless Pyramids of Giza to the turquoise waters of the Red Sea — craft an unforgettable journey through the cradle of civilization.",
      hero_btn_dest: "View Destinations",
      hero_btn_tours: "Explore Tours",

      dest_eyebrow: "Where Wonder Awaits",
      dest_title: "Iconic Destinations",
      dest_sub:
        "From bustling capitals to underwater paradises — discover the places that define Egypt.",
      dest_cairo_tours: "24 Tours",
      dest_hurghada_tours: "12 Tours",
      dest_sharm_tours: "18 Tours",
      dest_aswan_tours: "9 Tours",

      tours_eyebrow: "Half Day & Full Day",
      tours_title: "Tours",
      tours_sub:
        "Hand-curated journeys led by award-winning guides — each designed to reveal Egypt's soul.",
      tours_see_more: "See More",
      tours_per_person: "per person",
      tours_half_day: "Half Day",
      tours_full_day: "Full Day",
      tours_price_includes: "Price Includes",
      tours_private_guide: "Private Guide",
      tours_guide_sub: "Expert Egyptologist",
      tours_transfers: "Transfers",
      tours_transfers_sub: "All transportation",
      tours_hours_4: "~4 hours",
      tours_hours_8: "~8 hours",
      tours_hours_3: "Sunset cruise",
      tours_hours_10: "~10 hours",
      tours_hours_5: "~5 hours",
      tours_hours_1: "Early morning",
      tours_view_details: "View Details",

      tour1_title: "Pyramids & Sphinx of Giza",
      tour1_desc:
        "Discover the Great Pyramids and the legendary Sphinx of Giza — iconic guardians of Egypt's ancient civilization rising from the desert sands.",
      tour2_title: "Grand Egyptian Museum",
      tour2_desc:
        "Explore the Grand Egyptian Museum, a gateway to ancient Egypt.",
      tour3_title: "Egyptian Museum",
      tour3_desc:
        "Step into the world's greatest collection of ancient Egyptian artifacts.",
      tour4_title: "Cave Monastery of St. Samaan",
      tour4_desc:
        "Discover the Cave Church of St. Samaan, carved into Mokattam cliffs.",
      tour5_title: "Fayoum Oases Trip",
      tour5_desc:
        "Discover the natural wonders of Fayoum Oasis, from the UNESCO-listed Wadi Al-Hitan to the waterfalls of Wadi El-Rayan, and enjoy a peaceful lunch in a scenic desert oasis surrounded by nature.",
      tour6_title: "Nile Felucca Sunset Cruise",
      tour6_desc:
        "Sail the eternal Nile aboard a traditional felucca as the sun sets behind palm-lined shores.",
      tour7_title: "Giza Pyramids, Sphinx, Memphis & Saqqara Tour",
      tour7_desc:
        "Explore the legendary Pyramids of Giza and the Great Sphinx, then step back in time through Memphis and Saqqara, home to the Step Pyramid of Djoser — the world's oldest stone pyramid.",
      tour8_title: "Saqqara & Dahshur Pyramids Tour",
      tour8_desc:
        "Step back to the beginnings of pyramid history at Saqqara and Dahshur, home to Egypt's earliest and most innovative pyramid designs.",
      tour9_title: "Salah El-Din Citadel, Old Cairo & Khan El Khalili Tour",
      tour9_desc:
        "Step into the heart of Cairo's history at the Citadel of Salah El-Din, admire the grandeur of the Mohamed Ali Mosque, wander through the ancient churches of Egypt in Old Cairo, and experience the timeless atmosphere of Khan El Khalili Bazaar.",
      tour10_title: "Citadel, Catacombs, Serapeum & Pompey's Pillar Tour",
      tour10_desc:
        "Journey through the layers of ancient Alexandria, from the seaside Citadel of Qaitbay to the mysterious Catacombs of Kom El Shoqafa, the historic Serapeum, and the monumental Pompey's Pillar — where Egyptian, Greek, and Roman history meet.",
      tour11_title: "Giza Pyramids & Grand Egyptian Museum",
      tour11_desc:
        "Experience two of Egypt's greatest wonders in one day — the iconic Pyramids of Giza followed by a guided tour through the world's largest archaeological museum, the GEM.",
      tour12_title: "Giza Pyramids & Egyptian Museum",
      tour12_desc:
        "Marvel at the Great Pyramids and the Sphinx, then step into the Egyptian Museum in Tahrir Square to discover Tutankhamun's golden treasures and thousands of ancient artifacts.",
      tour13_title: "Memphis, Saqqara & The GEM",
      tour13_desc:
        "Explore the ancient capital of Memphis, Djoser's Step Pyramid at Saqqara, and end your day at the Grand Egyptian Museum — a journey spanning thousands of years of civilisation.",
      tour14_title: "Egyptian Museum, Coptic Cairo & the Citadel",
      tour14_desc:
        "A complete Cairo cultural circuit — visit the world-class Egyptian Museum, explore the ancient churches of Coptic Cairo, and admire the grand Mohamed Ali Mosque inside the historic Citadel.",
      tour15_title: "NMEC, Coptic Cairo & the Citadel",
      tour15_desc:
        "Discover the National Museum of Egyptian Civilisation — home to the royal mummies — then wander through the ancient churches of Coptic Cairo and up to Salah El-Din's Citadel.",
      tour16_title: "Valley of the Kings, Hatshepsut & Colossi of Memnon",
      tour16_desc:
        "Walk through the royal tombs of the Valley of the Kings, marvel at the terraced temple of Queen Hatshepsut, and stand before the colossal sandstone statues of Amenhotep III.",
      tour17_title: "Hot Air Balloon Sunrise Ride — Luxor",
      tour17_desc:
        "Float above Luxor's West Bank at dawn and watch the sun rise over the Valley of the Kings, Hatshepsut Temple, and the Nile — a breathtaking perspective on the world's greatest open-air museum.",
      tour18_title: "Karnak & Luxor Temples",
      tour18_desc:
        "Walk the avenue of sphinxes linking Egypt's two grandest East Bank temples — the colossal hypostyle hall of Karnak and the beautifully preserved Luxor Temple glowing at sunset.",
      tour19_title: "Habu Temple, Ramesseum & Deir El Madina",
      tour19_desc:
        "Discover the lesser-visited gems of Luxor's West Bank — the vibrant reliefs of Medinet Habu, the mortuary temple of Ramesses II, and the beautifully painted tombs of the ancient artisans' village.",
      tour20_title: "Habu Temple, Ramesseum & Carter's House",
      tour20_desc:
        "Explore the imposing Medinet Habu, Ramesses II's funerary temple, and Howard Carter's house — the base from which the discovery of Tutankhamun's tomb was made in 1922.",
      tour21_title: "Abu Simbel Temples Day Tour",
      tour21_desc:
        "Journey to the remote shores of Lake Nasser to stand before the four colossal statues of Ramesses II at Abu Simbel — among the most awe-inspiring monuments ever carved into rock.",
      tour22_title: "Philae Temple, Unfinished Obelisk & High Dam",
      tour22_desc:
        "Visit the island sanctuary of Philae — rescued from rising Nile waters and reassembled stone by stone — then discover the ancient quarry of the Unfinished Obelisk and the modern marvel of the Aswan High Dam.",

      // ── GALLERY CAPTIONS ──────────────────────────────────────────────
      gallery_caption_0: "White Desert — Starry Sky",
      gallery_caption_1: "Hot Air Balloons — Luxor",
      gallery_caption_2: "The Great Sphinx — Giza",
      gallery_caption_3: "Camel Caravan — Sunset",
      gallery_caption_4: "Ancient Hieroglyphs",
      gallery_caption_5: "Luxury Nile Cruise",

      pkg_eyebrow: "Days & More",
      pkg_title: "Packages",
      pkg_sub:
        "Immersive journeys across Egypt's most legendary destinations — with overnight stays included.",
      pkg_see_more: "See More",
      pkg_hotel: "4★ Hotel",
      pkg_guide: "Private Guide",
      pkg_guide_sub: "Expert Egyptologist",
      pkg_transfers: "Transfers",
      pkg_transfers_sub: "All transportation",
      pkg_2days: "2 Days",
      pkg_3days: "3 Days",
      pkg_4days: "4 Days",
      pkg_5days: "5 Days",
      pkg_6days: "6 Days",
      pkg_7days: "7 Days",
      pkg_9days: "9 Days",
      pkg_12days: "12 Days",
      pkg_full_itin: "Full itinerary",
      pkg_places_title: "Places Covered",
      pkg_view: "View Details",

      pkg1_title: "Luxor & Karnak Heritage Tour",
      pkg1_desc:
        "Walk among the towering columns of Karnak and the Valley of the Kings with expert Egyptologists.",
      pkg1_1night: "1 night stay",
      pkg2_title: "White Desert Safari",
      pkg2_desc:
        "Camp under a billion stars among surreal chalk-white formations sculpted by wind and time.",
      pkg3_title: "Aswan Express",
      pkg3_desc:
        "A curated journey through Aswan's highlights, including Philae Temple, the High Dam, Nubian Village, and a peaceful Nile felucca ride.",
      pkg3_2nights: "2 nights stay",
      pkg4_title: "Holy Family Trail",
      pkg4_desc:
        "Follow the footsteps of the Virgin Mary and Jesus Christ through historic churches and monasteries from Cairo to Assiut.",
      pkg4_3nights: "3 nights stay",
      pkg4_guide_sub: "Religious Expert",
      pkg5_title: "Cairo + Nile Cruise + Luxor + Aswan",
      pkg5_desc:
        "The ultimate Egypt experience — explore Cairo's iconic monuments, then sail the Nile through Luxor and Aswan aboard a 4-star cruise.",
      pkg5_hotel: "4★ Hotel + 4★ Nile Cruise",
      pkg5_5nights: "5 Nights",
      pkg6_title: "Cairo + Luxor (Short Program)",
      pkg6_desc:
        "The perfect short escape — discover ancient Cairo then travel south to Luxor for the world's greatest open-air museum.",
      pkg6_4nights: "4 nights stay",
      pkg6_days: "5 Days",
      pkg6_nights: "4 Nights",
      pkg7_title: "Budget Nile Cruise Package",
      pkg7_desc:
        "All the magic of Egypt's iconic landmarks and a full Nile cruise experience — at an unbeatable value price.",
      pkg7_hotel: "4★ Hotel + Budget Nile Cruise",
      pkg7_6nights: "6 Nights",
      pkg8_title: "Around Egypt Package",
      pkg8_desc:
        "A comprehensive journey covering Egypt's greatest highlights — from the Pyramids of Giza to the temples of Luxor and a luxury Nile cruise.",
      pkg9_title: "Cairo + Nile + Abu Simbel",
      pkg9_desc:
        "Egypt's crown jewels in one trip — the Pyramids, a Nile cruise, and the awe-inspiring temples of Abu Simbel carved into Nubian rock.",
      pkg9_8nights: "8 Nights",
      pkg10_title: "Egypt + Sharm El Sheikh",
      pkg10_desc:
        "The ultimate Egypt experience — ancient monuments, a Nile cruise, then unwind at the Red Sea with snorkeling, beaches and desert safaris.",
      pkg10_hotel: "4★ Hotels + Cruise + Resort",
      pkg10_11nights: "11 Nights",
      pkg11_title: "Desert Adventure — Siwa Oasis",
      pkg11_desc:
        "Escape to Egypt's most remote oasis — swim in ancient springs, ride through the Great Sand Sea, and sleep under a blanket of stars.",
      pkg11_hotel: "4★ Eco Lodge",
      pkg11_3nights: "3 nights stay",
      pkg11_guide_sub: "Desert Expert",

      offers_eyebrow: "Special Offers",
      offers_title: "Tour Special Offers",
      offers_sub:
        "A seamless blend of value and experience, our evolving monthly selections are tailored to match your pace and elevate every moment.",
      offers_popular: "Most Popular",
      offer1_title: "Essential Egypt",
      offer1_days: "5 Days / 4 Nights",
      offer1_f1: "Cairo & Pyramids tour",
      offer1_f2: "Egyptian Museum entry",
      offer1_f3: "4★ Hotel accommodation",
      offer1_f4: "Airport transfers",
      offer1_btn: "Choose Package",
      offer2_title: "Pharaohs Discovery",
      offer2_days: "8 Days / 7 Nights",
      offer2_f1: "Cairo + Luxor + Aswan",
      offer2_f2: "Nile Cruise (4 nights)",
      offer2_f3: "Hot air balloon ride",
      offer2_f4: "Private Egyptologist",
      offer2_btn: "Choose Package",
      offer3_title: "Grand Nile Voyage",
      offer3_days: "12 Days / 11 Nights",
      offer3_f1: "All major sites included",
      offer3_f2: "Luxury Nile dahabiya",
      offer3_f3: "Abu Simbel by air",
      offer3_f4: "Red Sea extension",
      offer3_btn: "Choose Package",

      gallery_eyebrow: "Captured Moments",
      gallery_title: "Photo Gallery",
      gallery_invite:
        "Every journey deserves to be remembered. We invite our travellers to capture the magic of every place they visit — and the most breathtaking shots will be featured here, credited to the photographer who took them.",

      why_eyebrow: "Why Travel With Us",
      why_title: "Crafted For The Curious",
      why1_title: "Award-Winning Guides",
      why1_desc:
        "Certified Egyptologists with decades of storytelling expertise.",
      why2_title: "Safe & Secure",
      why2_desc:
        "24/7 on-trip support and fully insured tours for total peace of mind.",
      why3_title: "Tailor-Made Journeys",
      why3_desc:
        "Every itinerary crafted around your pace, taste, and curiosity.",
      why4_title: "Local Connections",
      why4_desc:
        "Authentic experiences with the artisans, families and communities of Egypt.",

      contact_eyebrow: "Get In Touch",
      contact_title: "Plan Your Journey",
      contact_sub:
        "Tell us your dream and our travel designers will craft it into reality.",
      contact_name: "Your Full Name",
      contact_phone: "Phone Number",
      contact_email: "Your Email Address",
      contact_whatsapp: "WhatsApp Number",
      contact_subject: "Subject (Tour name, question, or request)",
      contact_message: "Write your message here...",
      contact_clear: "Clear",
      contact_send: "Send Message",
      contact_call_label: "Call Us Anytime",
      contact_email_label: "Email",
      contact_wa_label: "WhatsApp",

      footer_quick: "Quick Links",
      footer_support: "Support",
      footer_newsletter: "Newsletter",
      footer_nl_text: "Travel inspiration, delivered monthly.",
      footer_nl_placeholder: "Your Email Address",
      footer_nl_btn: "Subscribe",
      footer_links_home: "Home",
      footer_links_tours: "Tours",
      footer_links_offers: "Special Offers",
      footer_links_dest: "Destinations",
      footer_links_pkg: "Packages",
      footer_links_gallery: "Gallery",
      footer_support_home: "Home",
      footer_support_contact: "Contact",
      footer_support_why: "Why Us",
      footer_copy: "© 2026 All rights reserved | Designed by",
      filter_cairo: "Cairo & Giza",
      filter_luxor: "Luxor",
      filter_aswan: "Aswan",
      filter_alexandria: "Alexandria",
      filter_fayoum: "Fayoum",
      filter_luxor_aswan: "Luxor & Aswan",
      filter_other: "Other",
      filter_see_all: "See All",

      notif_numbers_only: "Please enter numbers only, not text.",
      notif_full_name: "Please enter at least a first and last name.",
      notif_valid_email: "Please enter a valid email address.",
      notif_valid_email_sub: "Please enter a valid email address to subscribe.",
      notif_fill_fields: "Please fill in all required fields correctly.",
      notif_msg_sent: "Message sent! We'll get back to you within 24 hours.",
      notif_form_cleared: "Form cleared successfully.",
      notif_nl_cleared: "Newsletter field cleared.",
      notif_nl_ready: "Subscription ready! Your mail app will open shortly.",
      notif_email_required: "Please enter your email address to subscribe.",
      notif_pkg_selected: "Package selected! Fill in the contact form below.",
      filter_all: "All",
    },

    ar: {
      dir: "rtl",
      lang: "ar",
      label: "عربي",
      nav_home: "الرئيسية",
      nav_destinations: "الوجهات",
      nav_tours: "الجولات",
      nav_packages: "الباقات",
      nav_offers: "العروض الخاصة",
      nav_gallery: "معرض الصور",
      nav_why: "لماذا نحن",
      nav_contact: "تواصل معنا",
      nav_book: "احجز الآن",
      hero_h1_line1: "اكتشف مصر مع",
      hero_h1_accent: "أفضل تجارب",
      hero_h1_line2: "السفر",
      hero_sub:
        "من أهرامات الجيزة الخالدة إلى المياه الفيروزية للبحر الأحمر — صمّم رحلة لا تُنسى في مهد الحضارة.",
      hero_btn_dest: "استعرض الوجهات",
      hero_btn_tours: "اكتشف الجولات",
      dest_eyebrow: "حيث يسكن الإبهار",
      dest_title: "وجهات لا تُنسى",
      dest_sub:
        "من العواصم الصاخبة إلى جنة تحت الماء — اكتشف الأماكن التي تُعرِّف مصر.",
      dest_cairo_tours: "٢٤ جولة",
      dest_hurghada_tours: "١٢ جولة",
      dest_sharm_tours: "١٨ جولة",
      dest_aswan_tours: "٩ جولات",
      tours_eyebrow: "نصف يوم وليوم كامل",
      tours_title: "الجولات",
      tours_sub:
        "رحلات منتقاة بعناية بقيادة مرشدين حائزين على جوائز — كلٌّ منها مصمَّم ليكشف روح مصر.",
      tours_see_more: "عرض المزيد",
      tours_per_person: "للشخص",
      tours_half_day: "نصف يوم",
      tours_full_day: "يوم كامل",
      tours_price_includes: "السعر يشمل",
      tours_private_guide: "مرشد خاص",
      tours_guide_sub: "عالم آثار متخصص",
      tours_transfers: "النقل",
      tours_transfers_sub: "جميع وسائل التنقل",
      tours_hours_4: "~٤ ساعات",
      tours_hours_8: "~٨ ساعات",
      tours_hours_3: "جولة عند الغروب",
      tours_hours_10: "~١٠ ساعات",
      tours_hours_5: "~٥ ساعات",
      tours_hours_1: "في الصباح الباكر",
      tours_view_details: "عرض التفاصيل",
      tour1_title: "أهرامات الجيزة وأبو الهول",
      tour1_desc:
        "استكشف الأهرامات العظيمة وأبو الهول الأسطوري — حُرَّاس حضارة مصر القديمة الشامخون فوق رمال الصحراء.",
      tour2_title: "المتحف المصري الكبير",
      tour2_desc: "تجوّل في المتحف المصري الكبير، بوابتك إلى سحر مصر القديمة.",
      tour3_title: "المتحف المصري",
      tour3_desc: "ادخل إلى أعظم مجموعة من الآثار المصرية القديمة في العالم.",
      tour4_title: "دير الكهف لمار سمعان",
      tour4_desc: "اكتشف كنيسة الكهف لمار سمعان المنحوتة في جبل المقطم.",
      tour5_title: "رحلة واحات الفيوم",
      tour5_desc:
        "استكشف عجائب الطبيعة في واحة الفيوم، من وادي الحيتان المسجّل في اليونسكو إلى شلالات وادي الريان.",
      tour6_title: "جولة الفلوكة على النيل عند الغروب",
      tour6_desc:
        "أبحر على النيل الخالد في فلوكة تقليدية بينما تغرب الشمس خلف الشطآن المكسوة بالنخيل.",
      tour7_title: "أهرامات الجيزة وأبو الهول ومنف وسقارة",
      tour7_desc:
        "استكشف أهرامات الجيزة الأسطورية وأبو الهول العظيم، ثم عُد إلى أعماق التاريخ في منف وسقارة.",
      tour8_title: "جولة أهرامات سقارة ودهشور",
      tour8_desc: "انطلق إلى بدايات تاريخ بناء الأهرامات في سقارة ودهشور.",
      tour9_title: "قلعة صلاح الدين والقاهرة التاريخية وخان الخليلي",
      tour9_desc:
        "انغمس في قلب تاريخ القاهرة في قلعة صلاح الدين وتجوّل في خان الخليلي الأزلية.",
      tour10_title: "قلعة قايتباي والكاتاكومب والسيرابيوم وعمود السواري",
      tour10_desc:
        "ارتحل عبر طبقات الإسكندرية القديمة حيث تلتقي الحضارات المصرية واليونانية والرومانية.",
      tour11_title: "أهرامات الجيزة والمتحف المصري الكبير",
      tour11_desc:
        "اجمع بين أعظم عجائب مصر في يوم واحد — الأهرامات ثم أكبر متحف أثري في العالم.",
      tour12_title: "أهرامات الجيزة والمتحف المصري",
      tour12_desc:
        "أذهل بالأهرامات وأبو الهول ثم اكتشف كنوز توت عنخ آمون الذهبية.",
      tour13_title: "منف وسقارة والمتحف المصري الكبير",
      tour13_desc: "رحلة تمتد عبر آلاف السنين من الحضارة.",
      tour14_title: "المتحف المصري ومصر القبطية والقلعة",
      tour14_desc: "جولة ثقافية شاملة في القاهرة.",
      tour15_title: "المتحف القومي للحضارة ومصر القبطية والقلعة",
      tour15_desc: "اكتشف موطن المومياوات الملكية والكنائس القبطية.",
      tour16_title: "وادي الملوك ومعبد حتشبسوت وتمثالَي ممنون",
      tour16_desc: "تجوّل في المقابر الملكية وانبهر بمعبد الملكة حتشبسوت.",
      tour17_title: "رحلة البالون الطائر عند الفجر — الأقصر",
      tour17_desc: "حلّق فوق الضفة الغربية للأقصر عند الفجر.",
      tour18_title: "معبدَا الكرنك والأقصر",
      tour18_desc: "سِر على طريق أبو الهول الرابط بين أعظم معبدَين.",
      tour19_title: "معبد هابو والرامسيوم ودير المدينة",
      tour19_desc: "اكتشف جواهر الضفة الغربية للأقصر.",
      tour20_title: "معبد هابو والرامسيوم ومنزل كارتر",
      tour20_desc: "استكشف منطلق اكتشاف مقبرة توت عنخ آمون عام ١٩٢٢.",
      tour21_title: "جولة معابد أبو سمبل",
      tour21_desc: "شُدّ الرحال إلى التماثيل الضخمة الأربعة لرمسيس الثاني.",
      tour22_title: "معبد فيلة والمسلة الناقصة والسد العالي",
      tour22_desc: "زُر الملاذ الجزيري لفيلة ومعجزة السد العالي.",

      // ── GALLERY CAPTIONS ──────────────────────────────────────────────
      gallery_caption_0: "الصحراء البيضاء — سماء النجوم",
      gallery_caption_1: "البالونات الطائرة — الأقصر",
      gallery_caption_2: "أبو الهول العظيم — الجيزة",
      gallery_caption_3: "قافلة الجمال — الغروب",
      gallery_caption_4: "الهيروغليفية القديمة",
      gallery_caption_5: "كروز النيل الفاخر",

      pkg_eyebrow: "أيام وأكثر",
      pkg_title: "الباقات السياحية",
      pkg_sub:
        "رحلات غامرة في أشهر وجهات مصر الأسطورية — مع إقامة ليلية مدرجة.",
      pkg_see_more: "عرض المزيد",
      pkg_hotel: "فندق ٤ نجوم",
      pkg_guide: "مرشد خاص",
      pkg_guide_sub: "عالم آثار متخصص",
      pkg_transfers: "النقل",
      pkg_transfers_sub: "جميع وسائل التنقل",
      pkg_2days: "يومان",
      pkg_3days: "٣ أيام",
      pkg_4days: "٤ أيام",
      pkg_5days: "٥ أيام",
      pkg_6days: "٦ أيام",
      pkg_7days: "٧ أيام",
      pkg_9days: "٩ أيام",
      pkg_12days: "١٢ يومًا",
      pkg_full_itin: "برنامج متكامل",
      pkg_places_title: "الأماكن المشمولة",
      pkg_view: "عرض التفاصيل",
      pkg1_title: "جولة التراث في الأقصر والكرنك",
      pkg1_desc: "تجوّل بين الأعمدة الشاهقة في الكرنك ووادي الملوك.",
      pkg1_1night: "ليلة واحدة",
      pkg2_title: "سفاري الصحراء البيضاء",
      pkg2_desc: "خيّم تحت مليار نجمة وسط التشكيلات الطباشيرية الأخّاذة.",
      pkg3_title: "أسوان السريعة",
      pkg3_desc: "رحلة مختارة بعناية لأبرز معالم أسوان.",
      pkg3_2nights: "ليلتان",
      pkg4_title: "درب العائلة المقدسة",
      pkg4_desc: "اتبع خطى السيدة العذراء والسيد المسيح.",
      pkg4_3nights: "٣ ليالٍ",
      pkg4_guide_sub: "مرشد ديني متخصص",
      pkg5_title: "القاهرة + رحلة النيل + الأقصر + أسوان",
      pkg5_desc: "التجربة المصرية الكاملة على متن كروز ٤ نجوم.",
      pkg5_hotel: "فندق ٤ نجوم + كروز نيل ٤ نجوم",
      pkg5_5nights: "٥ ليالٍ",
      pkg6_title: "القاهرة + الأقصر (برنامج مختصر)",
      pkg6_desc: "رحلة قصيرة مثالية.",
      pkg6_4nights: "٤ ليالٍ",
      pkg6_days: "٥ أيام",
      pkg6_nights: "٤ ليالٍ",
      pkg7_title: "باقة الكروز الاقتصادية",
      pkg7_desc: "كل سحر مصر بأسعار لا تُقاوَم.",
      pkg7_hotel: "فندق ٤ نجوم + كروز اقتصادي",
      pkg7_6nights: "٦ ليالٍ",
      pkg8_title: "جولة حول مصر",
      pkg8_desc: "رحلة شاملة تغطي أبرز معالم مصر.",
      pkg9_title: "القاهرة + النيل + أبو سمبل",
      pkg9_desc: "درر مصر التاجية في رحلة واحدة.",
      pkg9_8nights: "٨ ليالٍ",
      pkg10_title: "مصر + شرم الشيخ",
      pkg10_desc: "التجربة المصرية الكاملة مع الاسترخاء على البحر الأحمر.",
      pkg10_hotel: "فنادق ٤ نجوم + كروز + منتجع",
      pkg10_11nights: "١١ ليلة",
      pkg11_title: "مغامرة الصحراء — واحة سيوة",
      pkg11_desc: "اهرب إلى أنأى واحات مصر.",
      pkg11_hotel: "إيكو لودج ٤ نجوم",
      pkg11_3nights: "٣ ليالٍ",
      pkg11_guide_sub: "خبير صحراوي",
      offers_eyebrow: "العروض الخاصة",
      offers_title: "عروض جولاتنا المميزة",
      offers_sub: "مزيج متكامل من القيمة والتجربة، تختاره لك شهريًا.",
      offers_popular: "الأكثر طلبًا",
      offer1_title: "مصر الأساسية",
      offer1_days: "٥ أيام / ٤ ليالٍ",
      offer1_f1: "جولة القاهرة والأهرامات",
      offer1_f2: "دخول المتحف المصري",
      offer1_f3: "إقامة في فندق ٤ نجوم",
      offer1_f4: "نقل من وإلى المطار",
      offer1_btn: "اختر هذه الباقة",
      offer2_title: "اكتشاف الفراعنة",
      offer2_days: "٨ أيام / ٧ ليالٍ",
      offer2_f1: "القاهرة + الأقصر + أسوان",
      offer2_f2: "كروز النيل (٤ ليالٍ)",
      offer2_f3: "رحلة البالون الطائر",
      offer2_f4: "عالم آثار خاص",
      offer2_btn: "اختر هذه الباقة",
      offer3_title: "الرحلة الكبرى على النيل",
      offer3_days: "١٢ يومًا / ١١ ليلة",
      offer3_f1: "جميع المواقع الكبرى مشمولة",
      offer3_f2: "داهبية نيلية فاخرة",
      offer3_f3: "أبو سمبل جوًا",
      offer3_f4: "امتداد البحر الأحمر",
      offer3_btn: "اختر هذه الباقة",
      gallery_eyebrow: "لحظات خُلِّدت",
      gallery_title: "معرض الصور",
      gallery_invite:
        "كل رحلة تستحق أن تُخلَّد. ندعو مسافرينا لالتقاط سحر كل مكان يزورونه.",
      why_eyebrow: "لماذا تسافر معنا",
      why_title: "مصمَّم للفضوليين",
      why1_title: "مرشدون حائزون على جوائز",
      why1_desc: "علماء آثار معتمدون بعقود من الخبرة في الحكي والسرد.",
      why2_title: "آمن وموثوق",
      why2_desc: "دعم على مدار الساعة وجولات مؤمَّنة بالكامل.",
      why3_title: "رحلات على قياسك",
      why3_desc: "كل برنامج مُصمَّم حول وتيرتك وذوقك وفضولك.",
      why4_title: "روابط محلية أصيلة",
      why4_desc: "تجارب حقيقية مع حرفيّي وعائلات ومجتمعات مصر الأصيلة.",
      contact_eyebrow: "تواصل معنا",
      contact_title: "خطّط لرحلتك",
      contact_sub: "أخبرنا بحلمك وسيحوّله مصمّمو رحلاتنا إلى حقيقة.",
      contact_name: "الاسم الكامل",
      contact_phone: "رقم الهاتف",
      contact_email: "البريد الإلكتروني",
      contact_whatsapp: "رقم واتساب",
      contact_subject: "الموضوع (اسم الجولة أو سؤال أو طلب)",
      contact_message: "اكتب رسالتك هنا...",
      contact_clear: "مسح",
      contact_send: "إرسال الرسالة",
      contact_call_label: "اتصل بنا في أي وقت",
      contact_email_label: "البريد الإلكتروني",
      contact_wa_label: "واتساب",
      footer_quick: "روابط سريعة",
      footer_support: "الدعم",
      footer_newsletter: "النشرة الإخبارية",
      footer_nl_text: "إلهام السفر، يصلك شهريًا.",
      footer_nl_placeholder: "بريدك الإلكتروني",
      footer_nl_btn: "اشترك",
      footer_links_home: "الرئيسية",
      footer_links_tours: "الجولات اليومية",
      footer_links_multi: "الجولات متعددة الأيام",
      footer_links_dest: "الوجهات",
      footer_links_offers: "العروض الخاصة",
      footer_links_pkg: "الباقات",
      footer_links_gallery: "معرض الصور",
      footer_support_home: "الرئيسية",
      footer_support_contact: "تواصل معنا",
      footer_support_why: "لماذا نحن",
      footer_copy: "© 2026 جميع الحقوق محفوظة | تصميم",
      filter_cairo: "القاهرة والجيزة",
      filter_luxor: "الأقصر",
      filter_aswan: "أسوان",
      filter_alexandria: "الإسكندرية",
      filter_fayoum: "الفيوم",
      filter_luxor_aswan: "الأقصر وأسوان",
      filter_other: "أخرى",
      filter_see_all: "عرض الكل",

      notif_numbers_only: "يرجى إدخال أرقام فقط، ليس نصًا.",
      notif_full_name: "يرجى إدخال الاسم الأول والأخير على الأقل.",
      notif_valid_email: "يرجى إدخال بريد إلكتروني صحيح.",
      notif_valid_email_sub: "يرجى إدخال بريد إلكتروني صحيح للاشتراك.",
      notif_fill_fields: "يرجى ملء جميع الحقول المطلوبة بشكل صحيح.",
      notif_msg_sent: "تم الإرسال! سنرد عليك خلال 24 ساعة.",
      notif_form_cleared: "تم مسح النموذج بنجاح.",
      notif_nl_cleared: "تم مسح خانة النشرة الإخبارية.",
      notif_nl_ready: "جاهز للاشتراك! سيفتح تطبيق البريد قريبًا.",
      notif_email_required: "يرجى إدخال بريدك الإلكتروني للاشتراك.",
      notif_pkg_selected: "تم اختيار الباقة! يرجى ملء نموذج التواصل أدناه.",
      filter_all: "الكل",
    },

    fr: {
      dir: "ltr",
      lang: "fr",
      label: "FR",
      nav_home: "Accueil",
      nav_destinations: "Destinations",
      nav_tours: "Circuits",
      nav_packages: "Forfaits",
      nav_offers: "Offres spéciales",
      nav_gallery: "Galerie",
      nav_why: "Pourquoi nous",
      nav_contact: "Contact",
      nav_book: "RÉSERVER",
      hero_h1_line1: "Découvrez l'Égypte avec les",
      hero_h1_accent: "Meilleures Expériences",
      hero_h1_line2: "de Voyage",
      hero_sub:
        "Des Pyramides intemporelles de Gizeh aux eaux turquoise de la mer Rouge — forgez un voyage inoubliable au berceau de la civilisation.",
      hero_btn_dest: "Voir les destinations",
      hero_btn_tours: "Explorer les circuits",
      dest_eyebrow: "Là où la magie vous attend",
      dest_title: "Destinations emblématiques",
      dest_sub:
        "Des capitales animées aux paradis sous-marins — découvrez les lieux qui définissent l'Égypte.",
      dest_cairo_tours: "24 circuits",
      dest_hurghada_tours: "12 circuits",
      dest_sharm_tours: "18 circuits",
      dest_aswan_tours: "9 circuits",
      tours_eyebrow: "Demi-journée & journée complète",
      tours_title: "Circuits",
      tours_sub:
        "Des voyages soigneusement sélectionnés, menés par des guides primés.",
      tours_see_more: "Voir plus",
      tours_per_person: "par personne",
      tours_half_day: "Demi-journée",
      tours_full_day: "Journée complète",
      tours_price_includes: "Le prix comprend",
      tours_private_guide: "Guide privé",
      tours_guide_sub: "Égyptologue expert",
      tours_transfers: "Transferts",
      tours_transfers_sub: "Tous les transports",
      tours_hours_4: "~4 heures",
      tours_hours_8: "~8 heures",
      tours_hours_3: "Croisière au coucher du soleil",
      tours_hours_10: "~10 heures",
      tours_hours_5: "~5 heures",
      tours_hours_1: "Tôt le matin",
      tours_view_details: "Voir les détails",
      tour1_title: "Pyramides et Sphinx de Gizeh",
      tour1_desc: "Découvrez les Grandes Pyramides et le légendaire Sphinx.",
      tour2_title: "Grand Musée Égyptien",
      tour2_desc:
        "Explorez le Grand Musée Égyptien, porte d'entrée vers l'Égypte ancienne.",
      tour3_title: "Musée Égyptien",
      tour3_desc:
        "Pénétrez dans la plus grande collection d'artefacts de l'Égypte ancienne.",
      tour4_title: "Monastère-Grotte de Saint Samaan",
      tour4_desc: "Découvrez l'église troglodyte de Saint Samaan.",
      tour5_title: "Excursion aux oasis de Fayoum",
      tour5_desc: "Explorez les merveilles naturelles de l'oasis de Fayoum.",
      tour6_title: "Croisière en Felouque au coucher du soleil",
      tour6_desc:
        "Naviguez sur l'éternel Nil à bord d'une felouque traditionnelle.",
      tour7_title: "Pyramides de Gizeh, Sphinx, Memphis & Saqqara",
      tour7_desc: "Explorez les Pyramides et la Pyramide à degrés de Djoser.",
      tour8_title: "Circuit Saqqara & Pyramides de Dahchour",
      tour8_desc: "Retournez aux origines de l'histoire des pyramides.",
      tour9_title: "Citadelle Salah El-Din, Vieux Caire & Khan El Khalili",
      tour9_desc: "Plongez au cœur de l'histoire du Caire.",
      tour10_title: "Citadelle, Catacombes, Sérapéum & Colonne de Pompée",
      tour10_desc: "Traversez les couches de l'Alexandrie antique.",
      tour11_title: "Pyramides de Gizeh & Grand Musée Égyptien",
      tour11_desc:
        "Vivez deux des plus grandes merveilles d'Égypte en une journée.",
      tour12_title: "Pyramides de Gizeh & Musée Égyptien",
      tour12_desc: "Émerveillez-vous et découvrez les trésors de Toutânkhamon.",
      tour13_title: "Memphis, Saqqara & le Grand Musée Égyptien",
      tour13_desc: "Un voyage à travers des millénaires de civilisation.",
      tour14_title: "Musée Égyptien, Caire Copte & la Citadelle",
      tour14_desc: "Un circuit culturel complet du Caire.",
      tour15_title: "NMEC, Caire Copte & la Citadelle",
      tour15_desc: "Découvrez le Musée National de la Civilisation Égyptienne.",
      tour16_title: "Vallée des Rois, Hatshepsout & Colosses de Memnon",
      tour16_desc: "Parcourez les tombes royales de la Vallée des Rois.",
      tour17_title: "Vol en Montgolfière au lever du soleil — Louxor",
      tour17_desc: "Survolez la rive ouest de Louxor à l'aube.",
      tour18_title: "Temples de Karnak & de Louxor",
      tour18_desc:
        "Marchez sur l'avenue des sphinx reliant les deux grands temples.",
      tour19_title: "Temple d'Habu, Ramesseum & Deir El Madina",
      tour19_desc: "Découvrez les joyaux méconnus de la rive ouest de Louxor.",
      tour20_title: "Temple d'Habu, Ramesseum & Maison de Carter",
      tour20_desc: "Explorez la maison de Howard Carter.",
      tour21_title: "Visite des temples d'Abou Simbel",
      tour21_desc: "Partez pour les rives lointaines du lac Nasser.",
      tour22_title: "Temple de Philae, Obélisque Inachevé & Haut Barrage",
      tour22_desc: "Visitez le sanctuaire insulaire de Philae.",

      // ── GALLERY CAPTIONS ──────────────────────────────────────────────
      gallery_caption_0: "Désert Blanc — Ciel Étoilé",
      gallery_caption_1: "Montgolfières — Louxor",
      gallery_caption_2: "Le Grand Sphinx — Gizeh",
      gallery_caption_3: "Caravane de Chameaux — Coucher de Soleil",
      gallery_caption_4: "Hiéroglyphes Anciens",
      gallery_caption_5: "Croisière de Luxe sur le Nil",

      pkg_eyebrow: "Jours & plus encore",
      pkg_title: "Forfaits",
      pkg_sub:
        "Des voyages immersifs dans les destinations légendaires d'Égypte — avec nuitées incluses.",
      pkg_see_more: "Voir plus",
      pkg_hotel: "Hôtel 4★",
      pkg_guide: "Guide privé",
      pkg_guide_sub: "Égyptologue expert",
      pkg_transfers: "Transferts",
      pkg_transfers_sub: "Tous les transports",
      pkg_2days: "2 jours",
      pkg_3days: "3 jours",
      pkg_4days: "4 jours",
      pkg_5days: "5 jours",
      pkg_6days: "6 jours",
      pkg_7days: "7 jours",
      pkg_9days: "9 jours",
      pkg_12days: "12 jours",
      pkg_full_itin: "Programme complet",
      pkg_places_title: "Lieux visités",
      pkg_view: "Voir les détails",
      pkg1_title: "Circuit Patrimoine de Louxor & Karnak",
      pkg1_desc: "Déambulez entre les colonnes géantes de Karnak.",
      pkg1_1night: "1 nuit",
      pkg2_title: "Safari Désert Blanc",
      pkg2_desc: "Campez sous un milliard d'étoiles.",
      pkg3_title: "Assouan Express",
      pkg3_desc:
        "Un voyage sélectionné à travers les incontournables d'Assouan.",
      pkg3_2nights: "2 nuits",
      pkg4_title: "Chemin de la Sainte Famille",
      pkg4_desc: "Suivez les pas de la Vierge Marie.",
      pkg4_3nights: "3 nuits",
      pkg4_guide_sub: "Expert en patrimoine religieux",
      pkg5_title: "Le Caire + Croisière sur le Nil + Louxor + Assouan",
      pkg5_desc: "L'expérience égyptienne ultime.",
      pkg5_hotel: "Hôtel 4★ + Croisière Nil 4★",
      pkg5_5nights: "5 nuits",
      pkg6_title: "Le Caire + Louxor (Programme court)",
      pkg6_desc: "L'escapade courte idéale.",
      pkg6_4nights: "4 nuits",
      pkg6_days: "5 jours",
      pkg6_nights: "4 nuits",
      pkg7_title: "Forfait Croisière Nil Économique",
      pkg7_desc: "Toute la magie de l'Égypte à un prix imbattable.",
      pkg7_hotel: "Hôtel 4★ + Croisière économique",
      pkg7_6nights: "6 nuits",
      pkg8_title: "Forfait Tour d'Égypte",
      pkg8_desc: "Un voyage exhaustif couvrant les plus grands sites.",
      pkg9_title: "Le Caire + Nil + Abou Simbel",
      pkg9_desc: "Les joyaux de la couronne de l'Égypte en un seul voyage.",
      pkg9_8nights: "8 nuits",
      pkg10_title: "Égypte + Charm el-Cheikh",
      pkg10_desc: "L'expérience ultime avec détente au bord de la mer Rouge.",
      pkg10_hotel: "Hôtels 4★ + Croisière + Resort",
      pkg10_11nights: "11 nuits",
      pkg11_title: "Aventure Désertique — Oasis de Siwa",
      pkg11_desc: "Évadez-vous vers l'oasis la plus reculée d'Égypte.",
      pkg11_hotel: "Éco-lodge 4★",
      pkg11_3nights: "3 nuits",
      pkg11_guide_sub: "Expert du désert",
      offers_eyebrow: "Offres spéciales",
      offers_title: "Nos offres de circuits",
      offers_sub: "Un mélange harmonieux de valeur et d'expérience.",
      offers_popular: "Le plus populaire",
      offer1_title: "Égypte Essentielle",
      offer1_days: "5 jours / 4 nuits",
      offer1_f1: "Circuit Le Caire & Pyramides",
      offer1_f2: "Entrée Musée Égyptien",
      offer1_f3: "Hébergement hôtel 4★",
      offer1_f4: "Transferts aéroport",
      offer1_btn: "Choisir ce forfait",
      offer2_title: "Découverte des Pharaons",
      offer2_days: "8 jours / 7 nuits",
      offer2_f1: "Le Caire + Louxor + Assouan",
      offer2_f2: "Croisière sur le Nil (4 nuits)",
      offer2_f3: "Vol en montgolfière",
      offer2_f4: "Égyptologue privé",
      offer2_btn: "Choisir ce forfait",
      offer3_title: "Grand Voyage sur le Nil",
      offer3_days: "12 jours / 11 nuits",
      offer3_f1: "Tous les grands sites inclus",
      offer3_f2: "Dahabeya de luxe sur le Nil",
      offer3_f3: "Abou Simbel par avion",
      offer3_f4: "Extension mer Rouge",
      offer3_btn: "Choisir ce forfait",
      gallery_eyebrow: "Moments capturés",
      gallery_title: "Galerie photos",
      gallery_invite:
        "Chaque voyage mérite d'être mémorisé. Nous invitons nos voyageurs à capturer la magie de chaque lieu visité.",
      why_eyebrow: "Pourquoi voyager avec nous",
      why_title: "Conçu pour les Curieux",
      why1_title: "Guides primés",
      why1_desc: "Égyptologues certifiés avec des décennies d'expertise.",
      why2_title: "Sûr et fiable",
      why2_desc: "Assistance 24h/24 et circuits entièrement assurés.",
      why3_title: "Voyages sur mesure",
      why3_desc: "Chaque itinéraire conçu autour de votre rythme.",
      why4_title: "Connexions locales",
      why4_desc: "Des expériences authentiques avec les familles d'Égypte.",
      contact_eyebrow: "Entrez en contact",
      contact_title: "Planifiez votre voyage",
      contact_sub: "Parlez-nous de votre rêve.",
      contact_name: "Nom complet",
      contact_phone: "Numéro de téléphone",
      contact_email: "Adresse e-mail",
      contact_whatsapp: "Numéro WhatsApp",
      contact_subject: "Objet (nom du circuit, question ou demande)",
      contact_message: "Écrivez votre message ici...",
      contact_clear: "Effacer",
      contact_send: "Envoyer le message",
      contact_call_label: "Appelez-nous à tout moment",
      contact_email_label: "E-mail",
      contact_wa_label: "WhatsApp",
      footer_quick: "Liens rapides",
      footer_support: "Assistance",
      footer_newsletter: "Newsletter",
      footer_nl_text: "L'inspiration voyage, livrée chaque mois.",
      footer_nl_placeholder: "Votre adresse e-mail",
      footer_nl_btn: "S'abonner",
      footer_links_home: "Accueil",
      footer_links_tours: "Circuits journée",
      footer_links_multi: "Circuits multi-jours",
      footer_links_dest: "Destinations",
      footer_links_offers: "Offres spéciales",
      footer_links_pkg: "Forfaits",
      footer_links_gallery: "Galerie",
      footer_support_home: "Accueil",
      footer_support_contact: "Contact",
      footer_support_why: "Pourquoi nous",
      footer_copy: "© 2026 Tous droits réservés | Conçu par",
      filter_cairo: "Le Caire & Gizeh",
      filter_luxor: "Louxor",
      filter_aswan: "Assouan",
      filter_alexandria: "Alexandrie",
      filter_fayoum: "Fayoum",
      filter_luxor_aswan: "Louxor & Assouan",
      filter_other: "Autre",
      filter_see_all: "Tout voir",

      notif_numbers_only: "Veuillez entrer des chiffres uniquement.",
      notif_full_name: "Veuillez entrer au moins un prénom et un nom.",
      notif_valid_email: "Veuillez entrer une adresse e-mail valide.",
      notif_valid_email_sub:
        "Veuillez entrer une adresse e-mail valide pour vous abonner.",
      notif_fill_fields:
        "Veuillez remplir tous les champs requis correctement.",
      notif_msg_sent:
        "Message envoyé ! Nous vous répondrons dans les 24 heures.",
      notif_form_cleared: "Formulaire effacé avec succès.",
      notif_nl_cleared: "Champ newsletter effacé.",
      notif_nl_ready: "Abonnement prêt ! Votre messagerie s'ouvrira bientôt.",
      notif_email_required:
        "Veuillez entrer votre adresse e-mail pour vous abonner.",
      notif_pkg_selected:
        "Forfait sélectionné ! Remplissez le formulaire de contact ci-dessous.",
      filter_all: "Tous",
    },

    de: {
      dir: "ltr",
      lang: "de",
      label: "DE",
      nav_home: "Startseite",
      nav_destinations: "Reiseziele",
      nav_tours: "Touren",
      nav_packages: "Pakete",
      nav_offers: "Sonderangebote",
      nav_gallery: "Galerie",
      nav_why: "Warum wir",
      nav_contact: "Kontakt",
      nav_book: "BUCHEN",
      hero_h1_line1: "Entdecke Ägypten mit den",
      hero_h1_accent: "Besten Reise",
      hero_h1_line2: "Erlebnissen",
      hero_sub:
        "Von den zeitlosen Pyramiden von Gizeh bis zu den türkisfarbenen Gewässern des Roten Meeres.",
      hero_btn_dest: "Reiseziele ansehen",
      hero_btn_tours: "Touren entdecken",
      dest_eyebrow: "Wo das Staunen beginnt",
      dest_title: "Legendäre Reiseziele",
      dest_sub:
        "Von pulsierenden Metropolen bis zu Unterwasserparadiesen — entdecke Ägypten.",
      dest_cairo_tours: "24 Touren",
      dest_hurghada_tours: "12 Touren",
      dest_sharm_tours: "18 Touren",
      dest_aswan_tours: "9 Touren",
      tours_eyebrow: "Halbtags- & Ganztagestouren",
      tours_title: "Touren",
      tours_sub: "Sorgfältig kuratierte Reisen mit preisgekrönten Guides.",
      tours_see_more: "Mehr anzeigen",
      tours_per_person: "pro Person",
      tours_half_day: "Halbtag",
      tours_full_day: "Ganztag",
      tours_price_includes: "Im Preis enthalten",
      tours_private_guide: "Privater Guide",
      tours_guide_sub: "Experte Ägyptologe",
      tours_transfers: "Transfers",
      tours_transfers_sub: "Alle Transporte",
      tours_hours_4: "~4 Stunden",
      tours_hours_8: "~8 Stunden",
      tours_hours_3: "Sonnenuntergangskreuzfahrt",
      tours_hours_10: "~10 Stunden",
      tours_hours_5: "~5 Stunden",
      tours_hours_1: "Früh morgens",
      tours_view_details: "Details ansehen",
      tour1_title: "Pyramiden & Sphinx von Gizeh",
      tour1_desc: "Entdecke die Großen Pyramiden und den legendären Sphinx.",
      tour2_title: "Großes Ägyptisches Museum",
      tour2_desc: "Erkunde das Große Ägyptische Museum.",
      tour3_title: "Ägyptisches Museum",
      tour3_desc:
        "Betritt die weltweit größte Sammlung altägyptischer Artefakte.",
      tour4_title: "Höhlenkloster des heiligen Samaan",
      tour4_desc: "Entdecke die in die Mokattam-Klippen gehauene Höhlenkirche.",
      tour5_title: "Ausflug zu den Fayum-Oasen",
      tour5_desc: "Entdecke die Naturwunder der Fayum-Oase.",
      tour6_title: "Nil-Feluke Sonnenuntergangskreuzfahrt",
      tour6_desc:
        "Segele auf dem ewigen Nil an Bord einer traditionellen Feluke.",
      tour7_title: "Pyramiden von Gizeh, Sphinx, Memphis & Saqqara",
      tour7_desc:
        "Erkunde die legendären Pyramiden und die Geschichte von Saqqara.",
      tour8_title: "Saqqara & Dahschur Pyramidentour",
      tour8_desc: "Kehre zu den Anfängen der Pyramidengeschichte zurück.",
      tour9_title: "Zitadelle Salah El-Din, Alt-Kairo & Khan El Khalili",
      tour9_desc: "Tauche in das Herzstück der Kairoer Geschichte ein.",
      tour10_title: "Zitadelle, Katakomben, Serapeum & Pompejussäule",
      tour10_desc: "Reise durch die Schichten des antiken Alexandrias.",
      tour11_title: "Pyramiden von Gizeh & Großes Ägyptisches Museum",
      tour11_desc: "Erlebe zwei der größten Wunder Ägyptens an einem Tag.",
      tour12_title: "Pyramiden von Gizeh & Ägyptisches Museum",
      tour12_desc: "Staunen vor den Pyramiden und Tutanchamuns Schätzen.",
      tour13_title: "Memphis, Saqqara & das Große Ägyptische Museum",
      tour13_desc: "Eine Reise über Jahrtausende der Zivilisation.",
      tour14_title: "Ägyptisches Museum, Koptisches Kairo & die Zitadelle",
      tour14_desc: "Ein vollständiger Kulturkreis Kairos.",
      tour15_title: "NMEC, Koptisches Kairo & die Zitadelle",
      tour15_desc: "Entdecke das Nationalmuseum der Ägyptischen Zivilisation.",
      tour16_title: "Tal der Könige, Hatschepsut & Memnonkolosse",
      tour16_desc: "Wandle durch die Königsgräber im Tal der Könige.",
      tour17_title: "Heißluftballonfahrt bei Sonnenaufgang — Luxor",
      tour17_desc: "Schwebe bei Tagesanbruch über das Westufer von Luxor.",
      tour18_title: "Karnak- & Luxor-Tempel",
      tour18_desc:
        "Wandle auf der Sphinxallee zwischen Ägyptens größten Tempeln.",
      tour19_title: "Habu-Tempel, Ramesseum & Deir El Medina",
      tour19_desc:
        "Entdecke die weniger besuchten Schätze von Luxors Westufer.",
      tour20_title: "Habu-Tempel, Ramesseum & Carters Haus",
      tour20_desc:
        "Erkunde den Ausgangspunkt der Entdeckung von Tutanchamuns Grab.",
      tour21_title: "Tagestour zu den Abu-Simbel-Tempeln",
      tour21_desc: "Reise zu den Kolossalstatuen Ramses' II. in Abu Simbel.",
      tour22_title: "Philae-Tempel, Unvollendeter Obelisk & Assuan-Staudamm",
      tour22_desc: "Besuche das Inselheiligtum von Philae und den Hochdamm.",

      // ── GALLERY CAPTIONS ──────────────────────────────────────────────
      gallery_caption_0: "Weiße Wüste — Sternenhimmel",
      gallery_caption_1: "Heißluftballons — Luxor",
      gallery_caption_2: "Die Große Sphinx — Gizeh",
      gallery_caption_3: "Kamelkarawane — Sonnenuntergang",
      gallery_caption_4: "Alte Hieroglyphen",
      gallery_caption_5: "Luxus Nilkreuzfahrt",

      pkg_eyebrow: "Tage & mehr",
      pkg_title: "Reisepakete",
      pkg_sub: "Intensive Reisen zu Ägyptens legendärsten Reisezielen.",
      pkg_see_more: "Mehr anzeigen",
      pkg_hotel: "4★ Hotel",
      pkg_guide: "Privater Guide",
      pkg_guide_sub: "Experte Ägyptologe",
      pkg_transfers: "Transfers",
      pkg_transfers_sub: "Alle Transporte",
      pkg_2days: "2 Tage",
      pkg_3days: "3 Tage",
      pkg_4days: "4 Tage",
      pkg_5days: "5 Tage",
      pkg_6days: "6 Tage",
      pkg_7days: "7 Tage",
      pkg_9days: "9 Tage",
      pkg_12days: "12 Tage",
      pkg_full_itin: "Vollständiges Programm",
      pkg_places_title: "Besuchte Orte",
      pkg_view: "Details ansehen",
      pkg1_title: "Luxor & Karnak Kulturtour",
      pkg1_desc: "Wandle zwischen den mächtigen Säulen von Karnak.",
      pkg1_1night: "1 Nacht",
      pkg2_title: "Weißwüsten-Safari",
      pkg2_desc: "Campe unter einer Milliarde Sterne.",
      pkg3_title: "Assuan Express",
      pkg3_desc: "Eine kuratierte Reise durch die Highlights von Assuan.",
      pkg3_2nights: "2 Nächte",
      pkg4_title: "Pfad der Heiligen Familie",
      pkg4_desc: "Folge den Spuren der Jungfrau Maria.",
      pkg4_3nights: "3 Nächte",
      pkg4_guide_sub: "Experte für religiöses Erbe",
      pkg5_title: "Kairo + Nilkreuzfahrt + Luxor + Assuan",
      pkg5_desc: "Das ultimative Ägypten-Erlebnis.",
      pkg5_hotel: "4★ Hotel + 4★ Nilkreuzfahrt",
      pkg5_5nights: "5 Nächte",
      pkg6_title: "Kairo + Luxor (Kurzprogramm)",
      pkg6_desc: "Die perfekte Kurzreise.",
      pkg6_4nights: "4 Nächte",
      pkg6_days: "5 Tage",
      pkg6_nights: "4 Nächte",
      pkg7_title: "Budget-Nilkreuzfahrt-Paket",
      pkg7_desc: "Alle Magie Ägyptens zu einem unschlagbaren Preis.",
      pkg7_hotel: "4★ Hotel + Budget-Nilkreuzfahrt",
      pkg7_6nights: "6 Nächte",
      pkg8_title: "Ägypten-Rundreise",
      pkg8_desc: "Eine umfassende Reise zu Ägyptens Highlights.",
      pkg9_title: "Kairo + Nil + Abu Simbel",
      pkg9_desc: "Ägyptens Kronjuwelen auf einer Reise.",
      pkg9_8nights: "8 Nächte",
      pkg10_title: "Ägypten + Scharm El-Scheich",
      pkg10_desc: "Das ultimative Erlebnis mit Entspannung am Roten Meer.",
      pkg10_hotel: "4★ Hotels + Kreuzfahrt + Resort",
      pkg10_11nights: "11 Nächte",
      pkg11_title: "Wüstenabenteuer — Siwa-Oase",
      pkg11_desc: "Entfliehe zur abgelegensten Oase Ägyptens.",
      pkg11_hotel: "4★ Öko-Lodge",
      pkg11_3nights: "3 Nächte",
      pkg11_guide_sub: "Wüstenexperte",
      offers_eyebrow: "Sonderangebote",
      offers_title: "Tour-Sonderangebote",
      offers_sub: "Eine nahtlose Verbindung aus Preis-Leistung und Erlebnis.",
      offers_popular: "Am beliebtesten",
      offer1_title: "Ägypten Essentials",
      offer1_days: "5 Tage / 4 Nächte",
      offer1_f1: "Kairo & Pyramiden-Tour",
      offer1_f2: "Eintritt Ägyptisches Museum",
      offer1_f3: "4★ Hotelunterkunft",
      offer1_f4: "Flughafentransfers",
      offer1_btn: "Paket wählen",
      offer2_title: "Pharaonen-Entdeckung",
      offer2_days: "8 Tage / 7 Nächte",
      offer2_f1: "Kairo + Luxor + Assuan",
      offer2_f2: "Nilkreuzfahrt (4 Nächte)",
      offer2_f3: "Heißluftballonfahrt",
      offer2_f4: "Privater Ägyptologe",
      offer2_btn: "Paket wählen",
      offer3_title: "Große Nilreise",
      offer3_days: "12 Tage / 11 Nächte",
      offer3_f1: "Alle wichtigen Stätten enthalten",
      offer3_f2: "Luxuriöse Nil-Dahabiyya",
      offer3_f3: "Abu Simbel per Flug",
      offer3_f4: "Rotes-Meer-Verlängerung",
      offer3_btn: "Paket wählen",
      gallery_eyebrow: "Eingefangene Momente",
      gallery_title: "Fotogalerie",
      gallery_invite:
        "Jede Reise verdient es, erinnert zu werden. Die atemberaubendsten Aufnahmen werden hier präsentiert.",
      why_eyebrow: "Warum mit uns reisen",
      why_title: "Gemacht für Neugierige",
      why1_title: "Preisgekrönte Guides",
      why1_desc: "Zertifizierte Ägyptologen mit Jahrzehnten an Erfahrung.",
      why2_title: "Sicher & geschützt",
      why2_desc: "Rund-um-die-Uhr-Support und vollständig versicherte Touren.",
      why3_title: "Maßgeschneiderte Reisen",
      why3_desc: "Jedes Programm individuell auf dein Tempo zugeschnitten.",
      why4_title: "Lokale Verbindungen",
      why4_desc: "Authentische Erlebnisse mit Familien Ägyptens.",
      contact_eyebrow: "Kontakt aufnehmen",
      contact_title: "Plane deine Reise",
      contact_sub: "Erzähle uns von deinem Traum.",
      contact_name: "Vollständiger Name",
      contact_phone: "Telefonnummer",
      contact_email: "E-Mail-Adresse",
      contact_whatsapp: "WhatsApp-Nummer",
      contact_subject: "Betreff (Tourname, Frage oder Anfrage)",
      contact_message: "Schreibe hier deine Nachricht...",
      contact_clear: "Löschen",
      contact_send: "Nachricht senden",
      contact_call_label: "Jederzeit anrufen",
      contact_email_label: "E-Mail",
      contact_wa_label: "WhatsApp",
      footer_quick: "Schnelllinks",
      footer_support: "Support",
      footer_newsletter: "Newsletter",
      footer_nl_text: "Reiseinspiration, monatlich geliefert.",
      footer_nl_placeholder: "Deine E-Mail-Adresse",
      footer_nl_btn: "Abonnieren",
      footer_links_home: "Startseite",
      footer_links_tours: "Tagestouren",
      footer_links_multi: "Mehrtagestouren",
      footer_links_dest: "Reiseziele",
      footer_links_offers: "Sonderangebote",
      footer_links_pkg: "Pakete",
      footer_links_gallery: "Galerie",
      footer_support_home: "Startseite",
      footer_support_contact: "Kontakt",
      footer_support_why: "Warum wir",
      footer_copy: "© 2026 Alle Rechte vorbehalten | Gestaltet von",
      filter_cairo: "Kairo & Gizeh",
      filter_luxor: "Luxor",
      filter_aswan: "Assuan",
      filter_alexandria: "Alexandria",
      filter_fayoum: "Fayum",
      filter_luxor_aswan: "Luxor & Assuan",
      filter_other: "Andere",
      filter_see_all: "Alle anzeigen",

      notif_numbers_only: "Bitte nur Zahlen eingeben, keinen Text.",
      notif_full_name: "Bitte mindestens Vor- und Nachname eingeben.",
      notif_valid_email: "Bitte eine gültige E-Mail-Adresse eingeben.",
      notif_valid_email_sub:
        "Bitte eine gültige E-Mail-Adresse zum Abonnieren eingeben.",
      notif_fill_fields: "Bitte alle erforderlichen Felder korrekt ausfüllen.",
      notif_msg_sent:
        "Nachricht gesendet! Wir melden uns innerhalb von 24 Stunden.",
      notif_form_cleared: "Formular erfolgreich geleert.",
      notif_nl_cleared: "Newsletter-Feld geleert.",
      notif_nl_ready: "Abonnement bereit! Ihre Mail-App öffnet sich gleich.",
      notif_email_required: "Bitte E-Mail-Adresse zum Abonnieren eingeben.",
      notif_pkg_selected:
        "Paket ausgewählt! Bitte Kontaktformular unten ausfüllen.",
      filter_all: "Alle",
    },

    es: {
      dir: "ltr",
      lang: "es",
      label: "ES",
      nav_home: "Inicio",
      nav_destinations: "Destinos",
      nav_tours: "Circuitos",
      nav_packages: "Paquetes",
      nav_offers: "Ofertas especiales",
      nav_gallery: "Galería",
      nav_why: "Por qué elegirnos",
      nav_contact: "Contacto",
      nav_book: "RESERVAR",
      hero_h1_line1: "Descubre Egipto con las",
      hero_h1_accent: "Mejores Experiencias",
      hero_h1_line2: "de Viaje",
      hero_sub:
        "Desde las eternas Pirámides de Giza hasta las aguas turquesas del Mar Rojo — diseña un viaje inolvidable.",
      hero_btn_dest: "Ver destinos",
      hero_btn_tours: "Explorar circuitos",
      dest_eyebrow: "Donde la maravilla te espera",
      dest_title: "Destinos emblemáticos",
      dest_sub:
        "Desde capitales vibrantes hasta paraísos submarinos — descubre Egipto.",
      dest_cairo_tours: "24 circuitos",
      dest_hurghada_tours: "12 circuitos",
      dest_sharm_tours: "18 circuitos",
      dest_aswan_tours: "9 circuitos",
      tours_eyebrow: "Medio día y día completo",
      tours_title: "Circuitos",
      tours_sub:
        "Viajes cuidadosamente seleccionados dirigidos por guías galardonados.",
      tours_see_more: "Ver más",
      tours_per_person: "por persona",
      tours_half_day: "Medio día",
      tours_full_day: "Día completo",
      tours_price_includes: "El precio incluye",
      tours_private_guide: "Guía privado",
      tours_guide_sub: "Egiptólogo experto",
      tours_transfers: "Traslados",
      tours_transfers_sub: "Todo el transporte",
      tours_hours_4: "~4 horas",
      tours_hours_8: "~8 horas",
      tours_hours_3: "Crucero al atardecer",
      tours_hours_10: "~10 horas",
      tours_hours_5: "~5 horas",
      tours_hours_1: "Muy temprano",
      tours_view_details: "Ver detalles",
      tour1_title: "Pirámides y Esfinge de Giza",
      tour1_desc: "Descubre las Grandes Pirámides y la legendaria Esfinge.",
      tour2_title: "Gran Museo Egipcio",
      tour2_desc: "Explora el Gran Museo Egipcio.",
      tour3_title: "Museo Egipcio",
      tour3_desc:
        "Adéntrate en la mayor colección de artefactos del antiguo Egipto.",
      tour4_title: "Monasterio Cueva de San Samaan",
      tour4_desc: "Descubre la iglesia rupestre de San Samaan.",
      tour5_title: "Excursión a los oasis de Fayum",
      tour5_desc: "Explora las maravillas naturales del oasis de Fayum.",
      tour6_title: "Crucero en Feluca al atardecer",
      tour6_desc:
        "Navega por el eterno Nilo a bordo de una feluca tradicional.",
      tour7_title: "Pirámides de Giza, Esfinge, Menfis y Saqqara",
      tour7_desc: "Explora las Pirámides y la Pirámide Escalonada de Djoser.",
      tour8_title: "Tour Pirámides de Saqqara y Dahshur",
      tour8_desc: "Retrocede a los orígenes de la historia de las pirámides.",
      tour9_title:
        "Ciudadela de Salah El-Din, El Cairo Antiguo y Khan El Khalili",
      tour9_desc: "Sumérgete en el corazón histórico de El Cairo.",
      tour10_title: "Ciudadela, Catacumbas, Serapéum y Columna de Pompeyo",
      tour10_desc: "Recorre las capas de la antigua Alejandría.",
      tour11_title: "Pirámides de Giza y Gran Museo Egipcio",
      tour11_desc:
        "Vive dos de las grandes maravillas de Egipto en un solo día.",
      tour12_title: "Pirámides de Giza y Museo Egipcio",
      tour12_desc:
        "Maravíllate ante las Pirámides y los tesoros de Tutankamón.",
      tour13_title: "Menfis, Saqqara y el Gran Museo Egipcio",
      tour13_desc: "Un viaje por miles de años de civilización.",
      tour14_title: "Museo Egipcio, El Cairo Copto y la Ciudadela",
      tour14_desc: "Un completo circuito cultural por El Cairo.",
      tour15_title: "NMEC, El Cairo Copto y la Ciudadela",
      tour15_desc: "Descubre el Museo Nacional de la Civilización Egipcia.",
      tour16_title: "Valle de los Reyes, Hatshepsut y Colosos de Memnón",
      tour16_desc: "Recorre las tumbas reales del Valle de los Reyes.",
      tour17_title: "Vuelo en Globo al Amanecer — Luxor",
      tour17_desc: "Flota sobre la orilla oeste de Luxor al amanecer.",
      tour18_title: "Templos de Karnak y Luxor",
      tour18_desc:
        "Recorre la avenida de esfinges entre los dos grandes templos.",
      tour19_title: "Templo de Habu, Ramesseum y Deir El Medina",
      tour19_desc: "Descubre las joyas de la orilla oeste de Luxor.",
      tour20_title: "Templo de Habu, Ramesseum y Casa de Carter",
      tour20_desc:
        "Explora la base desde la que se descubrió la tumba de Tutankamón.",
      tour21_title: "Visita a los Templos de Abu Simbel",
      tour21_desc: "Viaja a los templos de Ramsés II en Abu Simbel.",
      tour22_title: "Templo de Filae, Obelisco Inacabado y Presa de Asuán",
      tour22_desc: "Visita el santuario insular de Filae y la Gran Presa.",

      // ── GALLERY CAPTIONS ──────────────────────────────────────────────
      gallery_caption_0: "Desierto Blanco — Cielo Estrellado",
      gallery_caption_1: "Globos Aerostáticos — Luxor",
      gallery_caption_2: "La Gran Esfinge — Giza",
      gallery_caption_3: "Caravana de Camellos — Atardecer",
      gallery_caption_4: "Jeroglíficos Antiguos",
      gallery_caption_5: "Crucero de Lujo por el Nilo",

      pkg_eyebrow: "Días y más",
      pkg_title: "Paquetes turísticos",
      pkg_sub: "Viajes inmersivos por los destinos más legendarios de Egipto.",
      pkg_see_more: "Ver más",
      pkg_hotel: "Hotel 4★",
      pkg_guide: "Guía privado",
      pkg_guide_sub: "Egiptólogo experto",
      pkg_transfers: "Traslados",
      pkg_transfers_sub: "Todo el transporte",
      pkg_2days: "2 días",
      pkg_3days: "3 días",
      pkg_4days: "4 días",
      pkg_5days: "5 días",
      pkg_6days: "6 días",
      pkg_7days: "7 días",
      pkg_9days: "9 días",
      pkg_12days: "12 días",
      pkg_full_itin: "Programa completo",
      pkg_places_title: "Lugares incluidos",
      pkg_view: "Ver detalles",
      pkg1_title: "Tour Patrimonio de Luxor y Karnak",
      pkg1_desc: "Pasea entre las imponentes columnas de Karnak.",
      pkg1_1night: "1 noche",
      pkg2_title: "Safari por el Desierto Blanco",
      pkg2_desc: "Acampa bajo mil millones de estrellas.",
      pkg3_title: "Asuán Express",
      pkg3_desc: "Un recorrido por lo mejor de Asuán.",
      pkg3_2nights: "2 noches",
      pkg4_title: "Ruta de la Sagrada Familia",
      pkg4_desc: "Sigue los pasos de la Virgen María.",
      pkg4_3nights: "3 noches",
      pkg4_guide_sub: "Experto en patrimonio religioso",
      pkg5_title: "El Cairo + Crucero por el Nilo + Luxor + Asuán",
      pkg5_desc: "La experiencia egipcia definitiva.",
      pkg5_hotel: "Hotel 4★ + Crucero Nilo 4★",
      pkg5_5nights: "5 noches",
      pkg6_title: "El Cairo + Luxor (Programa corto)",
      pkg6_desc: "La escapada corta perfecta.",
      pkg6_4nights: "4 noches",
      pkg6_days: "5 días",
      pkg6_nights: "4 noches",
      pkg7_title: "Paquete Crucero por el Nilo Económico",
      pkg7_desc: "Toda la magia de Egipto a un precio inmejorable.",
      pkg7_hotel: "Hotel 4★ + Crucero económico",
      pkg7_6nights: "6 noches",
      pkg8_title: "Paquete Vuelta a Egipto",
      pkg8_desc: "Un viaje exhaustivo por los grandes atractivos de Egipto.",
      pkg9_title: "El Cairo + Nilo + Abu Simbel",
      pkg9_desc: "Las joyas de la corona de Egipto en un solo viaje.",
      pkg9_8nights: "8 noches",
      pkg10_title: "Egipto + Sharm El Sheikh",
      pkg10_desc: "La experiencia total con relajación en el Mar Rojo.",
      pkg10_hotel: "Hoteles 4★ + Crucero + Resort",
      pkg10_11nights: "11 noches",
      pkg11_title: "Aventura Desértica — Oasis de Siwa",
      pkg11_desc: "Escápate al oasis más remoto de Egipto.",
      pkg11_hotel: "Ecolodge 4★",
      pkg11_3nights: "3 noches",
      pkg11_guide_sub: "Experto del desierto",
      offers_eyebrow: "Ofertas especiales",
      offers_title: "Ofertas especiales de circuitos",
      offers_sub: "Una mezcla perfecta de valor y experiencia.",
      offers_popular: "El más popular",
      offer1_title: "Egipto esencial",
      offer1_days: "5 días / 4 noches",
      offer1_f1: "Tour El Cairo y Pirámides",
      offer1_f2: "Entrada al Museo Egipcio",
      offer1_f3: "Alojamiento hotel 4★",
      offer1_f4: "Traslados al aeropuerto",
      offer1_btn: "Elegir este paquete",
      offer2_title: "Descubrimiento de los Faraones",
      offer2_days: "8 días / 7 noches",
      offer2_f1: "El Cairo + Luxor + Asuán",
      offer2_f2: "Crucero por el Nilo (4 noches)",
      offer2_f3: "Vuelo en globo aerostático",
      offer2_f4: "Egiptólogo privado",
      offer2_btn: "Elegir este paquete",
      offer3_title: "Gran Viaje por el Nilo",
      offer3_days: "12 días / 11 noches",
      offer3_f1: "Todos los grandes sitios incluidos",
      offer3_f2: "Dahabiya de lujo por el Nilo",
      offer3_f3: "Abu Simbel en avión",
      offer3_f4: "Extensión al Mar Rojo",
      offer3_btn: "Elegir este paquete",
      gallery_eyebrow: "Momentos capturados",
      gallery_title: "Galería de fotos",
      gallery_invite:
        "Cada viaje merece ser recordado. Las fotos más impresionantes se mostrarán aquí.",
      why_eyebrow: "Por qué viajar con nosotros",
      why_title: "Hecho para los curiosos",
      why1_title: "Guías premiados",
      why1_desc: "Egiptólogos certificados con décadas de experiencia.",
      why2_title: "Seguro y confiable",
      why2_desc: "Asistencia 24/7 y circuitos totalmente asegurados.",
      why3_title: "Viajes a medida",
      why3_desc: "Cada itinerario diseñado en torno a tu ritmo.",
      why4_title: "Conexiones locales",
      why4_desc: "Experiencias auténticas con familias de Egipto.",
      contact_eyebrow: "Ponte en contacto",
      contact_title: "Planifica tu viaje",
      contact_sub: "Cuéntanos tu sueño.",
      contact_name: "Nombre completo",
      contact_phone: "Número de teléfono",
      contact_email: "Correo electrónico",
      contact_whatsapp: "Número de WhatsApp",
      contact_subject: "Asunto (nombre del circuito, pregunta o solicitud)",
      contact_message: "Escribe tu mensaje aquí...",
      contact_clear: "Borrar",
      contact_send: "Enviar mensaje",
      contact_call_label: "Llámanos en cualquier momento",
      contact_email_label: "Correo electrónico",
      contact_wa_label: "WhatsApp",
      footer_quick: "Enlaces rápidos",
      footer_support: "Soporte",
      footer_newsletter: "Boletín",
      footer_nl_text: "Inspiración de viaje, entregada mensualmente.",
      footer_nl_placeholder: "Tu correo electrónico",
      footer_nl_btn: "Suscribirse",
      footer_links_home: "Inicio",
      footer_links_tours: "Circuitos de día",
      footer_links_multi: "Circuitos de varios días",
      footer_links_dest: "Destinos",
      footer_links_offers: "Ofertas especiales",
      footer_links_pkg: "Paquetes",
      footer_links_gallery: "Galería",
      footer_support_home: "Inicio",
      footer_support_contact: "Contacto",
      footer_support_why: "Por qué elegirnos",
      footer_copy: "© 2026 Todos los derechos reservados | Diseñado por",
      filter_cairo: "El Cairo y Giza",
      filter_luxor: "Luxor",
      filter_aswan: "Asuán",
      filter_alexandria: "Alejandría",
      filter_fayoum: "Fayum",
      filter_luxor_aswan: "Luxor y Asuán",
      filter_other: "Otro",
      filter_see_all: "Ver todo",

      notif_numbers_only: "Por favor, ingrese solo números, no texto.",
      notif_full_name: "Por favor, ingrese al menos nombre y apellido.",
      notif_valid_email: "Por favor, ingrese un correo electrónico válido.",
      notif_valid_email_sub:
        "Por favor, ingrese un correo válido para suscribirse.",
      notif_fill_fields:
        "Por favor, complete todos los campos requeridos correctamente.",
      notif_msg_sent: "¡Mensaje enviado! Le responderemos en 24 horas.",
      notif_form_cleared: "Formulario borrado con éxito.",
      notif_nl_cleared: "Campo de boletín borrado.",
      notif_nl_ready:
        "¡Suscripción lista! Su aplicación de correo se abrirá pronto.",
      notif_email_required:
        "Por favor, ingrese su correo electrónico para suscribirse.",
      notif_pkg_selected:
        "¡Paquete seleccionado! Complete el formulario de contacto a continuación.",
      filter_all: "Todos",
    },
  };

  // ─────────────────────────────────────────────────────────────────────────
  // LANGUAGE SWITCHER CSS
  // FIX #2: Removed flags (.nv-lang-flag elements removed from button)
  // FIX #3: Fixed button height with white-space:nowrap + min-width + line-height
  // FIX #4: Newsletter RTL fix included
  // ─────────────────────────────────────────────────────────────────────────
  const LANG_SWITCHER_CSS = `
    .nv-lang-switcher { position:relative; margin-left:0.5rem; flex-shrink:0; }

    /* FIX #3: fixed height, no wrapping, consistent across all languages */
    .nv-lang-btn {
      display:inline-flex;
      align-items:center;
      justify-content:center;
      gap:4px;
      background:rgba(255,255,255,0.12);
      border:1.5px solid rgba(255,255,255,0.28);
      color:#fff;
      font-family:inherit;
      font-size:0.78rem;
      font-weight:700;
      padding:0 14px;
      border-radius:9999px;
      cursor:pointer;
      transition:all 0.25s ease;
      letter-spacing:0.06em;
      white-space:nowrap;
      backdrop-filter:blur(4px);
      height:34px;
      min-width:54px;
      line-height:1;
      text-transform:uppercase;
    }
    .nv-lang-btn:hover { background:rgba(255,255,255,0.22); border-color:rgba(255,255,255,0.5); }
    .nv-lang-btn svg { transition:transform 0.22s ease; flex-shrink:0; }
    .nv-lang-btn.open svg { transform:rotate(180deg); }

    .nv-lang-dropdown {
      position:absolute;
      top:calc(100% + 10px);
      right:0;
      background:#fff;
      border-radius:14px;
      box-shadow:0 16px 48px -8px rgba(10,22,50,0.22),0 2px 8px rgba(0,0,0,0.06);
      min-width:150px;
      padding:6px;
      opacity:0;
      pointer-events:none;
      transform:translateY(-8px) scale(0.97);
      transform-origin:top right;
      transition:opacity 0.2s ease,transform 0.22s cubic-bezier(0.34,1.56,0.64,1);
      z-index:400;
      border:1px solid rgba(215,225,240,0.7);
    }
    .nv-lang-dropdown.open { opacity:1; pointer-events:all; transform:translateY(0) scale(1); }

    /* FIX #2: no flags in dropdown items either */
    .nv-lang-item {
      display:flex;
      align-items:center;
      gap:8px;
      width:100%;
      text-align:left;
      padding:9px 12px;
      font-family:inherit;
      font-size:0.84rem;
      font-weight:500;
      color:hsl(215,60%,12%);
      background:none;
      border:none;
      border-radius:9px;
      cursor:pointer;
      transition:background 0.15s ease,color 0.15s ease;
      white-space:nowrap;
    }
    .nv-lang-item:hover { background:hsl(36,30%,95%); color:hsl(40,45%,28%); }
    .nv-lang-item.active { background:hsl(40,70%,92%); color:hsl(40,40%,22%); font-weight:700; }
    .nv-lang-item .nv-lang-check { margin-left:auto; color:hsl(40,65%,52%); opacity:0; font-size:0.85rem; }
    .nv-lang-item.active .nv-lang-check { opacity:1; }

    .nv-mobile-lang { padding:0.75rem 0; border-top:1px solid rgba(255,255,255,0.12); margin-top:0.5rem; }
    .nv-mobile-lang-label { font-size:0.72rem; text-transform:uppercase; letter-spacing:0.18em; color:hsl(40,65%,62%); font-weight:600; margin-bottom:0.6rem; }
    .nv-mobile-lang-btns { display:flex; flex-wrap:wrap; gap:0.5rem; }

    /* FIX #3: mobile lang buttons also fixed height */
    .nv-mobile-lang-btn {
      display:inline-flex;
      align-items:center;
      justify-content:center;
      background:rgba(255,255,255,0.08);
      border:1.5px solid rgba(255,255,255,0.2);
      color:rgba(255,255,255,0.8);
      font-family:inherit;
      font-size:0.82rem;
      font-weight:600;
      padding:0 14px;
      height:32px;
      border-radius:9999px;
      cursor:pointer;
      transition:all 0.2s ease;
      white-space:nowrap;
      letter-spacing:0.04em;
      text-transform:uppercase;
    }
    .nv-mobile-lang-btn:hover,.nv-mobile-lang-btn.active {
      background:hsl(40,70%,92%);
      border-color:hsl(40,65%,52%);
      color:hsl(40,40%,20%);
    }

    html[dir="rtl"] .nv-lang-dropdown {left:0; transform-origin:top left; }
    html[dir="rtl"] .nv-lang-item .nv-lang-check { margin-left:0; margin-right:auto; }
    html[dir="rtl"] .nav-inner { flex-direction:row-reverse; }
    html[dir="rtl"] .nav-links { flex-direction:row-reverse; }
    html[dir="rtl"] .mobile-menu ul { text-align:right; }
    html[dir="rtl"] .nv-mobile-lang-btns { flex-direction:row-reverse; }

    /* FIX #4: Newsletter RTL — proper direction fix */
    html[dir="rtl"] .newsletter-form { flex-direction:row !important; }
    html[dir="rtl"] .newsletter-form input {
      border-radius:0 9999px 9999px 0 !important;
      text-align:right !important;
      direction:rtl !important;
    }
    html[dir="rtl"] .newsletter-form button[type="submit"] {
      border-radius:9999px 0 0 9999px !important;
    }
    html[dir="rtl"] .newsletter-form .nl-clear-btn,
    html[dir="rtl"] #clearNlBtn {
      right:auto !important;
      left:110px !important;
    }
  `;

  function injectCSS() {
    var style = document.createElement("style");
    style.id = "nv-trans-styles";
    style.textContent = LANG_SWITCHER_CSS;
    document.head.appendChild(style);
  }

  // NAV LINKS: match by href
  var NAV_HREF_MAP = {
    "#home": "nav_home",
    "#destinations": "nav_destinations",
    "#tours": "nav_tours",
    "#packages": "nav_packages",
    "#offers": "nav_offers",
    "#gallery": "nav_gallery",
    "#why": "nav_why",
    "#contact": "nav_contact",
  };

  function setNavLinkText(a, text) {
    var nodes = Array.from(a.childNodes);
    var textNode = nodes.find(function (n) {
      return n.nodeType === Node.TEXT_NODE && n.textContent.trim().length > 0;
    });
    if (textNode) {
      textNode.textContent = text;
    } else {
      a.insertBefore(document.createTextNode(text), a.firstChild);
    }
  }

  function buildSwitcher() {
    var navInner = document.querySelector(".nav-inner");
    if (!navInner) return;

    var switcher = document.createElement("div");
    switcher.className = "nv-lang-switcher";

    var btn = document.createElement("button");
    btn.className = "nv-lang-btn";
    btn.setAttribute("aria-label", "Select language");
    btn.setAttribute("aria-haspopup", "true");
    btn.setAttribute("aria-expanded", "false");
    // FIX #2: No flag span — only label + chevron
    btn.innerHTML =
      '<span class="nv-lang-label-current">EN</span>' +
      '<svg width="10" height="10" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg>';

    var dropdown = document.createElement("div");
    dropdown.className = "nv-lang-dropdown";
    dropdown.setAttribute("role", "listbox");

    Object.keys(TRANSLATIONS).forEach(function (code) {
      var t = TRANSLATIONS[code];
      var item = document.createElement("button");
      item.className = "nv-lang-item" + (code === "en" ? " active" : "");
      item.setAttribute("role", "option");
      item.dataset.lang = code;
      // FIX #2: No flag — just label text + checkmark
      item.innerHTML =
        "<span>" + t.label + "</span>" + '<span class="nv-lang-check">✓</span>';
      item.addEventListener("click", function () {
        applyLanguage(code);
        closeDropdown();
      });
      dropdown.appendChild(item);
    });

    switcher.appendChild(btn);
    switcher.appendChild(dropdown);

    var hamburger = navInner.querySelector(".hamburger");
    if (hamburger) {
      navInner.insertBefore(switcher, hamburger);
    } else {
      navInner.appendChild(switcher);
    }

    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      dropdown.classList.contains("open") ? closeDropdown() : openDropdown();
    });
    document.addEventListener("click", closeDropdown);
    dropdown.addEventListener("click", function (e) {
      e.stopPropagation();
    });

    function openDropdown() {
      dropdown.classList.add("open");
      btn.classList.add("open");
      btn.setAttribute("aria-expanded", "true");
    }
    function closeDropdown() {
      dropdown.classList.remove("open");
      btn.classList.remove("open");
      btn.setAttribute("aria-expanded", "false");
    }

    // Mobile
    var mobileMenu = document.getElementById("mobileMenu");
    if (mobileMenu) {
      var ul = mobileMenu.querySelector("ul");
      if (ul) {
        var mobileLangLi = document.createElement("li");
        mobileLangLi.className = "nv-mobile-lang";
        mobileLangLi.innerHTML =
          '<p class="nv-mobile-lang-label">Language / اللغة</p><div class="nv-mobile-lang-btns"></div>';
        var btnsWrap = mobileLangLi.querySelector(".nv-mobile-lang-btns");
        Object.keys(TRANSLATIONS).forEach(function (code) {
          var t = TRANSLATIONS[code];
          var mBtn = document.createElement("button");
          mBtn.className =
            "nv-mobile-lang-btn" + (code === "en" ? " active" : "");
          mBtn.dataset.lang = code;
          // FIX #2: No flag in mobile buttons either
          mBtn.textContent = t.label;
          mBtn.addEventListener("click", function () {
            applyLanguage(code);
            var hamburgerEl = document.getElementById("hamburger");
            var mobileMenuEl = document.getElementById("mobileMenu");
            if (hamburgerEl) hamburgerEl.classList.remove("open");
            if (mobileMenuEl) mobileMenuEl.classList.remove("open");
          });
          btnsWrap.appendChild(mBtn);
        });
        ul.appendChild(mobileLangLi);
      }
    }
  }

  // ── APPLY LANGUAGE ────────────────────────────────────────────────────────
  function applyLanguage(code) {
    var t = TRANSLATIONS[code];
    if (!t) return;
    try {
      localStorage.setItem("nv_lang", code);
    } catch (e) {}

    document.documentElement.dir = t.dir;
    document.documentElement.lang = t.lang;

    // FIX #2: Only update label, no flag
    var labelEl = document.querySelector(".nv-lang-label-current");
    if (labelEl) labelEl.textContent = t.label;

    document.querySelectorAll(".nv-lang-item").forEach(function (item) {
      item.classList.toggle("active", item.dataset.lang === code);
    });
    document.querySelectorAll(".nv-mobile-lang-btn").forEach(function (b) {
      b.classList.toggle("active", b.dataset.lang === code);
    });

    applyText(t);

    // FIX #4: Apply newsletter RTL fix via JS as well (belt-and-suspenders)
    fixNewsletterRTL(t.dir === "rtl");
  }

  // FIX #4: Newsletter RTL fix
  function fixNewsletterRTL(isRTL) {
    var form = document.querySelector(".newsletter-form");
    if (!form) return;
    var input = form.querySelector("input");
    var submitBtn = form.querySelector('button[type="submit"]');
    var clearBtn = form.querySelector(".nl-clear-btn, #clearNlBtn");

    if (isRTL) {
      form.style.flexDirection = "row"; // ← مش row-reverse
      form.style.direction = "rtl";
      if (input) {
        input.style.borderRadius = "0 9999px 9999px 0";
        input.style.textAlign = "right";
        input.style.direction = "rtl";
      }
      if (submitBtn) submitBtn.style.borderRadius = "9999px 0 0 9999px";
      if (clearBtn) {
        clearBtn.style.right = "auto";
        clearBtn.style.left = "110px";
      }
    } else {
      form.style.flexDirection = "row";
      form.style.direction = "";
      if (input) {
        input.style.borderRadius = "9999px 0 0 9999px";
        input.style.textAlign = "left";
        input.style.direction = "ltr";
      }
      if (submitBtn) submitBtn.style.borderRadius = "0 9999px 9999px 0";
      if (clearBtn) {
        clearBtn.style.left = "auto";
        clearBtn.style.right = "110px";
      }
    }
  }

  function applyText(t) {
    // ── NAVBAR ────────────────────────────────────────────────────────────
    document.querySelectorAll(".nav-links a").forEach(function (a) {
      var href = a.getAttribute("href");
      if (!href) return;
      if (a.classList.contains("nv-lang-btn")) return;
      if (a.classList.contains("nav-cta") || a.classList.contains("btn-gold")) {
        setNavLinkText(a, t.nav_book);
        return;
      }
      var key = NAV_HREF_MAP[href];
      if (key && t[key]) setNavLinkText(a, t[key]);
    });

    document
      .querySelectorAll(".mobile-menu .mobile-link")
      .forEach(function (a) {
        var href = a.getAttribute("href");
        if (!href) return;
        if (a.classList.contains("btn-gold")) {
          a.textContent = t.nav_book;
          return;
        }
        var key = NAV_HREF_MAP[href];
        if (key && t[key]) a.textContent = t[key];
      });

    // ── HERO ──────────────────────────────────────────────────────────────
    var heroH1 = document.querySelector("section#home h1");
    if (heroH1)
      heroH1.innerHTML =
        t.hero_h1_line1 +
        '<br><em class="accent">' +
        t.hero_h1_accent +
        "</em> " +
        t.hero_h1_line2;

    var heroSub = document.querySelector(".hero-sub");
    if (heroSub) heroSub.textContent = t.hero_sub;

    var heroBtns = document.querySelectorAll(".hero-btns a");
    if (heroBtns[0]) heroBtns[0].textContent = t.hero_btn_dest;
    if (heroBtns[1]) heroBtns[1].textContent = t.hero_btn_tours;

    // ── DESTINATIONS ──────────────────────────────────────────────────────
    var destSection = document.querySelector("section#destinations");
    if (destSection) {
      var ey = destSection.querySelector(".eyebrow");
      if (ey) ey.textContent = t.dest_eyebrow;
      var h2 = destSection.querySelector("h2");
      if (h2) h2.textContent = t.dest_title;
      var sub = destSection.querySelector(".section-sub");
      if (sub) sub.textContent = t.dest_sub;
      var counts = destSection.querySelectorAll(".tours-count");
      var cv = [
        t.dest_cairo_tours,
        t.dest_hurghada_tours,
        t.dest_sharm_tours,
        t.dest_aswan_tours,
      ];
      counts.forEach(function (el, i) {
        if (cv[i]) el.textContent = cv[i];
      });
    }

    // ── TOURS ─────────────────────────────────────────────────────────────
    var toursSection = document.querySelector("section#tours");
    if (toursSection) {
      var ey = toursSection.querySelector(".eyebrow");
      if (ey) ey.textContent = t.tours_eyebrow;
      var h2 = toursSection.querySelector("h2");
      if (h2) h2.textContent = t.tours_title;
      var sub = toursSection.querySelector(".section-sub");
      if (sub) sub.textContent = t.tours_sub;
      toursSection.querySelectorAll(".cta-see-more").forEach(function (btn) {
        btn.textContent = t.tours_see_more;
      });

      var tourData = [
        { ti: "tour1_title", de: "tour1_desc" },
        { ti: "tour2_title", de: "tour2_desc" },
        { ti: "tour3_title", de: "tour3_desc" },
        { ti: "tour4_title", de: "tour4_desc" },
        { ti: "tour5_title", de: "tour5_desc" },
        { ti: "tour6_title", de: "tour6_desc" },
        { ti: "tour7_title", de: "tour7_desc" },
        { ti: "tour8_title", de: "tour8_desc" },
        { ti: "tour9_title", de: "tour9_desc" },
        { ti: "tour10_title", de: "tour10_desc" },
        { ti: "tour11_title", de: "tour11_desc" },
        { ti: "tour12_title", de: "tour12_desc" },
        { ti: "tour13_title", de: "tour13_desc" },
        { ti: "tour14_title", de: "tour14_desc" },
        { ti: "tour15_title", de: "tour15_desc" },
        { ti: "tour16_title", de: "tour16_desc" },
        { ti: "tour17_title", de: "tour17_desc" },
        { ti: "tour18_title", de: "tour18_desc" },
        { ti: "tour19_title", de: "tour19_desc" },
        { ti: "tour20_title", de: "tour20_desc" },
        { ti: "tour21_title", de: "tour21_desc" },
        { ti: "tour22_title", de: "tour22_desc" },
      ];
      toursSection.querySelectorAll(".tour-card").forEach(function (card, i) {
        if (!tourData[i]) return;
        var h3 = card.querySelector("h3");
        var p = card.querySelector(".tour-body > p");
        var badge = card.querySelector(".price-label");
        var viewBtn = card.querySelector(".btn-primary");
        var incTitle = card.querySelector(".pkg-includes-title");
        if (h3 && t[tourData[i].ti]) h3.textContent = t[tourData[i].ti];
        if (p && t[tourData[i].de]) p.textContent = t[tourData[i].de];
        if (badge) badge.textContent = t.tours_per_person;
        if (viewBtn) viewBtn.textContent = t.tours_view_details;
        if (incTitle) incTitle.textContent = t.tours_price_includes;
        card.querySelectorAll(".pkg-inc-item").forEach(function (item) {
          var strong = item.querySelector("strong");
          var span = item.querySelector("span");
          if (!strong || !span) return;
          var txt = strong.textContent.trim().toLowerCase();
          if (
            txt.includes("guide") ||
            txt.includes("مرشد") ||
            txt.includes("führer") ||
            txt.includes("guía")
          ) {
            strong.textContent = t.tours_private_guide;
            span.textContent = t.tours_guide_sub;
          } else if (
            txt.includes("transfer") ||
            txt.includes("نقل") ||
            txt.includes("traslado")
          ) {
            strong.textContent = t.tours_transfers;
            span.textContent = t.tours_transfers_sub;
          }
        });
      });
    }

    // ── PACKAGES ──────────────────────────────────────────────────────────
    var pkgSection = document.querySelector("section#packages");
    if (pkgSection) {
      var ey = pkgSection.querySelector(".eyebrow");
      if (ey) ey.textContent = t.pkg_eyebrow;
      var h2 = pkgSection.querySelector("h2");
      if (h2) h2.textContent = t.pkg_title;
      var sub = pkgSection.querySelector(".section-sub");
      if (sub) sub.textContent = t.pkg_sub;
      pkgSection.querySelectorAll(".cta-see-more").forEach(function (btn) {
        btn.textContent = t.pkg_see_more;
      });

      var pkgData = [
        { ti: "pkg1_title", de: "pkg1_desc" },
        { ti: "pkg2_title", de: "pkg2_desc" },
        { ti: "pkg3_title", de: "pkg3_desc" },
        { ti: "pkg4_title", de: "pkg4_desc" },
        { ti: "pkg5_title", de: "pkg5_desc" },
        { ti: "pkg6_title", de: "pkg6_desc" },
        { ti: "pkg7_title", de: "pkg7_desc" },
        { ti: "pkg8_title", de: "pkg8_desc" },
        { ti: "pkg9_title", de: "pkg9_desc" },
        { ti: "pkg10_title", de: "pkg10_desc" },
        { ti: "pkg11_title", de: "pkg11_desc" },
      ];
      pkgSection.querySelectorAll(".tour-card").forEach(function (card, i) {
        if (!pkgData[i]) return;
        var h3 = card.querySelector("h3");
        var desc = card.querySelector(
          ".tour-body > p:not(.pkg-includes-title):not(.pkg-places-title)",
        );
        var viewBtn = card.querySelector(".btn-primary");
        var placesTitle = card.querySelector(".pkg-places-title");
        var incTitle = card.querySelector(".pkg-includes-title");
        if (h3 && t[pkgData[i].ti]) h3.textContent = t[pkgData[i].ti];
        if (desc && t[pkgData[i].de]) desc.textContent = t[pkgData[i].de];
        if (viewBtn) viewBtn.textContent = t.pkg_view;
        if (placesTitle) {
          var nodes = Array.from(placesTitle.childNodes).filter(function (n) {
            return n.nodeType === Node.TEXT_NODE;
          });
          if (nodes[0]) nodes[0].textContent = " " + t.pkg_places_title;
        }
        if (incTitle) incTitle.textContent = t.tours_price_includes;
        card.querySelectorAll(".pkg-inc-item").forEach(function (item) {
          var strong = item.querySelector("strong");
          var span = item.querySelector("span");
          if (!strong || !span) return;
          var txt = strong.textContent.trim().toLowerCase();
          if (
            txt.includes("hotel") ||
            txt.includes("lodge") ||
            txt.includes("eco")
          ) {
            strong.textContent = t.pkg_hotel;
          } else if (txt.includes("guide") || txt.includes("مرشد")) {
            strong.textContent = t.pkg_guide;
            span.textContent = t.pkg_guide_sub;
          } else if (txt.includes("transfer") || txt.includes("نقل")) {
            strong.textContent = t.pkg_transfers;
            span.textContent = t.pkg_transfers_sub;
          }
        });
      });
    }

    // ── SPECIAL OFFERS ────────────────────────────────────────────────────
    var offersSection = document.querySelector("section#offers");
    if (offersSection) {
      var ey = offersSection.querySelector(".eyebrow");
      if (ey) ey.textContent = t.offers_eyebrow;
      var h2 = offersSection.querySelector("h2");
      if (h2) h2.textContent = t.offers_title;
      var sub = offersSection.querySelector(".section-sub");
      if (sub) sub.textContent = t.offers_sub;
      var badge = offersSection.querySelector(".pkg-badge");
      if (badge) badge.textContent = t.offers_popular;

      var offerData = [
        {
          ti: "offer1_title",
          da: "offer1_days",
          bt: "offer1_btn",
          fe: ["offer1_f1", "offer1_f2", "offer1_f3", "offer1_f4"],
        },
        {
          ti: "offer2_title",
          da: "offer2_days",
          bt: "offer2_btn",
          fe: ["offer2_f1", "offer2_f2", "offer2_f3", "offer2_f4"],
        },
        {
          ti: "offer3_title",
          da: "offer3_days",
          bt: "offer3_btn",
          fe: ["offer3_f1", "offer3_f2", "offer3_f3", "offer3_f4"],
        },
      ];
      offersSection.querySelectorAll(".pkg-card").forEach(function (card, i) {
        if (!offerData[i]) return;
        var h3 = card.querySelector("h3");
        if (h3) h3.textContent = t[offerData[i].ti] || "";
        var days = card.querySelector(".pkg-days");
        if (days) days.textContent = t[offerData[i].da] || "";
        var btn = card.querySelector("button");
        if (btn) btn.textContent = t[offerData[i].bt] || "";
        var features = card.querySelectorAll(".pkg-features li");
        features.forEach(function (li, fi) {
          var key = offerData[i].fe[fi];
          if (key && t[key]) {
            var svg = li.querySelector("svg");
            li.textContent = t[key];
            if (svg) li.prepend(svg);
          }
        });
      });
    }

    // ── GALLERY ───────────────────────────────────────────────────────────
    // FIX #1: Translate slide captions
    var gallerySection = document.querySelector("section#gallery");
    if (gallerySection) {
      var ey = gallerySection.querySelector(".eyebrow");
      if (ey) ey.textContent = t.gallery_eyebrow;
      var h2 = gallerySection.querySelector("h2");
      if (h2) h2.textContent = t.gallery_title;
      var inv = gallerySection.querySelector(".gallery-invite");
      if (inv) inv.textContent = t.gallery_invite;

      // Translate each slide caption by data-index
      gallerySection.querySelectorAll(".slide").forEach(function (slide) {
        var idx = parseInt(slide.dataset.index);
        var caption = slide.querySelector(".slide-caption");
        if (caption && !isNaN(idx)) {
          var key = "gallery_caption_" + idx;
          if (t[key]) caption.textContent = t[key];
        }
      });
    }

    // ── WHY US ────────────────────────────────────────────────────────────
    var whySection = document.querySelector("section#why");
    if (whySection) {
      var ey = whySection.querySelector(".eyebrow");
      if (ey) ey.textContent = t.why_eyebrow;
      var h2 = whySection.querySelector("h2");
      if (h2) h2.textContent = t.why_title;
      var whyData = [
        ["why1_title", "why1_desc"],
        ["why2_title", "why2_desc"],
        ["why3_title", "why3_desc"],
        ["why4_title", "why4_desc"],
      ];
      whySection.querySelectorAll(".why-card").forEach(function (card, i) {
        if (!whyData[i]) return;
        var h3 = card.querySelector("h3");
        if (h3) h3.textContent = t[whyData[i][0]] || "";
        var p = card.querySelector("p");
        if (p) p.textContent = t[whyData[i][1]] || "";
      });
    }

    // ── CONTACT ───────────────────────────────────────────────────────────
    var contactSection = document.querySelector("section#contact");
    if (contactSection) {
      var ey = contactSection.querySelector(".eyebrow");
      if (ey) ey.textContent = t.contact_eyebrow;
      var h2 = contactSection.querySelector("h2");
      if (h2) h2.textContent = t.contact_title;
      var sub = contactSection.querySelector(".section-sub");
      if (sub) sub.textContent = t.contact_sub;
      var nameI = contactSection.querySelector("#name");
      if (nameI) nameI.placeholder = t.contact_name;
      var phoneI = contactSection.querySelector("#phone");
      if (phoneI) phoneI.placeholder = t.contact_phone;
      var emailI = contactSection.querySelector('input[type="email"]');
      if (emailI) emailI.placeholder = t.contact_email;
      var waI = contactSection.querySelector("#whatsapp");
      if (waI) waI.placeholder = t.contact_whatsapp;
      var subjI = contactSection.querySelector(
        'input[placeholder*="Subject"],input[placeholder*="Asunto"],input[placeholder*="Betreff"],input[placeholder*="Objet"],input[placeholder*="موضوع"],input[placeholder*="Tour name"]',
      );
      if (subjI) subjI.placeholder = t.contact_subject;
      var msgI = contactSection.querySelector("textarea");
      if (msgI) msgI.placeholder = t.contact_message;
      var clearBtn = contactSection.querySelector("#clearContactBtn");
      if (clearBtn) {
        var tn = Array.from(clearBtn.childNodes).filter(function (n) {
          return n.nodeType === Node.TEXT_NODE;
        });
        if (tn[0]) tn[0].textContent = " " + t.contact_clear;
      }
      var sendBtn = contactSection.querySelector(".bton-gold");
      if (sendBtn) {
        var tn = Array.from(sendBtn.childNodes).find(function (n) {
          return n.nodeType === Node.TEXT_NODE;
        });
        if (tn) tn.textContent = t.contact_send + " ";
      }
      var infoLabels = contactSection.querySelectorAll(".info-label");
      var labelVals = [
        t.contact_call_label,
        t.contact_email_label,
        t.contact_wa_label,
      ];
      infoLabels.forEach(function (el, i) {
        if (labelVals[i]) el.textContent = labelVals[i];
      });
    }

    // ── FOOTER ────────────────────────────────────────────────────────────
    var footer = document.querySelector("footer.footer");
    if (footer) {
      var h4s = footer.querySelectorAll(
        ".footer-links h4, .footer-newsletter h4",
      );
      var h4v = [t.footer_quick, t.footer_support, t.footer_newsletter];
      h4s.forEach(function (h4, i) {
        if (h4v[i]) h4.textContent = h4v[i];
      });

      var nlP = footer.querySelector(".footer-newsletter p");
      if (nlP) nlP.textContent = t.footer_nl_text;
      var nlIn = footer.querySelector(".newsletter-form input");
      if (nlIn) nlIn.placeholder = t.footer_nl_placeholder;
      var nlBtn = footer.querySelector(
        '.newsletter-form button[type="submit"]',
      );
      if (nlBtn) nlBtn.textContent = t.footer_nl_btn;

      var FOOTER_LINK_MAP = {
        "#destinations": "footer_links_dest",
        "#tours": "footer_links_tours",
        "#packages": "footer_links_pkg",
        "#offers": "footer_links_offers",
        "#gallery": "footer_links_gallery",
      };
      var flSections = footer.querySelectorAll(".footer-links");
      if (flSections[0]) {
        flSections[0].querySelectorAll("a").forEach(function (a) {
          var href = a.getAttribute("href");
          var key = FOOTER_LINK_MAP[href];
          if (key && t[key]) a.textContent = t[key];
        });
      }

      var SUPPORT_LINK_MAP = {
        "#home": "footer_support_home",
        "#contact": "footer_support_contact",
        "#why": "footer_support_why",
      };
      if (flSections[1]) {
        flSections[1].querySelectorAll("a").forEach(function (a) {
          var href = a.getAttribute("href");
          var key = SUPPORT_LINK_MAP[href];
          if (key && t[key]) a.textContent = t[key];
        });
      }

      var copyP = footer.querySelector(".footer-bottom p");
      if (copyP) {
        var designerLink = copyP.querySelector("a");
        copyP.textContent = t.footer_copy + " ";
        if (designerLink) copyP.appendChild(designerLink);
      }
    }
    // ── FILTER DROPDOWNS ──────────────────────────────────────────────────
    // Update desktop filter dropdown labels
    document
      .querySelectorAll(".nv-filter-dropdown button[data-filter-key]")
      .forEach(function (btn) {
        var key = "filter_" + btn.dataset.filterKey;
        if (t[key]) btn.textContent = t[key];
      });
    // Update mobile filter sub-buttons
    document
      .querySelectorAll("button[data-mob-filter-key]")
      .forEach(function (btn) {
        var key = "filter_" + btn.dataset.mobFilterKey;
        if (t[key]) btn.textContent = t[key];
      });
    // Update "See All" buttons in filter dropdowns
    document.querySelectorAll(".nv-show-all-btn").forEach(function (btn) {
      if (t.filter_see_all) {
        var svg = btn.querySelector("svg");
        btn.textContent = " " + t.filter_see_all;
        if (svg) btn.prepend(svg);
      }
    });
    // Update mobile "See All" buttons
    document
      .querySelectorAll(
        ".nv-filter-dropdown + * .nv-see-all-mob, button.nv-see-all-mob",
      )
      .forEach(function (btn) {
        if (t.filter_see_all) btn.textContent = t.filter_see_all;
      });
    document
      .querySelectorAll(".nv-chip[data-key='all']")
      .forEach(function (chip) {
        if (t.filter_all) chip.textContent = t.filter_all;
      });
    document.querySelectorAll(".nv-chip[data-key]").forEach(function (chip) {
      var key = chip.dataset.key;
      if (key === "all") return;
      var tKey = "filter_" + key;
      if (t[tKey]) chip.textContent = t[tKey];
    });
  }

  // ── INIT ──────────────────────────────────────────────────────────────────
  function init() {
    injectCSS();
    buildSwitcher();
    var saved = "en";
    try {
      saved = localStorage.getItem("nv_lang") || "en";
    } catch (e) {}
    if (TRANSLATIONS[saved]) applyLanguage(saved);

    // Watch for external lang/dir changes
    var observer = new MutationObserver(function (mutations) {
      mutations.forEach(function (m) {
        if (m.attributeName === "dir") {
          fixNewsletterRTL(document.documentElement.dir === "rtl");
        }
      });
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["dir"],
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
  // Export for external use
  window.__NV_TRANSLATIONS = TRANSLATIONS;
})();

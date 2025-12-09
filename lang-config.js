// lang-config.js
// 언어별 설정 정보 (전남경찰 외국인 지원 서비스)

// ✅ 표시 순서 고정
const LANG_ORDER = [
  "ko", "en", "zh", "vi", "ne", "uz", "th", "mn", "ru", "id", "ja", "km", "tl", "ar"
];

// ✅ 언어별 설정
const LANG_CONFIG = {
  ko: {
    code: "ko",
    flag: "🇰🇷",
    name: "한국어 (Korean)",

    headerTitle: "기능을 선택하세요",
    headerSub: "선택한 언어로 서비스를 이용하세요",

    // ✅ 아이콘 복구
    helpIcon: "👮‍♂️",
    trafficIcon: "🚦",

    helpLabel: "경찰 신고·상담 지원",
    helpDesc: "경찰과의 소통을 지원합니다.",
    helpUrl: "https://koreapolkim.github.io/ya_police_/help.html",

    guideLabel: "범죄예방 가이드",
    guideDesc: "한국에서 지켜야 할 기본 법규와 범죄 예방법을 안내합니다.",
    guideUrl: "https://leaflet.e2web.co.kr/view.php?lang=korea",

    trafficLabel: "안전한 교통생활",
    trafficDesc: "외국인을 위한 안전한 교통생활 자료를 안내합니다.",
    trafficUrl: "traffic.html?lang=ko",

    // ✅ 권익보호(안전수칙처럼 진입 즉시 PDF 자동 로드되는 viewer 페이지)
    rightsLabel: "외국인 권익보호 안내문",
    rightsDesc: "고용노동부 권익보호 다국어 안내문을 제공합니다.",
    rightsUrl: "rights.html?lang=ko",

    safetyLabel: "안전 수칙",
    safetyDesc: "고용노동부 안전수칙 자료를 안내합니다.",
    safetyUrl: "safety.html?lang=ko",

    lawLabel: "생활법령정보",
    lawDesc: "생활법령정보를 검색할 수 있습니다.",
    lawUrl: "https://m.easylaw.go.kr/MOM/Main.laf",

    googleLabel: "구글 번역기",
    googleDesc: "언어 번역을 지원합니다.",
    googleUrl: "https://translate.google.co.kr/?sl=auto&tl=ko&op=translate",

    img: "img/lang-ko.png",
  },

  en: {
    code: "en",
    flag: "🌐",
    name: "English",

    headerTitle: "Choose a function",
    headerSub: "Use the service in your selected language.",

    helpIcon: "👮‍♂️",
    trafficIcon: "🚦",

    helpLabel: "Police Help & Consultation",
    helpDesc: "Supports communication with the police.",
    helpUrl: "https://koreapolkim.github.io/ya_police_/help.html",

    guideLabel: "Crime Prevention Guide",
    guideDesc: "Provides basic laws and crime prevention rules in Korea.",
    guideUrl: "https://leaflet.e2web.co.kr/view.php?lang=english",

    trafficLabel: "Safe Traffic Guide",
    trafficDesc: "Provides safe traffic information for foreigners.",
    trafficUrl: "traffic.html?lang=en",

    rightsLabel: "Foreigner Rights Protection Guide",
    rightsDesc: "Multilingual rights protection guide by MOEL.",
    rightsUrl: "rights.html?lang=en",

    safetyLabel: "Safety Rules",
    safetyDesc: "Provides safety rules from MOEL.",
    safetyUrl: "safety.html?lang=en",

    lawLabel: "Practical Law Info",
    lawDesc: "Search practical law information.",
    lawUrl: "https://m.easylaw.go.kr/MOM/Main.laf",

    googleLabel: "Google Translate",
    googleDesc: "Supports language translation.",
    googleUrl: "https://translate.google.co.kr/?sl=auto&tl=ko&op=translate",

    img: "img/lang-en.png",
  },

  zh: {
    code: "zh",
    flag: "🇨🇳",
    name: "中文 (Chinese)",

    headerTitle: "请选择功能",
    headerSub: "您可以使用所选语言的服务。",

    helpIcon: "👮‍♂️",
    trafficIcon: "🚦",

    helpLabel: "向警方报警与咨询帮助",
    helpDesc: "帮助您与警方进行沟通。",
    helpUrl: "https://koreapolkim.github.io/ya_police_/help.html",

    guideLabel: "犯罪预防指南",
    guideDesc: "介绍在韩国需要遵守的基本法律和犯罪预防方法。",
    guideUrl: "https://leaflet.e2web.co.kr/view.php?lang=china",

    trafficLabel: "安全的交通生活",
    trafficDesc: "为外国人提供安全交通生活资料。",
    trafficUrl: "traffic.html?lang=zh",

    rightsLabel: "外籍人士权益保护指南",
    rightsDesc: "提供雇佣劳动部多语种权益保护资料。",
    rightsUrl: "rights.html?lang=zh",

    safetyLabel: "安全守则",
    safetyDesc: "提供雇佣劳动部安全守则资料。",
    safetyUrl: "safety.html?lang=zh",

    lawLabel: "生活法令信息",
    lawDesc: "可搜索生活法令信息。",
    lawUrl: "https://m.easylaw.go.kr/MOM/Main.laf",

    googleLabel: "Google 翻译",
    googleDesc: "支持语言翻译。",
    googleUrl: "https://translate.google.co.kr/?sl=auto&tl=ko&op=translate",

    img: "img/lang-zh.png",
  },

  vi: {
    code: "vi",
    flag: "🇻🇳",
    name: "Tiếng Việt (Vietnamese)",

    headerTitle: "Chọn chức năng",
    headerSub: "Sử dụng dịch vụ bằng ngôn ngữ đã chọn.",

    helpIcon: "👮‍♂️",
    trafficIcon: "🚦",

    helpLabel: "Hỗ trợ báo cảnh sát và tư vấn",
    helpDesc: "Hỗ trợ bạn giao tiếp với cảnh sát.",
    helpUrl: "https://koreapolkim.github.io/ya_police_/help.html",

    guideLabel: "Hướng dẫn phòng chống tội phạm",
    guideDesc: "Giới thiệu các luật cơ bản và cách phòng chống tội phạm tại Hàn Quốc.",
    guideUrl: "https://leaflet.e2web.co.kr/view.php?lang=vietnam",

    trafficLabel: "An toàn giao thông",
    trafficDesc: "Tài liệu an toàn giao thông dành cho người nước ngoài.",
    trafficUrl: "traffic.html?lang=vi",

    rightsLabel: "Hướng dẫn bảo vệ quyền lợi",
    rightsDesc: "Tài liệu quyền lợi đa ngôn ngữ từ Bộ Lao động.",
    rightsUrl: "rights.html?lang=vi",

    safetyLabel: "Quy tắc an toàn",
    safetyDesc: "Tài liệu quy tắc an toàn do Bộ Lao động cung cấp.",
    safetyUrl: "safety.html?lang=vi",

    lawLabel: "Thông tin pháp luật",
    lawDesc: "Tìm kiếm thông tin pháp luật đời sống.",
    lawUrl: "https://m.easylaw.go.kr/MOM/Main.laf",

    googleLabel: "Google Dịch",
    googleDesc: "Hỗ trợ dịch ngôn ngữ.",
    googleUrl: "https://translate.google.co.kr/?sl=auto&tl=ko&op=translate",

    img: "img/lang-vi.png",
  },

  ne: {
    code: "ne",
    flag: "🇳🇵",
    name: "नेपाली (Nepali)",

    headerTitle: "कार्य चयन गर्नुहोस्",
    headerSub: "तपाईंले छनोट गरेको भाषामा सेवा प्रयोग गर्न सक्नुहुन्छ।",

    helpIcon: "👮‍♂️",

    helpLabel: "प्रहरीलाई जानकारी दिन तथा सल्लाह लिन सहयोग",
    helpDesc: "प्रहरीसँग संचार गर्न सहयोग गर्छ।",
    helpUrl: "https://koreapolkim.github.io/ya_police_/help.html",

    guideLabel: "अपराध रोकथाम मार्गदर्शन",
    guideDesc: "कोरियामा पालना गर्नुपर्ने आधारभूत कानुन र अपराध रोकथामका उपायहरू बताउँछ।",
    guideUrl: "https://leaflet.e2web.co.kr/view.php?lang=nepal",

    rightsLabel: "अधिकार सुरक्षा 안내",
    rightsDesc: "श्रम मन्त्रालयको बहुभाषिक अधिकार सुरक्षा सामग्री।",
    rightsUrl: "rights.html?lang=ne",

    safetyLabel: "सुरक्षा नियम",
    safetyDesc: "रोजगार तथा श्रम मन्त्रालयको सुरक्षा नियम सामग्री प्रदान गर्छ।",
    safetyUrl: "safety.html?lang=ne",

    lawLabel: "जीवन कानुन जानकारी",
    lawDesc: "जीवनसम्बन्धी कानुनी जानकारी खोज्नुहोस्।",
    lawUrl: "https://m.easylaw.go.kr/MOM/Main.laf",

    googleLabel: "Google अनुवाद",
    googleDesc: "भाषा अनुवादमा सहयोग गर्छ।",
    googleUrl: "https://translate.google.co.kr/?sl=auto&tl=ko&op=translate",

    img: "img/lang-ne.png",
  },

  uz: {
    code: "uz",
    flag: "🇺🇿",
    name: "O'zbek tili (Uzbek)",

    headerTitle: "Funktsiyani tanlang",
    headerSub: "Tanlangan tilda xizmatdan foydalanishingiz mumkin.",

    helpIcon: "👮‍♂️",

    helpLabel: "Politsiyaga murojaat qilishga yordam",
    helpDesc: "Politsiya bilan muloqotni yengillashtiradi.",
    helpUrl: "https://koreapolkim.github.io/ya_police_/help.html",

    guideLabel: "Jinoyatlarning oldini olish qo'llanma",
    guideDesc: "Koreyada amal qilinadigan asosiy qonunlar va jinoyatlarning oldini olish yo‘llarini tushuntiradi.",
    guideUrl: "https://leaflet.e2web.co.kr/view.php?lang=uzbek",

    rightsLabel: "Huquqlarni himoya qilish",
    rightsDesc: "Mehnat vazirligi huquqlarni himoya qilish materiallari.",
    rightsUrl: "rights.html?lang=uz",

    safetyLabel: "Xavfsizlik qoidalari",
    safetyDesc: "Mehnat vazirligi xavfsizlik qoidalari materiallari.",
    safetyUrl: "safety.html?lang=uz",

    lawLabel: "Amaliy qonunlar",
    lawDesc: "Amaliy qonun ma’lumotlarini qidiring.",
    lawUrl: "https://m.easylaw.go.kr/MOM/Main.laf",

    googleLabel: "Google Translate",
    googleDesc: "Til tarjimasini qo‘llab-quvvatlaydi.",
    googleUrl: "https://translate.google.co.kr/?sl=auto&tl=ko&op=translate",

    img: "img/lang-uz.png",
  },

  th: {
    code: "th",
    flag: "🇹🇭",
    name: "ไทย (Thai)",

    headerTitle: "เลือกฟังก์ชัน",
    headerSub: "คุณสามารถใช้บริการเป็นภาษาที่เลือกได้",

    helpIcon: "👮‍♂️",

    helpLabel: "ช่วยเหลือการแจ้งความและปรึกษาตำรวจ",
    helpDesc: "ช่วยให้คุณสื่อสารกับตำรวจได้สะดวกขึ้น",
    helpUrl: "https://koreapolkim.github.io/ya_police_/help.html",

    guideLabel: "คู่มือป้องกันอาชญากรรม",
    guideDesc: "แนะนำกฎหมายพื้นฐานและวิธีป้องกันอาชญากรรมในเกาหลี",
    guideUrl: "https://leaflet.e2web.co.kr/view.php?lang=thailand",

    rightsLabel: "คู่มือคุ้มครองสิทธิ",
    rightsDesc: "เอกสารคุ้มครองสิทธิหลายภาษาโดยกระทรวงแรงงาน",
    rightsUrl: "rights.html?lang=th",

    safetyLabel: "กฎความปลอดภัย",
    safetyDesc: "เอกสารกฎความปลอดภัยจากกระทรวงแรงงาน",
    safetyUrl: "safety.html?lang=th",

    lawLabel: "ข้อมูลกฎหมายชีวิตประจำวัน",
    lawDesc: "ค้นหาข้อมูลกฎหมายชีวิตประจำวัน",
    lawUrl: "https://m.easylaw.go.kr/MOM/Main.laf",

    googleLabel: "Google แปลภาษา",
    googleDesc: "รองรับการแปลภาษา",
    googleUrl: "https://translate.google.co.kr/?sl=auto&tl=ko&op=translate",

    img: "img/lang-th.png",
  },

  mn: {
    code: "mn",
    flag: "🇲🇳",
    name: "Монгол хэл (Mongolian)",

    headerTitle: "Функцээ сонгоно уу",
    headerSub: "Сонгосон хэлээр үйлчилгээ авах боломжтой.",

    helpIcon: "👮‍♂️",

    helpLabel: "Цагдаад хандахад туслах",
    helpDesc: "Цагдаатай харилцахад тань дэмжлэг үзүүлнэ.",
    helpUrl: "https://koreapolkim.github.io/ya_police_/help.html",

    guideLabel: "Гэмт хэргээс урьдчилан сэргийлэх гарын авлага",
    guideDesc: "Солонгост баримтлах ёстой үндсэн хууль, гэмт хэргээс урьдчилан сэргийлэх аргыг танилцуулна.",
    guideUrl: "https://leaflet.e2web.co.kr/view.php?lang=mongolia",

    rightsLabel: "Эрхийн хамгааллын гарын авлага",
    rightsDesc: "Хөдөлмөрийн яамны олон хэлний эрх хамгааллын материал.",
    rightsUrl: "rights.html?lang=mn",

    safetyLabel: "Аюулгүй ажиллагааны дүрэм",
    safetyDesc: "Хөдөлмөрийн яамны аюулгүй ажиллагааны материал.",
    safetyUrl: "safety.html?lang=mn",

    lawLabel: "Амьдралын хууль эрх зүй",
    lawDesc: "Амьдралын хууль эрх зүйн мэдээлэл хайх",
    lawUrl: "https://m.easylaw.go.kr/MOM/Main.laf",

    googleLabel: "Google Орчуулагч",
    googleDesc: "Хэлний орчуулгыг дэмжинэ.",
    googleUrl: "https://translate.google.co.kr/?sl=auto&tl=ko&op=translate",

    img: "img/lang-mn.png",
  },

  ru: {
    code: "ru",
    flag: "🇷🇺",
    name: "русский (Russian)",

    headerTitle: "Выберите функцию",
    headerSub: "Вы можете пользоваться сервисом на выбранном языке.",

    helpIcon: "👮‍♂️",

    helpLabel: "Помощь при обращении в полицию",
    helpDesc: "Помогает вам общаться с полицией.",
    helpUrl: "https://koreapolkim.github.io/ya_police_/help.html",

    guideLabel: "Памятка по предотвращению преступлений",
    guideDesc: "Рассказывает об основных законах и мерах по предотвращению преступлений в Корее.",
    guideUrl: "https://leaflet.e2web.co.kr/view.php?lang=russia",

    lawLabel: "Практическая правовая информация",
    lawDesc: "Поиск практической правовой информации.",
    lawUrl: "https://m.easylaw.go.kr/MOM/Main.laf",

    googleLabel: "Google Переводчик",
    googleDesc: "Поддерживает перевод языков.",
    googleUrl: "https://translate.google.co.kr/?sl=auto&tl=ko&op=translate",

    img: "img/lang-ru.png",
  },

  id: {
    code: "id",
    flag: "🇮🇩",
    name: "Bahasa Indonesia",

    headerTitle: "Pilih fungsi",
    headerSub: "Gunakan layanan dalam bahasa yang Anda pilih.",

    helpIcon: "👮‍♂️",

    helpLabel: "Bantuan laporan & konsultasi polisi",
    helpDesc: "Mendukung komunikasi Anda dengan polisi.",
    helpUrl: "https://koreapolkim.github.io/ya_police_/help.html",

    guideLabel: "Panduan pencegahan kejahatan",
    guideDesc: "Memberikan informasi tentang hukum dasar dan cara pencegahan kejahatan di Korea.",
    guideUrl: "https://leaflet.e2web.co.kr/view.php?lang=indonesia",

    rightsLabel: "Panduan perlindungan hak",
    rightsDesc: "Materi perlindungan hak multibahasa dari MOEL.",
    rightsUrl: "rights.html?lang=id",

    safetyLabel: "Aturan keselamatan",
    safetyDesc: "Materi aturan keselamatan dari Kementerian Ketenagakerjaan.",
    safetyUrl: "safety.html?lang=id",

    lawLabel: "Info hukum praktis",
    lawDesc: "Cari informasi hukum praktis.",
    lawUrl: "https://m.easylaw.go.kr/MOM/Main.laf",

    googleLabel: "Google Terjemahan",
    googleDesc: "Mendukung penerjemahan bahasa.",
    googleUrl: "https://translate.google.co.kr/?sl=auto&tl=ko&op=translate",

    img: "img/lang-id.png",
  },

  ja: {
    code: "ja",
    flag: "🇯🇵",
    name: "日本語 (Japanese)",

    headerTitle: "機能を選択してください",
    headerSub: "選択した言語でサービスを利用できます。",

    helpIcon: "👮‍♂️",

    helpLabel: "警察への相談・通報サポート",
    helpDesc: "警察との円滑なコミュニケーションを支援します。",
    helpUrl: "https://koreapolkim.github.io/ya_police_/help.html",

    guideLabel: "犯罪予防ガイド",
    guideDesc: "韓国で守るべき基本的な法律と犯罪予防方法を案内します。",
    guideUrl: "https://leaflet.e2web.co.kr/view.php?lang=japan",

    lawLabel: "生活法令情報",
    lawDesc: "生活法令情報を検索できます。",
    lawUrl: "https://m.easylaw.go.kr/MOM/Main.laf",

    googleLabel: "Google翻訳",
    googleDesc: "言語の翻訳をサポートします。",
    googleUrl: "https://translate.google.co.kr/?sl=auto&tl=ko&op=translate",

    img: "img/lang-ja.png",
  },

  km: {
    code: "km",
    flag: "🇰🇭",
    name: "ភាសាខ្មែរ (Khmer)",

    headerTitle: "សូមជ្រើសមុខងារ",
    headerSub: "អ្នកអាចប្រើសេវាកម្មជាភាសាដែលបានជ្រើស។",

    helpIcon: "👮‍♂️",

    helpLabel: "ជំនួយក្នុងការទាក់ទងប៉ូលីស",
    helpDesc: "ជួយឱ្យអ្នកទាក់ទងជាមួយប៉ូលីសបានល្អ។",
    helpUrl: "https://koreapolkim.github.io/ya_police_/help.html",

    guideLabel: "មគ្គុទ្ទេសក៍ការការពារឧក្រិដ្ឋកម្ម",
    guideDesc: "បង្ហាញពីច្បាប់មូលដ្ឋាន និងវិធីការពារព្រហ្មទណ្ឌនៅកូរ៉េ។",
    guideUrl: "https://leaflet.e2web.co.kr/view.php?lang=khmer",

    rightsLabel: "សេចក្តីណែនាំការពារសិទ្ធិ",
    rightsDesc: "ឯកសារការពារសិទ្ធិពហុភាសាពីក្រសួងការងារ។",
    rightsUrl: "rights.html?lang=km",

    safetyLabel: "វិធានសុវត្ថិភាព",
    safetyDesc: "ឯកសារវិធានសុវត្ថិភាពពីក្រសួងការងារ។",
    safetyUrl: "safety.html?lang=km",

    lawLabel: "ព័ត៌មានច្បាប់ជាក់ស្តែង",
    lawDesc: "ស្វែងរកព័ត៌មានច្បាប់ប្រចាំថ្ងៃ។",
    lawUrl: "https://m.easylaw.go.kr/MOM/Main.laf",

    googleLabel: "Google Translate",
    googleDesc: "គាំទ្រការបកប្រែភាសា។",
    googleUrl: "https://translate.google.co.kr/?sl=auto&tl=ko&op=translate",

    img: "img/lang-km.png",
  },

  tl: {
    code: "tl",
    flag: "🇵🇭",
    name: "Tagalog (Filipino)",

    headerTitle: "Pumili ng function",
    headerSub: "Gamitin ang serbisyo sa napiling wika.",

    helpIcon: "👮‍♂️",

    helpLabel: "Tulong sa pag-report at pag-konsulta sa pulis",
    helpDesc: "Tumutulong upang makipag-ugnayan sa pulis.",
    helpUrl: "https://koreapolkim.github.io/ya_police_/help.html",

    guideLabel: "Gabay sa pag-iwas sa krimen",
    guideDesc: "Nagbibigay ng gabay sa mga pangunahing batas at pag-iwas sa krimen sa Korea.",
    guideUrl: "https://leaflet.e2web.co.kr/view.php?lang=tagalog",

    lawLabel: "Practical Law Info",
    lawDesc: "Search practical law information.",
    lawUrl: "https://m.easylaw.go.kr/MOM/Main.laf",

    googleLabel: "Google Translate",
    googleDesc: "Sinusuportahan ang pagsasalin ng wika.",
    googleUrl: "https://translate.google.co.kr/?sl=auto&tl=ko&op=translate",

    img: "img/lang-tl.png",
  },

  ar: {
    code: "ar",
    flag: "🇸🇦",
    name: "العربية (Arabic)",

    headerTitle: "اختر وظيفة",
    headerSub: "يمكنك استخدام الخدمة باللغة التي اخترتها.",

    helpIcon: "👮‍♂️",

    helpLabel: "مساعدة في التواصل مع الشرطة",
    helpDesc: "تساعدك على التواصل مع الشرطة.",
    helpUrl: "https://koreapolkim.github.io/ya_police_/help.html",

    guideLabel: "دليل الوقاية من الجريمة",
    guideDesc: "توضح القوانين الأساسية وطرق الوقاية من الجريمة في كوريا.",
    guideUrl: "https://leaflet.e2web.co.kr/view.php?lang=arab",

    lawLabel: "معلومات القوانين العملية",
    lawDesc: "ابحث عن معلومات القوانين العملية.",
    lawUrl: "https://m.easylaw.go.kr/MOM/Main.laf",

    googleLabel: "ترجمة Google",
    googleDesc: "تدعم ترجمة اللغات.",
    googleUrl: "https://translate.google.co.kr/?sl=auto&tl=ko&op=translate",

    img: "img/lang-ar.png",
  },
};

// ✅ 공통 유틸: URL 파라미터에서 lang 코드 가져오기
function getSelectedLangCode() {
  const params = new URLSearchParams(window.location.search);
  const lang = params.get("lang");
  if (lang && LANG_CONFIG[lang]) return lang;
  return "ko";
}

// ✅ index.html에서 순서대로 언어 리스트를 쓰고 싶을 때 사용
function getOrderedLangList() {
  return LANG_ORDER
    .filter(code => LANG_CONFIG[code])
    .map(code => LANG_CONFIG[code]);
}

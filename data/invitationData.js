/**
 * ============================================================
 *  INVITATION CONFIG — the only file you need to edit.
 *  كل ما تحتاج تغييره لصنع دعوة زفاف جديدة موجود في هذا الملف فقط.
 *  لا تعدّل أي ملف آخر — كل الصفحات تقرأ محتواها من هنا.
 * ============================================================
 */

const invitationData = {
  // عنوان المتصفح والمعاينة عند مشاركة الرابط
  seo: {
    title: "Youcef & Katia — Wedding Invitation",
    description: "Join us as we celebrate our wedding day.",
  },

  // ===================== العريس والعروس =====================
  couple: {
    groomName: "Youcef", // اسم العريس
    brideName: "Katia", // اسم العروس
    // ترتيب ظهور الاسمين في الغلاف والعنوان الرئيسي
    order: ["groom", "bride"], // اجعلها ["bride", "groom"] لعكس الترتيب
  },

  // ===================== أسماء العائلة =====================
  // اتركها فارغة "" لإخفاء السطر بالكامل من الصفحة
  families: {
    groomFamily: "Family Zanoun", // عائلة العريس
    brideFamily: "", // عائلة العروس
  },

  // ===================== التاريخ والوقت =====================
  event: {
    // التاريخ والوقت الدقيق المستخدم لحساب العد التنازلي (لا تغيّر الصيغة)
    dateTimeISO: "2026-08-14T16:00:00",
    displayDate: "14 August 2026", // التاريخ كما يظهر في الصفحة
    displayDay: "Friday", // اسم اليوم
    displayTime: "4:00 PM", // الوقت كما يظهر في الصفحة
    tagline: "Together with their families",
    invitationLine: "request the pleasure of your company",
  },

  envelope: {
    monogramFallback: "Y & K",
    tapText: "Tap to Open",
    subText: "You're Invited",
  },

  // ===================== الأغنية (الموسيقى) =====================
  music: {
    // ضع رابط أو مسار ملف mp3 هنا (مثال: ملف داخل public/audio أو رابط خارجي)
    src: "/audio/wedding-song.mp3",
    title: "Our Song",
    // تشغل تلقائيًا لحظة فتح الظرف (يُسمح بهذا لأنه ناتج عن تفاعل المستخدم)
    autoPlayOnOpen: true,
  },

  // ===================== نص الدعوة =====================
  invitationMessage: {
    heading: "With Joyful Hearts",
    body:
      "We, together with our families, joyfully invite you to share in the " +
      "celebration of our marriage. Your presence would mean the world to " +
      "us as we begin this beautiful new chapter, surrounded by the people " +
      "we love most.",
    signature: "Youcef & Katia",
  },

  schedule: [
    {
      time: "3:30 PM",
      title: "Guest Arrival",
      description: "Please arrive a little early to find your seats.",
    },
    {
      time: "4:00 PM",
      title: "Wedding Ceremony",
      description: "Exchange of vows in the garden pavilion.",
    },
    {
      time: "5:30 PM",
      title: "Cocktail Hour",
      description: "Drinks and canapés on the terrace.",
    },
    {
      time: "7:00 PM",
      title: "Reception & Dinner",
      description: "Dinner service followed by speeches.",
    },
    {
      time: "9:30 PM",
      title: "Dancing & Celebration",
      description: "First dance followed by an evening of celebration.",
    },
  ],

  // ===================== المكان =====================
  location: {
    venueName: "AB Parke", // اسم القاعة
    address: "Bouira, Algeria", // العنوان
    // Google Maps → مشاركة → تضمين خريطة → انسخ رابط src من كود iframe
    // ملاحظة: الرابط المختصر (goo.gl) لا يعمل هنا لأنه لا يُعرض داخل iframe —
    // استعملته فقط لزر الاتجاهات بالأسفل. لعرض خريطة داخل الصفحة، افتح رابطك
    // في المتصفح ثم Google Maps → مشاركة → "تضمين خريطة" وضع الرابط هنا.
    mapEmbedUrl:
      "https://www.google.com/maps?q=AB+Parke%2C+Bouira%2C+Algeria&output=embed",
    // رابط جوجل ماب الذي أرسلته — يُستخدم لزر "الحصول على الاتجاهات"
    mapLinkUrl: "https://maps.app.goo.gl/PFApV3L7r9zXFtfQ9",
  },

  dressCode: {
    title: "Dress Code",
    style: "Black Tie Optional",
    description:
      "We kindly invite you to dress in elegant evening attire. " +
      "Please avoid white and ivory, reserved for the bride.",
    palette: [
      { name: "Burgundy", hex: "#6E1F2B" },
      { name: "Gold", hex: "#B99348" },
      { name: "Ivory", hex: "#FBF7F0" },
      { name: "Charcoal", hex: "#3A2E26" },
    ],
  },

  gift: {
    title: "Gift Preference",
    message:
      "Your presence at our wedding is the greatest gift of all. Should " +
      "you wish to honor us further, a contribution towards our new home " +
      "would be cherished.",
    // اتركها فارغة "" لإخفاء البطاقة بالكامل
    registry: {
      label: "",
      url: "",
    },
    bankTransfer: {
      accountName: "",
      iban: "",
      bankName: "",
    },
  },

  rsvp: {
    heading: "Kindly RSVP",
    subheading: "We look forward to celebrating with you.",
    deadline: "By 1 August 2026",
    // اتركها فارغة لتخزين الردود في متصفح الضيف فقط، أو ضع رابط API خاص بك
    submitEndpoint: "",
    confirmationMessage: "Thank you! Your RSVP has been received with love.",
  },

  footer: {
    monogram: "Y & K",
    note: "We can't wait to celebrate with you.",
    hashtag: "#YoucefAndKatia2026",
  },

  // ===================== ألوان القالب =====================
  // غيّر أي كود لون (hex) هنا وسيتغيّر لون الموقع كاملاً تلقائيًا —
  // بدون الحاجة لتعديل أي ملف تصميم أو كود.
  theme: {
    colors: {
      ivory: "#FBF7F0", // الخلفية الأساسية
      beige: "#EFE6D8", // بيج أساسي (خلفيات الأقسام)
      beigeLight: "#F6F0E6", // بيج فاتح
      beigeDark: "#DCCBAE", // بيج غامق (غلاف الدعوة)
      gold: "#B99348", // الذهبي الأساسي (نصوص وحدود)
      goldLight: "#D9BC7C", // ذهبي فاتح
      goldDark: "#8C6D2F", // ذهبي غامق
      burgundy: "#6E1F2B", // الأحمر الداكن الأساسي (عناوين وأزرار)
      burgundyLight: "#8C2E3C", // أحمر داكن فاتح
      burgundyDark: "#4A1420", // أحمر داكن غامق
      charcoal: "#3A2E26", // لون النص الأساسي
    },
  },
};

export default invitationData;

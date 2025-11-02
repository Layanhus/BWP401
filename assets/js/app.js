const translations = {
  ar: {
    navHome: "الرئيسية",
    navEvents: "الفعاليات",
    navTeam: "فريق العمل",
    navContact: "تواصل معنا",
    heroTitle: "إدلب.. مدينة الفعاليات",
    heroText: "دليل بسيط لكل نشاط ثقافي أو سياحي أو سوق شعبي داخل إدلب.",
    heroBtn: "استعرض الفعاليات",
    aboutTitle: "ليش عملنا هالموقع؟",
    aboutText: "عشان الطالب أو الزائر يعرف بسرعة شو في فعاليات قريبة منه، ورتبناها حسب النوع والتاريخ، وخليّناها بلغتين.",
    homeEventsTitle: "فعاليات قريبة",
    footer: "مشروع مادة الويب – إدلب – 2025",
    contactTitle: "أرسل لنا فعالية",
    contactText: "إذا عندكم نشاط أو أمسية أو معرض في إدلب بلغونا.",
    lblName: "الاسم",
    lblEmail: "البريد الإلكتروني",
    lblMessage: "تفاصيل الفعالية",
    sendBtn: "إرسال",
    teamTitle: "فريق العمل",
    teamText: "هذا الموقع تم إنشاؤه كمشروع لمادة تطوير الويب عن مدينة إدلب.",
    eventsTitle: "كل الفعاليات في إدلب",

    // كروت صفحة الفعاليات
    card1Title: "مهرجان إدلب الثقافي",
    card1Date: "20 نوفمبر 2025",
    card1Btn: "تفاصيل",

    card2Title: "جولة إلى المدن المنسية",
    card2Date: "كل سبت",
    card2Btn: "تفاصيل",

    card3Title: "سوق المونة الشتوية",
    card3Date: "1 ديسمبر 2025",
    card3Btn: "تفاصيل",
  },
  en: {
    navHome: "Home",
    navEvents: "Events",
    navTeam: "Team",
    navContact: "Contact",
    heroTitle: "Idlib.. the city of events",
    heroText: "A simple directory for cultural, tourism and local market activities in Idlib.",
    heroBtn: "Browse events",
    aboutTitle: "Why this website?",
    aboutText: "So students and visitors can quickly see nearby events, grouped by type and date, and in two languages.",
    homeEventsTitle: "Upcoming events",
    footer: "Web Project – Idlib – 2025",
    contactTitle: "Send us an event",
    contactText: "If you have any activity in Idlib, send it and we'll add it.",
    lblName: "Name",
    lblEmail: "Email",
    lblMessage: "Event details",
    sendBtn: "Send",
    teamTitle: "Team members",
    teamText: "This website was created as a web-course project about Idlib city.",
    eventsTitle: "All events in Idlib",

    // بطاقات الفعاليات
    card1Title: "Idlib Cultural Festival",
    card1Date: "20 Nov 2025",
    card1Btn: "Details",

    card2Title: "Trip to the Dead Cities",
    card2Date: "Every Saturday",
    card2Btn: "Details",

    card3Title: "Winter Pantry Market",
    card3Date: "1 Dec 2025",
    card3Btn: "Details",
  }
};
function applyLang(lang) {
  const t = translations[lang];
  if (!t) return;

  const map = {
    "nav-home": "navHome",
    "nav-events": "navEvents",
    "nav-team": "navTeam",
    "nav-contact": "navContact",
    "hero-title": "heroTitle",
    "hero-text": "heroText",
    "hero-btn": "heroBtn",
    "about-title": "aboutTitle",
    "about-text": "aboutText",
    "home-events-title": "homeEventsTitle",
    "footer-text": "footer",
    "contact-title": "contactTitle",
    "contact-text": "contactText",
    "lbl-name": "lblName",
    "lbl-email": "lblEmail",
    "lbl-message": "lblMessage",
    "send-btn": "sendBtn",
    "team-title": "teamTitle",
    "team-text": "teamText",
    "events-title": "eventsTitle",

    // الكروت
    "card1-title": "card1Title",
    "card1-date": "card1Date",
    "card1-btn":  "card1Btn",

    "card2-title": "card2Title",
    "card2-date": "card2Date",
    "card2-btn":  "card2Btn",

    "card3-title": "card3Title",
    "card3-date": "card3Date",
    "card3-btn":  "card3Btn",
  };
  // عناصر عامة + الكروت
  Object.keys(map).forEach(id => {
    const el = document.getElementById(id);
    if (el && t[map[id]]) {
      el.textContent = t[map[id]];
    }
  });

  // اتجاه الصفحة
  document.body.dir = (lang === "ar") ? "rtl" : "ltr";
  document.body.setAttribute("data-lang", lang);

  // 🔽 باقي كود الفعاليات المنفصلة (event1..4) اللي عطيتك إياه المرة اللي فاتت
  const page = document.body.dataset.page;
  if (!page) return;

  if (page === "event1") {
    const title = document.getElementById("ev-title");
    const sub = document.getElementById("ev-sub");
    const text = document.getElementById("ev-text");
    const back = document.getElementById("ev-back");
    if (lang === "ar") {
      if (title) title.textContent = "مهرجان إدلب الثقافي";
      if (sub) sub.textContent = "فعالية ثقافية – إدلب المدينة";
      if (text) text.textContent = "يركز المهرجان على إبراز الهوية الثقافية للمدينة من خلال عروض مسرحية، فقرات تراثية، ومعرض صور لتاريخ إدلب.";
      if (back) back.textContent = "رجوع للفعاليات";
    } else {
      if (title) title.textContent = "Idlib Cultural Festival";
      if (sub) sub.textContent = "Cultural event – Idlib city";
      if (text) text.textContent = "A festival that highlights Idlib’s cultural identity through theatre, heritage shows and a photo exhibition.";
      if (back) back.textContent = "Back to events";
    }
  }
  if (page === "event2") {
    const title = document.getElementById("ev-title");
    const sub = document.getElementById("ev-sub");
    const text = document.getElementById("ev-text");
    const back = document.getElementById("ev-back");
    if (lang === "ar") {
      if (title) title.textContent = "جولة إلى المدن المنسية";
      if (sub) sub.textContent = "جولة أثرية – ريف إدلب";
      if (text) text.textContent = "رحلة سياحية داخل ريف إدلب للتعرف على أهم المواقع الأثرية البيزنطية المعروفة باسم المدن المنسية.";
      if (back) back.textContent = "رجوع للفعاليات";
    } else {
      if (title) title.textContent = "Trip to the Dead Cities";
      if (sub) sub.textContent = "Archaeological tour – Idlib countryside";
      if (text) text.textContent = "A guided tour to the famous Byzantine ‘Dead Cities’ around Idlib, with explanations and photography.";
      if (back) back.textContent = "Back to events";
    }
  }
  if (page === "event3") {
    const title = document.getElementById("ev-title");
    const sub = document.getElementById("ev-sub");
    const text = document.getElementById("ev-text");
    const back = document.getElementById("ev-back");
    if (lang === "ar") {
      if (title) title.textContent = "سوق المونة الشتوية";
      if (sub) sub.textContent = "سوق شعبي – ساحة الساعة";
      if (text) text.textContent = "معرض موسمي لمنتجات السيدات من ريف إدلب مع ركن للمنتجات اليدوية ودعم للأسر.";
      if (back) back.textContent = "رجوع للفعاليات";
    } else {
      if (title) title.textContent = "Winter Pantry Market";
      if (sub) sub.textContent = "Local market – Clock Square";
      if (text) text.textContent = "A seasonal market for homemade products from Idlib countryside, plus a corner for handicrafts.";
      if (back) back.textContent = "Back to events";
    }
  }
  if (page === "event4") {
    const title = document.getElementById("ev-title");
    const sub = document.getElementById("ev-sub");
    const text = document.getElementById("ev-text");
    const back = document.getElementById("ev-back");
    if (lang === "ar") {
      if (title) title.textContent = "أمسية شعرية في المركز الثقافي";
      if (sub) sub.textContent = "فعالية ثقافية – إدلب";
      if (text) text.textContent = "لقاء أدبي يجمع شعراء شباب مع فقرة ميكروفون مفتوح للجمهور.";
      if (back) back.textContent = "رجوع للفعاليات";
    } else {
      if (title) title.textContent = "Poetry Evening at the Cultural Center";
      if (sub) sub.textContent = "Cultural event – Idlib";
      if (text) text.textContent = "An evening for young poets with an open-mic segment.";
      if (back) back.textContent = "Back to events";
    }
  }
}

function validateContactForm() {
  const name = document.getElementById("name")?.value.trim();
  const email = document.getElementById("email")?.value.trim();
  const message = document.getElementById("message")?.value.trim();
  const alertBox = document.getElementById("contactAlert");
  if (!alertBox) return false;

  if (!name || !email || !message) {
    alertBox.className = "alert alert-danger mt-2";
    alertBox.textContent = "يرجى تعبئة جميع الحقول.";
    return false;
  }

  const re = /^\S+@\S+\.\S+$/;
  if (!re.test(email)) {
    alertBox.className = "alert alert-danger mt-2";
    alertBox.textContent = "البريد الإلكتروني غير صحيح.";
    return false;
  }
  alertBox.className = "alert alert-success mt-2";
  alertBox.textContent = "تم استلام رسالتك، شكرًا لك.";
  document.getElementById("contactForm").reset();
  return false;
}

document.addEventListener("DOMContentLoaded", function () {
  const arBtn = document.getElementById("langAr");
  const enBtn = document.getElementById("langEn");
  const themeBtn = document.getElementById("themeToggle");

  if (arBtn) arBtn.addEventListener("click", () => applyLang("ar"));
  if (enBtn) enBtn.addEventListener("click", () => applyLang("en"));

  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      document.body.classList.toggle("dark-mode");
      themeBtn.textContent = document.body.classList.contains("dark-mode") ? "☀️" : "🌙";
    });
  }

  applyLang("ar");
});
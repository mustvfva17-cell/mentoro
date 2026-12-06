/* mentoro — single page: language switch, form tabs, submit */

var ENDPOINT = "https://script.google.com/macros/s/AKfycbycf1XW6BYfiLRY88QoCDlCQSuUa4Vmu6sUc1WlGC4IOFBurOB2GmfKOK3_kfc11yri/exec";

var I18N = {
  ar: {
    "nav.cta": "قدّم الآن",
    "hero.eyebrow": "إرشاد سريري في مصر",
    "hero.title": "تواصل. راقب. تعلّم.",
    "hero.lede": "منصة تجمع طلاب الطب وأطباء الامتياز والأطباء في بداية مسيرتهم مع أطباء ممارسين، لتجربة سريرية حقيقية في التخصص الذي تفكر فيه.",
    "hero.cta": "قدّم كمتدرب",
    "hero.cta2": "تعرّف على المرشدين",
    "hero.chip1": "طلاب الطب",
    "hero.chip2": "أطباء الامتياز",
    "hero.chip3": "أطباء في بداية المسار",
    "what.title": "إيه اللي هتعمله فعليًا",
    "what.c1t": "تراقب العمل السريري",
    "what.c1b": "تشوف العيادة وهي شغالة، وإزاي الطبيب بيتعامل مع الحالة من أول الكلام لحد القرار.",
    "what.c2t": "تناقش الحالات",
    "what.c2b": "تسأل، وتفهم إزاي الطبيب بيوصل للقرار، وإيه اللي فرق في الحالة.",
    "what.c3t": "تفهم التخصص من جوّه",
    "what.c3b": "تشوف يوم الطبيب على الحقيقة قبل ما تختار تخصصك.",
    "how.title": "إزاي بتشتغل",
    "how.s1t": "اختار تخصصك",
    "how.s1b": "قولنا التخصص اللي عايز تشوفه والمنطقة اللي تناسبك.",
    "how.s2t": "ابعت الطلب",
    "how.s2b": "فورم قصير: بياناتك ومرحلتك والتخصص.",
    "how.s3t": "إحنا نوصلك",
    "how.s3b": "نراجع طلبك ونكلمك على واتساب بالتفاصيل والتكلفة والموعد.",
    "mentors.title": "مرشدون من طب المنصورة",
    "mentors.sub": "وجود ملف الطبيب هنا لا يعني أنه متاح الآن — التنسيق يتم مع كل طلب على حدة.",
    "apply.title": "قدّم في دقيقة",
    "apply.sub": "اختار متدرب أو طبيب، وابعت بياناتك. بنرد عليك على واتساب.",
    "apply.tabTrainee": "أنا متدرب",
    "apply.tabMentor": "أنا طبيب",
    "apply.trust": "الإرشاد يتم تحت إشراف الطبيب ووفق سياسات المكان وموافقة المريض. mentoro تنظّم التواصل ولا تقدم علاجًا طبيًا.",
    "f.name": "الاسم الكامل",
    "f.namePh": "الاسم الثلاثي",
    "f.phone": "رقم الموبايل (واتساب)",
    "f.email": "الإيميل",
    "f.university": "الجامعة / الكلية",
    "f.universityPh": "مثال: طب المنصورة",
    "f.stage": "مرحلتك",
    "f.specialty": "التخصص اللي عايز تشوفه",
    "f.specialtyM": "تخصصك",
    "f.specialtyMPh": "مثال: جراحة عامة",
    "f.degree": "الدرجة",
    "f.place": "مكان العمل",
    "f.placePh": "المستشفى أو العيادة والمدينة",
    "f.availability": "المتاح عندك",
    "f.availabilityPh": "مثال: يومان أسبوعيًا، عصرًا",
    "f.governorate": "المحافظة",
    "f.notes": "ملاحظات (اختياري)",
    "f.notesPh": "أي حاجة تحب تقولها",
    "f.choose": "اختر",
    "f.other": "أخرى",
    "f.submit": "ابعت الطلب",
    "f.submitM": "ابعت الطلب",
    "f.note": "بنتواصل معاك على واتساب خلال يوم عمل.",
    "f.noteM": "بنتواصل معاك على واتساب لترتيب التفاصيل.",
    "f.error": "مش قادرين نبعت الطلب دلوقتي. جرّب تاني أو كلّمنا على واتساب.",
    "f.required": "الحقل ده مطلوب",
    "f.phoneBad": "رقم غير صحيح — 11 رقم يبدأ بـ 01",
    "f.emailBad": "الإيميل غير صحيح",
    "thanks.title": "وصلنا طلبك",
    "thanks.body": "هنراجعه ونكلمك على واتساب. لو مستعجل، كلّمنا على الرقم ده.",
    "footer.whatsapp": "واتساب",
    "footer.email": "راسلنا",
    "footer.apply": "قدّم",
    "footer.note": "© 2026 mentoro — إرشاد سريري للمجتمع الطبي في مصر.",
    "stage.student": "طالب طب",
    "stage.intern": "طبيب امتياز",
    "stage.gp": "طبيب عام",
    "stage.resident": "نائب (مقيم)",
    "degree.specialist": "أخصائي",
    "degree.consultant": "استشاري",
    "degree.assistprof": "أستاذ مساعد",
    "degree.professor": "أستاذ",
    "spec.gensurg": "الجراحة العامة",
    "spec.lap": "جراحة المناظير",
    "spec.ortho": "جراحة العظام",
    "spec.nsurg": "جراحة المخ والأعصاب",
    "spec.cts": "جراحة القلب والصدر",
    "spec.plastic": "جراحة التجميل",
    "spec.uro": "جراحة المسالك",
    "spec.ent": "الأنف والأذن والحنجرة",
    "spec.oph": "طب العيون",
    "spec.obgyn": "النساء والتوليد",
    "spec.internal": "الباطنة العامة",
    "spec.cardio": "القلب",
    "spec.gastro": "الجهاز الهضمي والكبد",
    "spec.chest": "الصدر",
    "spec.nephro": "الكلى",
    "spec.endo": "الغدد الصماء والسكر",
    "spec.rheum": "الروماتيزم والمناعة",
    "spec.hema": "الدم",
    "spec.onco": "الأورام",
    "spec.neuro": "المخ والأعصاب",
    "spec.psych": "الطب النفسي",
    "spec.peds": "الأطفال",
    "spec.neon": "حديثي الولادة",
    "spec.anesth": "التخدير والرعاية المركزة",
    "spec.emerg": "الطوارئ",
    "spec.family": "طب الأسرة",
    "spec.derm": "الجلدية",
    "m1.name": "د. أحمد عزت الغريب",
    "m1.role": "استشاري جراحات السمنة والمناظير، مدرس الجراحة العامة — طب المنصورة",
    "m2.name": "د. أبو زيد خضر",
    "m2.role": "أستاذ ورئيس أقسام المخ والأعصاب، مؤسس المركز الملكي لجلطات ونزيف المخ",
    "m3.name": "د. عماد عبدالله",
    "m3.role": "أستاذ الجراحة العامة والمناظير — طب المنصورة",
    "m4.name": "د. محب مجدي موريس",
    "m4.role": "أستاذ أمراض القلب والأوعية الدموية — جامعة المنصورة",
    "m5.name": "د. شريف رفعت",
    "m5.role": "استشاري وأستاذ مساعد طب الأورام وأمراض الدم وزرع النخاع — مركز الأورام، جامعة المنصورة",
    "m6.name": "د. هشام أشرف",
    "m6.role": "أخصائي التخدير والرعاية المركزة",
    "m7.name": "د. إبراهيم مندور",
    "m7.role": "مدرس جراحة العظام بجامعة الأزهر، استشاري مناظير الكتف والركبة وتغيير المفاصل",
    "m8.name": "د. عبد المنعم الحصي",
    "m8.role": "المركز الملكي",
    "gov.cairo": "القاهرة", "gov.giza": "الجيزة", "gov.alex": "الإسكندرية", "gov.dakahlia": "الدقهلية",
    "gov.sharqia": "الشرقية", "gov.qalyubia": "القليوبية", "gov.kfs": "كفر الشيخ", "gov.gharbia": "الغربية",
    "gov.monufia": "المنوفية", "gov.beheira": "البحيرة", "gov.ismailia": "الإسماعيلية", "gov.portsaid": "بورسعيد",
    "gov.suez": "السويس", "gov.damietta": "دمياط", "gov.nsinai": "شمال سيناء", "gov.ssinai": "جنوب سيناء",
    "gov.benisuef": "بني سويف", "gov.fayoum": "الفيوم", "gov.minya": "المنيا", "gov.assiut": "أسيوط",
    "gov.sohag": "سوهاج", "gov.qena": "قنا", "gov.luxor": "الأقصر", "gov.aswan": "أسوان",
    "gov.redsea": "البحر الأحمر", "gov.newvalley": "الوادي الجديد", "gov.matrouh": "مطروح"
  },
  en: {
    "nav.cta": "Apply now",
    "hero.eyebrow": "Clinical mentorship in Egypt",
    "hero.title": "Connect. Observe. Learn.",
    "hero.lede": "mentoro connects medical students, interns and junior doctors with practising physicians for real clinical exposure in the specialty they are considering.",
    "hero.cta": "Apply as a trainee",
    "hero.cta2": "Meet the mentors",
    "hero.chip1": "Medical students",
    "hero.chip2": "Interns",
    "hero.chip3": "Junior doctors",
    "what.title": "What you actually do",
    "what.c1t": "Watch clinical work",
    "what.c1b": "See how the clinic runs, and how the physician works a case from the first conversation to the decision.",
    "what.c2t": "Discuss cases",
    "what.c2b": "Ask questions, follow the reasoning, and understand what changed the decision.",
    "what.c3t": "Understand the specialty",
    "what.c3b": "See the physician's real day before you choose your specialty.",
    "how.title": "How it works",
    "how.s1t": "Pick your specialty",
    "how.s1b": "Tell us the specialty you want to see and the area that suits you.",
    "how.s2t": "Send the request",
    "how.s2b": "A short form: your details, your stage and the specialty.",
    "how.s3t": "We get back to you",
    "how.s3b": "We review your request and contact you on WhatsApp with the details, cost and date.",
    "mentors.title": "Mentors from Mansoura Medicine",
    "mentors.sub": "A profile here does not mean the physician is available now — arrangements are made per request.",
    "apply.title": "Apply in a minute",
    "apply.sub": "Choose trainee or physician and send your details. We reply on WhatsApp.",
    "apply.tabTrainee": "I'm a trainee",
    "apply.tabMentor": "I'm a physician",
    "apply.trust": "Mentorship happens under the physician's supervision, within the setting's policies and with patient consent. mentoro organises the connection; it does not provide medical treatment.",
    "f.name": "Full name",
    "f.namePh": "First, middle and last name",
    "f.phone": "Mobile (WhatsApp)",
    "f.email": "Email",
    "f.university": "University / faculty",
    "f.universityPh": "e.g. Mansoura Medicine",
    "f.stage": "Your stage",
    "f.specialty": "Specialty you want to see",
    "f.specialtyM": "Your specialty",
    "f.specialtyMPh": "e.g. General surgery",
    "f.degree": "Degree",
    "f.place": "Workplace",
    "f.placePh": "Hospital or clinic and city",
    "f.availability": "Your availability",
    "f.availabilityPh": "e.g. two days a week, afternoons",
    "f.governorate": "Governorate",
    "f.notes": "Notes (optional)",
    "f.notesPh": "Anything you would like to add",
    "f.choose": "Select",
    "f.other": "Other",
    "f.submit": "Send request",
    "f.submitM": "Send request",
    "f.note": "We reply on WhatsApp within one working day.",
    "f.noteM": "We contact you on WhatsApp to arrange the details.",
    "f.error": "We could not send the request. Try again, or message us on WhatsApp.",
    "f.required": "This field is required",
    "f.phoneBad": "Enter a valid number: 11 digits starting with 01",
    "f.emailBad": "Enter a valid email",
    "thanks.title": "We received your request",
    "thanks.body": "We will review it and contact you on WhatsApp. In a hurry? Message us on the number below.",
    "footer.whatsapp": "WhatsApp",
    "footer.email": "Email us",
    "footer.apply": "Apply",
    "footer.note": "© 2026 mentoro — clinical mentorship for Egypt's medical community.",
    "stage.student": "Medical student",
    "stage.intern": "Intern",
    "stage.gp": "General practitioner",
    "stage.resident": "Resident",
    "degree.specialist": "Specialist",
    "degree.consultant": "Consultant",
    "degree.assistprof": "Assistant professor",
    "degree.professor": "Professor",
    "spec.gensurg": "General surgery",
    "spec.lap": "Laparoscopic surgery",
    "spec.ortho": "Orthopedics",
    "spec.nsurg": "Neurosurgery",
    "spec.cts": "Cardiothoracic surgery",
    "spec.plastic": "Plastic surgery",
    "spec.uro": "Urology",
    "spec.ent": "ENT",
    "spec.oph": "Ophthalmology",
    "spec.obgyn": "Ob/Gyn",
    "spec.internal": "Internal medicine",
    "spec.cardio": "Cardiology",
    "spec.gastro": "Gastroenterology",
    "spec.chest": "Pulmonology",
    "spec.nephro": "Nephrology",
    "spec.endo": "Endocrinology",
    "spec.rheum": "Rheumatology",
    "spec.hema": "Hematology",
    "spec.onco": "Oncology",
    "spec.neuro": "Neurology",
    "spec.psych": "Psychiatry",
    "spec.peds": "Pediatrics",
    "spec.neon": "Neonatology",
    "spec.anesth": "Anesthesia & ICU",
    "spec.emerg": "Emergency medicine",
    "spec.family": "Family medicine",
    "spec.derm": "Dermatology",
    "m1.name": "Dr. Ahmed Ezzat El Gharib",
    "m1.role": "Consultant in bariatric & endoscopic surgery, lecturer of general surgery — Mansoura Medicine",
    "m2.name": "Dr. Abo Zeid Khodair",
    "m2.role": "Professor and head of neurology departments, founder of the Royal Center for Stroke & Brain Hemorrhage",
    "m3.name": "Dr. Emad Abdullah",
    "m3.role": "Professor of general surgery and endoscopy — Mansoura Medicine",
    "m4.name": "Dr. Moheb Magdy Morris",
    "m4.role": "Professor of cardiology and cardiovascular disease — Mansoura University",
    "m5.name": "Dr. Sherif Refaat",
    "m5.role": "Consultant and assistant professor of medical oncology, hematology and bone marrow transplant — Oncology Center, Mansoura University",
    "m6.name": "Dr. Hesham Ashraf",
    "m6.role": "Specialist in anesthesia and intensive care",
    "m7.name": "Dr. Ibrahim Mandour",
    "m7.role": "Lecturer of orthopaedic surgery at Al-Azhar University, consultant in shoulder and knee arthroscopy and joint replacement",
    "m8.name": "Dr. Abdel Moneim El-Hosy",
    "m8.role": "Royal Eye Center",
    "gov.cairo": "Cairo", "gov.giza": "Giza", "gov.alex": "Alexandria", "gov.dakahlia": "Dakahlia",
    "gov.sharqia": "Sharqia", "gov.qalyubia": "Qalyubia", "gov.kfs": "Kafr El Sheikh", "gov.gharbia": "Gharbia",
    "gov.monufia": "Monufia", "gov.beheira": "Beheira", "gov.ismailia": "Ismailia", "gov.portsaid": "Port Said",
    "gov.suez": "Suez", "gov.damietta": "Damietta", "gov.nsinai": "North Sinai", "gov.ssinai": "South Sinai",
    "gov.benisuef": "Beni Suef", "gov.fayoum": "Fayoum", "gov.minya": "Minya", "gov.assiut": "Assiut",
    "gov.sohag": "Sohag", "gov.qena": "Qena", "gov.luxor": "Luxor", "gov.aswan": "Aswan",
    "gov.redsea": "Red Sea", "gov.newvalley": "New Valley", "gov.matrouh": "Matrouh"
  }
};

var lang = "ar";

function t(key) {
  return (I18N[lang] && I18N[lang][key]) || (I18N.ar[key] || key);
}

function applyLang(next) {
  lang = next;
  var root = document.documentElement;
  root.lang = lang;
  root.dir = lang === "ar" ? "rtl" : "ltr";

  document.querySelectorAll("[data-i18n]").forEach(function (el) {
    el.textContent = t(el.getAttribute("data-i18n"));
  });
  document.querySelectorAll("[data-i18n-ph]").forEach(function (el) {
    el.setAttribute("placeholder", t(el.getAttribute("data-i18n-ph")));
  });
  document.querySelectorAll('input[name="lang"]').forEach(function (el) {
    el.value = lang;
  });

  var toggle = document.getElementById("langToggle");
  if (toggle) toggle.textContent = lang === "ar" ? "EN" : "ع";

  try { localStorage.setItem("mentoro-lang", lang); } catch (e) {}
}

document.addEventListener("DOMContentLoaded", function () {

  var saved = null;
  try { saved = localStorage.getItem("mentoro-lang"); } catch (e) {}
  var qs = new URLSearchParams(location.search).get("lang");
  applyLang(qs === "en" ? "en" : (qs === "ar" ? "ar" : (saved === "en" ? "en" : "ar")));

  var toggle = document.getElementById("langToggle");
  if (toggle) {
    toggle.addEventListener("click", function () {
      applyLang(lang === "ar" ? "en" : "ar");
    });
  }

  /* tabs */
  var tabs = document.querySelectorAll(".tab");
  var forms = { trainee: document.getElementById("form-trainee"), mentor: document.getElementById("form-mentor") };
  var thanks = document.getElementById("thanks");

  tabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      tabs.forEach(function (x) {
        x.classList.toggle("is-active", x === tab);
        x.setAttribute("aria-selected", x === tab ? "true" : "false");
      });
      var which = tab.getAttribute("data-form");
      Object.keys(forms).forEach(function (key) {
        forms[key].hidden = key !== which;
      });
      if (thanks) thanks.hidden = true;
    });
  });

  /* form submit */
  Object.keys(forms).forEach(function (key) {
    var form = forms[key];
    if (!form) return;

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (!validate(form)) return;

      var button = form.querySelector('button[type="submit"]');
      var errorEl = form.querySelector(".form-error");
      if (errorEl) errorEl.hidden = true;

      if (!ENDPOINT) {
        /* endpoint not wired yet: never pretend it was sent */
        if (errorEl) {
          errorEl.innerHTML = t("f.error") + ' <a href="https://wa.me/201013195305">WhatsApp</a>';
          errorEl.hidden = false;
        }
        return;
      }

      var data = new URLSearchParams(new FormData(form));
      data.set("page", location.href);
      var old = button.textContent;
      button.disabled = true;
      button.textContent = lang === "ar" ? "جاري الإرسال…" : "Sending…";

      fetch(ENDPOINT, { method: "POST", mode: "no-cors", body: data })
        .then(function () {
          form.hidden = true;
          if (thanks) thanks.hidden = false;
          if (thanks) thanks.scrollIntoView({ behavior: "smooth", block: "center" });
        })
        .catch(function () {
          if (errorEl) {
            errorEl.innerHTML = t("f.error") + ' <a href="https://wa.me/201013195305">WhatsApp</a>';
            errorEl.hidden = false;
          }
        })
        .finally(function () {
          button.disabled = false;
          button.textContent = old;
        });
    });
  });

  function validate(form) {
    var ok = true;
    form.querySelectorAll("input, select, textarea").forEach(function (el) {
      var field = el.closest(".field");
      if (!field) return;
      var bad = false;

      if (el.hasAttribute("required") && !el.value.trim()) bad = true;
      if (!bad && el.type === "tel" && el.value.trim() && !/^01[0-9]{9}$/.test(el.value.replace(/\s/g, ""))) bad = true;
      if (!bad && el.type === "email" && el.value.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(el.value.trim())) bad = true;

      field.classList.toggle("is-invalid", bad);
      if (bad && ok) {
        el.focus();
        ok = false;
      }
    });
    return ok;
  }
});

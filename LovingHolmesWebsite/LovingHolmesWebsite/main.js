// فتح/إغلاق القائمة بالموبايل
const toggle = document.querySelector(".nav-toggle");
const nav = document.querySelector(".nav");

if (toggle && nav) {
  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });
}

// تمييز رابط الصفحة الحالية
const current = (location.pathname.split("/").pop() || "index.html").toLowerCase();
document.querySelectorAll(".nav a").forEach((a) => {
  if ((a.getAttribute("href") || "").toLowerCase() === current) {
    a.style.fontWeight = "900";
    a.style.textDecoration = "underline";
    a.style.textUnderlineOffset = "4px";
  }
});

/* =========================
   التحقق من بيانات الحجز
========================= */
function validateEntry() {
  const owner = document.getElementById("owner").value;
  const phone = document.getElementById("phone").value;
  const dogtype = document.getElementById("dogtype").value;
  const pkg = document.getElementById("pkg").value;
  const checkin = document.getElementById("checkin").value;
  const checkout = document.getElementById("checkout").value;

  // التحقق من عدم الترك الحقول فارغة
  if (
    owner == "" || owner == null ||
    phone == "" || phone == null ||
    dogtype == "" || dogtype == null ||
    pkg == "" || pkg == null ||
    checkin == "" || checkin == null ||
    checkout == "" || checkout == null
  ) {
    alert("لا يمكن ترك الحقول فارغة، الرجاء إدخال جميع البيانات.");
    return false;
  }
  return true;
}

/* =========================
   التأكيد من الحجز
========================= */
// كوظيفة لتأكيد الحجز
function confirmBooking() {
  return confirm("هل أنت متأكد أنك تريد إرسال طلب الحجز؟");
}

/* =========================
   Form Validation (الحجز)
========================= */
const form = document.querySelector("#bookingForm");
if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const owner = form.querySelector("#owner");
    const phone = form.querySelector("#phone");
    const dogtype = form.querySelector("#dogtype");
    const pkg = form.querySelector("#pkg");
    const checkin = form.querySelector("#checkin");
    const checkout = form.querySelector("#checkout");
    const status = form.querySelector("#formStatus");

    const setErr = (id, msg) => {
      const el = form.querySelector(`#${id}Err`);
      if (el) el.textContent = msg;
    };

    // reset errors
    ["owner","phone","dogtype","pkg","checkin","checkout"].forEach(k => setErr(k, ""));
    status.textContent = "";

    let ok = true;

    if (!owner.value.trim()) { setErr("owner","اسم المالك مطلوب"); ok = false; }
    if (!phone.value.trim() || phone.value.trim().length < 8) { setErr("phone","رقم الهاتف غير صحيح"); ok = false; }
    if (!dogtype.value.trim()) { setErr("dogtype","نوع الكلب مطلوب"); ok = false; }
    if (!pkg.value) { setErr("pkg","اختر الحزمة"); ok = false; }
    if (!checkin.value) { setErr("checkin","اختر تاريخ الدخول"); ok = false; }
    if (!checkout.value) { setErr("checkout","اختر تاريخ الخروج"); ok = false; }

    if (checkin.value && checkout.value) {
      const inDate = new Date(checkin.value);
      const outDate = new Date(checkout.value);
      if (outDate <= inDate) {
        setErr("checkout","تاريخ الخروج يجب أن يكون بعد الدخول");
        ok = false;
      }
    }

    if (!ok) return;

    status.textContent = "تم إرسال الطلب بنجاح (نموذج تجريبي).";
    form.reset();
  });
}

/* =========================
   JS Units المطلوبة
========================= */

// 1) Alert
function showAlert() {
  alert("هذا مثال على نافذة تنبيه (Alert).");
}

// 2) Confirm
function confirmBooking() {
  const ok = confirm("هل أنت متأكد أنك تريد المتابعة؟");
  if (ok) alert("تم التأكيد ✅");
  else alert("تم الإلغاء ❌");
}

// 3) Browser Detection
function detectBrowser() {
  const el = document.getElementById("browserResult");
  if (!el) return;
  el.textContent = `اسم المتصفح: ${navigator.appName} | Code name: ${navigator.appCodeName}`;
}

// 4) Simple Catalogue Search (prompt + if)
function catalogueSearch() {
  const el = document.getElementById("catalogueResult");
  if (!el) return;

  const premium = 1;
  const classic = 2;
  const day = 3;

  const product = prompt("Please enter search product (premium / classic / day)", "");
  if (!product) {
    el.textContent = "لم يتم إدخال شيء.";
    return;
  }

  const p = product.toLowerCase().trim();
  if (p === "premium") el.textContent = "Item found. Catalogue number " + premium;
  else if (p === "classic") el.textContent = "Item found. Catalogue number " + classic;
  else if (p === "day") el.textContent = "Item found. Catalogue number " + day;
  else el.textContent = "Item not found.";
}

// 5) Disable/Enable select
function disableCombo() {
  const s = document.getElementById("demoSelect");
  if (s) s.disabled = true;
}
function enableCombo() {
  const s = document.getElementById("demoSelect");
  if (s) s.disabled = false;
}

// 6) Mouseover / Mouseout
function makeBigger(img) {
  img.style.transform = "scale(1.15)";
}
function normalImage(img) {
  img.style.transform = "scale(1)";
}

/* =========================
   Topbar: Dark mode, Font size, Translate
========================= */
// Keys
const LKEY_DARK = 'lh_dark';
const LKEY_FONT = 'lh_fontSize';
const FONT_STEP = 2;
const MIN_FONT = 12;
const MAX_FONT = 24;

function applyFontSize(size) {
  document.documentElement.style.fontSize = size + 'px';
  localStorage.setItem(LKEY_FONT, String(size));
}

function initTopbar() {
  const darkToggle = document.getElementById('darkToggle');
  const fontInc = document.getElementById('fontInc');
  const fontDec = document.getElementById('fontDec');

  // Apply saved dark
  const savedDark = localStorage.getItem(LKEY_DARK);
  const isDark = savedDark === '1';
  if (isDark) document.body.classList.add('dark');
  if (darkToggle) {
    darkToggle.setAttribute('aria-pressed', String(isDark));
    // swap icon so user knows current state
    darkToggle.textContent = isDark ? '☀️' : '🌙';
  }

  // Apply saved font
  const savedFont = parseInt(localStorage.getItem(LKEY_FONT), 10);
  const base = Number.isFinite(savedFont) ? savedFont : 16;
  applyFontSize(base);

  if (darkToggle) {
    darkToggle.addEventListener('click', () => {
      const nowDark = !document.body.classList.contains('dark');
      document.body.classList.toggle('dark', nowDark);
      localStorage.setItem(LKEY_DARK, nowDark ? '1' : '0');
      darkToggle.setAttribute('aria-pressed', String(nowDark));
      darkToggle.textContent = nowDark ? '☀️' : '🌙';
    });
  }

  if (fontInc) {
    fontInc.addEventListener('click', () => {
      const cur = parseInt(getComputedStyle(document.documentElement).fontSize, 10) || 16;
      const next = Math.min(MAX_FONT, cur + FONT_STEP);
      applyFontSize(next);
    });
  }
  if (fontDec) {
    fontDec.addEventListener('click', () => {
      const cur = parseInt(getComputedStyle(document.documentElement).fontSize, 10) || 16;
      const next = Math.max(MIN_FONT, cur - FONT_STEP);
      applyFontSize(next);
    });
  }

  // Google Translate dynamic loader (will call googleTranslateElementInit)
  if (!window.googleTranslateElementInit) {
    window.googleTranslateElementInit = function () {
      try {
        new google.translate.TranslateElement({ pageLanguage: 'ar', layout: google.translate.TranslateElement.InlineLayout.SIMPLE }, 'google_translate_element');
      } catch (e) { /* ignore */ }
    };

    const s = document.createElement('script');
    s.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
    s.defer = true;
    document.head.appendChild(s);
  }
}

// Initialize after DOM is ready (script is loaded deferred)
document.addEventListener('DOMContentLoaded', initTopbar);
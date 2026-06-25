# تصحيح اتجاه النص — Bidi Fixer

> 🤖 **هذه الإضافة من إنشاء الذكاء الاصطناعي (AI).** الكود كُتب بمساعدة Claude (Anthropic). الكود مفتوح، راجعه وعدّله وانشره بحرّية.
>
> 🤖 **This extension was created by AI.** The code was written with the help of Claude (Anthropic). It's open source — review, edit, and redistribute freely.

إضافة كروم تصلّح خربطة النص العربي/الإنجليزي المختلط (مشكلة الاتجاهين RTL/LTR)، سواء وأنت تكتب في الحقول أو في النص المعروض على الصفحات.

A Chrome extension that fixes scrambled mixed Arabic/English text (the RTL/LTR bidirectional problem), both while typing in fields and in displayed page text.

---

## ✨ المميزات / Features

- **إصلاح حقول الكتابة** — يضبط اتجاه أي خانة إدخال حسب أول حرف تكتبه.
  *Fixes input fields — sets direction based on the first character you type.*
- **إصلاح نص الصفحة** (اختياري) — يرتّب الفقرات المعروضة.
  *Fixes page text (optional) — reorders displayed paragraphs.*
- **يلحق العناصر الجديدة** عبر `MutationObserver` (مهم للشات والمواقع التفاعلية).
  *Catches dynamically-added elements via `MutationObserver`.*
- **خصوصية كاملة** — كل المعالجة محليّة، ما يجمع ولا يرسل أي بيانات.
  *Fully private — all processing is local, no data collected or sent.*

---

## 📦 التثبيت / Installation

1. حمّل الملفات (Code → Download ZIP) أو استنسخ الريبو:
   ```bash
   git clone https://github.com/USERNAME/bidi-fixer.git
   ```
2. افتح كروم على: `chrome://extensions`
3. فعّل **وضع المطوّر / Developer mode** (أعلى اليمين).
4. اضغط **تحميل غير مضغوط / Load unpacked** واختر مجلّد `bidi-fixer`.
5. بتظهر الأيقونة في الشريط — اضغط عليها للتحكم.

---

## ⚙️ الإعدادات / Settings

| الإعداد | الوصف | الافتراضي |
|---|---|---|
| تفعيل الإضافة | مفتاح رئيسي لتشغيل/إيقاف كل شي | ✅ |
| إصلاح حقول الكتابة | يصحّح اتجاه خانات الإدخال (موصى به) | ✅ |
| إصلاح نص الصفحة | يرتّب الفقرات المعروضة (أقوى، قد يغيّر شكل بعض المواقع) | ⬜ |

التغييرات تنطبق فوراً. لو موقع معيّن ما تأثّر، حدّث الصفحة (F5).

---

## 🔧 كيف يشتغل / How it works

- **للحقول:** يضيف `dir="auto"` لكل `input` و`textarea` و`contenteditable`، فيتحدّد الاتجاه تلقائياً من المتصفّح.
- **لنص الصفحة:** يطبّق `unicode-bidi: plaintext` على عناصر النص، فتُرتّب كل فقرة حسب لغتها.
- **التحديث الحي:** `MutationObserver` يلحق العناصر اللي تنضاف بعد تحميل الصفحة.

---

## 🗂️ بنية الملفات / Structure

```
bidi-fixer/
├── manifest.json     # إعدادات الإضافة (Manifest V3)
├── content.js        # منطق التصحيح الأساسي
├── popup.html        # واجهة التحكم
├── popup.js          # منطق الواجهة
├── icons/            # الأيقونات
├── LICENSE           # رخصة MIT
└── README.md
```

---

## 📄 الرخصة / License

[MIT](LICENSE) — استخدم وعدّل وانشر بحرّية.

---

<sub>صُنع بمساعدة الذكاء الاصطناعي 🤖 · Built with the help of AI</sub>

/* =====================================================================
   Whole-Page Arabic ⇄ English Switcher (RTL ⇄ LTR) for Miran NetSec
   - Instant 0ms dictionary translation for all UI, nav, headers, buttons,
     filters, modals, and lecture titles.
   - Optional cached MyMemory ar→en translation for long Arabic prose blocks
     (lesson explanations, feedback, tricks) when online.
   ===================================================================== */

const UI_EN_MAP = {
  // Brand & Topbar
  'مِران': 'Miran',
  'أمن الشبكات': 'Network Security',
  'وضع الامتحان': 'Exam Mode',
  'المذاكرة': 'Study',
  'بنك الأسئلة': 'Question Bank',
  'الأسئلة': 'Bank',
  'الامتحانات': 'Exams',
  'امتحانات': 'Exams',
  'الفاينل': 'Finals',
  'أكمل': 'Complete',
  'المصطلحات': 'Terms',
  'أكمل والمصطلحات العلمية': 'Complete & Scientific Terms',
  'المراجعة': 'Revision',
  'المسائل': 'Labs',
  'التريكات': 'Tricks',
  'أخطائي': 'Mistakes',
  'المحفوظات': 'Saved',
  'ترجم': 'عربي',
  'عربي ✓': 'EN ✓',
  // Hero & Rail
  'د. حسام مفتاح': 'Dr. Hossam Moftah',
  '٨ محاضرات': '8 Lectures',
  'المحاضرات': 'Lectures',
  'إضافي من دفعة 2025': 'Extra from 2025 cohort',
  'محتوى إضافي من 2025، خارج الامتحان الشامل الافتراضي.': 'Extra 2025 content, outside the default comprehensive exam.',
  'الشرح': 'Notes',
  'حل الأسئلة': 'Practice',
  'السلايدات': 'Slides',
  'درس': 'lessons',
  'مثال تطبيقي': 'Practical Example',
  'من بين السطور': 'Exam Trap',
  'اتسألت إزاي في الميد؟': 'How was it asked in the Midterm?',
  'الدرس التالي': 'Next Lesson',
  'المحاضرة الإضافية': 'Extra Lecture',
  'الشرح التفصيلي الكامل للسلايدات': 'Full Detailed Slide Explanation',
  'محاضرة إضافية (دفعة 2025)': 'Extra Lecture (2025 cohort)',
  // Quiz & Feedback
  'السابق': 'Previous',
  'التالي': 'Next',
  'النتيجة': 'Results',
  'تسليم الامتحان': 'Submit Exam',
  'مسح الاختيار': 'Clear',
  'إنهاء التدريب': 'End Practice',
  'علّم للمراجعة': 'Flag for Review',
  'إلغاء العلامة': 'Unflag',
  'إجابة صح': 'Correct Answer',
  'الإجابة محتاجة مراجعة': 'Needs Review',
  'السؤال متساب': 'Unanswered',
  'راجع الشرح': 'Review Notes',
  'إعادة التدريب': 'Retry',
  'حل الغلط تاني': 'Retry Mistakes',
  'مراجعة كل الإجابات': 'Review All Answers',
  'رجوع': 'Back',
  'رجوع للنتيجة': 'Back to Results',
  'صح أو غلط': 'True / False',
  'اختيار من متعدد': 'Multiple Choice',
  'ممتاز، كله صح!': 'Awesome, 100% correct!',
  'أسئلة محتاجة مراجعة': 'Questions to Review',
  'من نص السلايد': 'From Slide Text',
  'كمّل السلايد': 'Complete the Slide',
  'تدريب من المحاضرة': 'Lesson Practice',
  // Question Bank
  'اختار جزء من المنهج أو راجع الأسئلة اللي اتكررت في الميدين.': 'Filter by lecture, source, or review repeated midterm questions.',
  'ابدأ المراجعة': 'Start Review',
  'كل المحاضرات الأساسية': 'All Core Lectures (1–8)',
  'الميدين بدون تكرار': 'Both Midterms (Unique)',
  'المتكرر في الميدين': 'Repeated in Both Midterms',
  'نماذج extra.pdf': 'extra.pdf Practice Models',
  'أسئلة مقترحة (إعداد الموقع)': 'Suggested Questions (Site)',
  'كل الأسئلة': 'All Questions',
  'لسه ما حلّتهاش': 'Unsolved Only',
  'حل الكل': 'Practice All',
  'عرض المزيد': 'Show More',
  'جرّب كلمة تانية أو غيّر الفلتر.': 'Try another keyword or change the filter.',
  // Collections
  'هنا هتلاقي الدروس والأسئلة اللي حفظتها.': 'Here are the lessons and questions you bookmarked.',
  'أي سؤال تغلط فيه أو تسيبه في الامتحان هيفضل هنا لحد ما تحلّه صح.': 'Any missed or skipped question stays here until you solve it correctly.',
  'ابدأ التدريب': 'Start Practice',
  'لسه مفيش محفوظات': 'No saved items yet',
  'مفيش أخطاء للمراجعة': 'No mistakes to review!',
  'افتح بنك الأسئلة': 'Open Question Bank',
  // Exams page
  'حلّ في الوقت المحدد، وبعد التسليم راجع إجاباتك مع السلايدات.': 'Solve under timed conditions, then review answers with slides.',
  'ميد د. حسام': 'Dr. Hossam Midterm',
  'ابدأ الامتحان': 'Start Exam',
  'نسخة بالإجابات': 'Answered PDF',
  'امتحان تدريبي للفاينل': 'Mock Final Exam',
  'آخر المحاولات': 'Recent Attempts',
  'الملفات الأصلية والسكاشن': 'Original Files & Sections',
  'السكاشن العشرة': '10 Section PDFs',
  'امتحانات أقدم للتدريب': 'Older Practice Exams',
  'المحاضرات كاملة (PDF للقراءة)': 'Full Lecture PDFs (Readable)',
  'افتح PDF المحاضرة': 'Open Lecture PDF',
  'تعذّر تحميل صورة السلايد — افتح ملف الـ PDF الكامل بالأسفل.': 'Could not load slide image — open the full readable PDF below.',
  'المقرر الأساسي (١–٨)': 'Core Curriculum (1–8)',
  'بعد الميد (٥–٨)': 'Post-Midterm (5–8)',
  'قبل الميد (١–٤)': 'Pre-Midterm (1–4)',
  'الإضافي (٩)': 'Extra (9)',
  'ميد نوفمبر 2026': 'Nov 2026 Midterm',
  'ميد نوفمبر 2025': 'Nov 2025 Midterm',
  // Labs & Tricks
  'معمل المسائل (RSA & Diffie-Hellman)': 'Interactive Labs (RSA & Diffie-Hellman)',
  'حاسبة خطوة بخطوة + كل تمارين واجبات د. حسام ونماذج extra.pdf مع مصحح أرقام تلقائي!': 'Step-by-step calculators + all Dr. Hossam assignments & extra.pdf sets with automatic numeric checking!',
  'حاسبة RSA التفاعلية (خطوة بخطوة)': 'Live RSA Step-by-Step Calculator',
  'حاسبة Diffie-Hellman التفاعلية': 'Live Diffie-Hellman Calculator',
  'احسب ووضّح الخطوات': 'Compute & Show Steps',
  'تحقق من أرقامي ✓': 'Check My Numbers ✓',
  'اعرض خطوات الحل': 'Show Solution Steps',
  'إخفاء الحل': 'Hide Solution',
  'تريكات د. حسام والمقارنات السريعة': 'Dr. Hossam Exam Tricks & Comparison Tables',
  'أهم الجداول والفروق المتكررة في الامتحانات عشان تراجع المنهج في 10 دقايق.': 'High-yield tables and exam traps to review the whole course in 10 minutes.',
  // Modals & Misc
  'بحث في مِران': 'Search Miran',
  'تقدّمي': 'My Progress',
  'درس مكتمل': 'Completed Lessons',
  'سؤال أساسي': 'Core Questions',
  'تسليم الامتحان؟': 'Submit Exam?',
  'راجع إجاباتك': 'Keep Reviewing',
  'سلّم واعرض النتيجة': 'Submit & Grade',
  'مفيش نتيجة بالاسم ده.': 'No matching results found.',
  'لو الموقع فادك بحاجة، ادعي لعمر دعوة حلوة من قلبك 🤍': 'If this site helped you, please keep Omar in your prayers 🤍'
};

const UI_EN_REGEX = [
  [/^محاضرة (\d+)$/, 'Lecture $1'],
  [/^محاضرة (\d+) · (.+)$/, 'Lecture $1 · $2'],
  [/^سلايد (\d+)$/, 'Slide $1'],
  [/^سلايد (\d+) من (\d+)$/, 'Slide $1 of $2'],
  [/^سلايد (\d+)–(\d+)$/, 'Slides $1–$2'],
  [/^ملخص سريع لكروت السلايدات \((\d+) نقاط\)$/, 'Quick Slide Cards Summary ($1 points)'],
  [/^السؤال (\d+) من (\d+)$/, 'Question $1 of $2'],
  [/^باقي (\d+) سؤال$/, '$1 left'],
  [/^(\d+) سؤال$/, '$1 questions'],
  [/^(\d+) سؤال تدريب$/, '$1 practice Qs'],
  [/^حل أسئلة الدرس \((\d+)\)$/, 'Practice Lesson ($1)'],
  [/^تدريب عشوائي \((\d+)\)$/, 'Random Quiz ($1)'],
  [/^(\d+) صح$/, '$1 correct'],
  [/^(\d+) غلط$/, '$1 wrong'],
  [/^(\d+) متساب$/, '$1 skipped'],
  [/^ميد 20(\d+) · س (\d+)( · اتكرر في 2025)?$/, (_, y, n, r) => `Midterm 20${y} · Q${n}${r ? ' · Repeated in 2025' : ''}`],
  [/^(\d+) · (.+)$/, (_, n, rest) => `${n} · ${rest}`]
];

const arEnCache = {};
try { Object.assign(arEnCache, JSON.parse(localStorage.getItem('miran-ns-aren-v1') || '{}')); } catch {}
function saveArEn() { try { localStorage.setItem('miran-ns-aren-v1', JSON.stringify(arEnCache)); } catch {} }

function translateExact(str) {
  const t = str.trim();
  if (!t) return null;
  if (UI_EN_MAP[t]) return UI_EN_MAP[t];
  for (const [re, rep] of UI_EN_REGEX) {
    if (re.test(t)) return t.replace(re, rep);
  }
  return null;
}

function hasArabic(s) {
  return /[\u0600-\u06FF]/.test(s);
}

async function fetchEnFromAr(text) {
  const k = text.trim();
  if (arEnCache[k]) return arEnCache[k];
  const url = 'https://api.mymemory.translated.net/get?q=' + encodeURIComponent(k) + '&langpair=ar|en';
  const res = await fetch(url);
  if (!res.ok) throw new Error('net');
  const data = await res.json();
  const tr = data?.responseData?.translatedText;
  if (!tr) throw new Error('empty');
  arEnCache[k] = tr;
  saveArEn();
  return tr;
}

/* Walk visible DOM text nodes and translate UI + queue Arabic prose blocks */
function applyPageLanguage(lang) {
  const isEn = lang === 'en';
  document.documentElement.lang = isEn ? 'en' : 'ar';
  document.documentElement.dir = isEn ? 'ltr' : 'rtl';
  document.title = isEn ? 'Miran | Network Security' : 'مِران | أمن الشبكات';
  const dua = document.querySelector('.dua-note');
  if (dua) dua.textContent = isEn ? 'If this site helped you, please keep Omar in your prayers 🤍' : 'لو الموقع فادك بحاجة، ادعي لعمر دعوة حلوة من قلبك 🤍';
  if (!isEn) return;

  // Replace lecture Arabic titles with English titles from `en[]`
  if (typeof lectures !== 'undefined' && typeof en !== 'undefined') {
    lectures.forEach((ar, idx) => {
      if (ar && en[idx]) UI_EN_MAP[ar] = en[idx];
    });
  }

  const root = document.body;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      const p = node.parentElement;
      if (!p) return NodeFilter.FILTER_REJECT;
      const tag = p.tagName;
      if (['SCRIPT', 'STYLE', 'CODE', 'PRE', 'TEXTAREA'].includes(tag)) return NodeFilter.FILTER_REJECT;
      if (p.classList.contains('keep-ar')) return NodeFilter.FILTER_REJECT;
      const txt = node.nodeValue.trim();
      if (!txt || !hasArabic(txt)) return NodeFilter.FILTER_REJECT;
      return NodeFilter.FILTER_ACCEPT;
    }
  });

  const nodes = [];
  let n;
  while ((n = walker.nextNode())) nodes.push(n);

  const proseQueue = [];
  for (const node of nodes) {
    const raw = node.nodeValue;
    const trimmed = raw.trim();
    const exact = translateExact(trimmed);
    if (exact) {
      node.nodeValue = raw.replace(trimmed, exact);
    } else if (arEnCache[trimmed]) {
      node.nodeValue = raw.replace(trimmed, arEnCache[trimmed]);
    } else if (trimmed.length >= 12 && trimmed.length <= 420) {
      // Translate Arabic sentences/explanations gracefully in background
      proseQueue.push({ node, text: trimmed });
    }
  }

  // Explicitly translate <option> elements (some browsers skip them in TreeWalker)
  document.querySelectorAll('select option').forEach(opt => {
    const trimmed = opt.textContent.trim();
    const exact = translateExact(trimmed);
    if (exact) opt.textContent = exact;
  });

  // Translate placeholders too
  document.querySelectorAll('input[placeholder], textarea[placeholder]').forEach(el => {
    const ph = el.placeholder.trim();
    if (ph === 'ابحث عن كلمة أو مصطلح') el.placeholder = 'Search by keyword or term';
    if (ph === 'اسم درس، مصطلح أو سؤال') el.placeholder = 'Lesson name, term, or question';
  });

  // Translate queued prose in small batches (never freezes UI)
  if (proseQueue.length) {
    const batch = proseQueue.slice(0, 14);
    (async () => {
      for (const item of batch) {
        if (state.lang !== 'en') break;
        if (!item.node.isConnected) continue;
        try {
          const translated = await fetchEnFromAr(item.text);
          if (state.lang === 'en' && item.node.isConnected && item.node.nodeValue.trim() === item.text) {
            item.node.nodeValue = item.node.nodeValue.replace(item.text, translated);
          }
        } catch {
          break; // offline or rate-limited — UI stays clean & responsive
        }
      }
    })();
  }
}

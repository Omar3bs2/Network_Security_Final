'use strict';
/* =====================================================================
   MIRAN Network Security — Unified Final Exam, Completion, Revision &
   Deduplication Engine (Compatible with existing miran-network-1 state)
   ===================================================================== */

// Ensure new state fields exist without overwriting any legacy progress
state.compStatus = state.compStatus || {};      // { c001: 'known'|'review'|'difficult'|'memorized' }
state.compAttempts = state.compAttempts || {};  // { c001: { right, wrong, last } }
state.qDiff = state.qDiff || {};                // { [id]: 'difficult'|'mastered' }
state.finalSettings = Object.assign({ mins: 90, w59: 70, writtenMarks: 16 }, state.finalSettings || {});
state.finalExam = state.finalExam || null;      // active unfinished final exam
state.finalHistory = state.finalHistory || [];  // completed final exam attempts
state.lastActivity = state.lastActivity || null;
state.dailyRev = state.dailyRev || { date: '', count: 0 };

// Final 2026 Dr. Hossam focus topics per lecture (shown cleanly in Study view)
const LEC_FINAL_FOCUS = {
  4: 'جاء منها سؤال 1 في فاينل 2026 (خصائص التوقيع الرقمي: Integrity & Authentication فقط بدون سرية).',
  5: '⭐ أولوية عالية جداً! جاء منها 9 أسئلة في فاينل 2026 (طبقة TLS، منفذ 443، التشفير المتماثل للسرية، المفتاح العام للمصادقة، 4 مفاتيح Toy TLS، أرقام التسلسل ضد Replay، 1-RTT، خطر 0-RTT، SHA-256/384).',
  6: '⭐ أولوية عالية جداً! جاء منها 3 أسئلة في فاينل 2026 (Transport mode بيشفّر الـ payload فقط، SPI لتمييز الـ SA، والـ SA أحادية الاتجاه one-way).',
  7: '⭐ أولوية عالية جداً! جاء منها 4 أسئلة في فاينل 2026 (802.11 Associate أولاً، اختصار EAP، طرفا EAP هما Mobile وAS، وقرار المصادقة في 5G من الشبكة الأصلية).',
  8: '⭐ أولوية عالية جداً! جاء منها 7 أسئلة في فاينل 2026 (SYN flooding، وظيفة ICMP، منع ACK=0 الوارد، ترتيب ACL من أعلى لأسفل، Port scanning، Stateful firewall، وApplication gateways).',
  9: '⭐ أولوية عالية جداً! جاء منها 6 أسئلة في فاينل 2026 (البيانات الوصفية Qualitative، تحليل المشاعر Sentiment vs Anomaly، LDA مش للتشفير، محدودية طاقة IoT، وNLP لتحسين إتاحة الاستخدام).'
};

/* ---------------- Deduplication & Unified Question Registry ---------------- */
const NS_STATS = {
  existingBefore: 0,
  uniqueBefore: 0,
  importedTotal: 0,
  duplicatesCount: 0,
  duplicates: [],
  uniqueTotal: 0,
  uniqueIds: [],
  byLec: {},
  byType: { mcq: 0, tf: 0, complete: 0 }
};

const _seenFp = new Map();
function _qFp(stem, opts) {
  const s = (typeof nsNorm === 'function' ? nsNorm(stem) : String(stem).toLowerCase().trim());
  const o = (opts || []).map(x => (typeof nsNorm === 'function' ? nsNorm(x) : String(x).toLowerCase().trim())).sort().join('|');
  return s + '||' + o;
}

function _registerExisting() {
  const allLegacy = Object.keys(db);
  NS_STATS.existingBefore = allLegacy.length;
  for (const id of allLegacy) {
    const q = db[id];
    q.type = (q.opts && q.opts.length === 2 && q.opts[0] === 'True') ? 'tf' : 'mcq';
    q.source = q.srcTag || (q.yr ? `ميد 20${q.yr}` : q.quote ? 'كمّل السلايد' : 'بنك المحاضرة');
    q.priority = q.l >= 5 ? 'high' : 'normal';
    const fp = _qFp(q.stem, q.opts);
    if (_seenFp.has(fp)) {
      q.dupOf = _seenFp.get(fp);
      NS_STATS.duplicates.push({ id, dupOf: q.dupOf, source: q.source, stem: q.stem });
    } else {
      _seenFp.set(fp, id);
      NS_STATS.uniqueIds.push(id);
    }
  }
  NS_STATS.uniqueBefore = NS_STATS.uniqueIds.length;
}

function _registerNewItem(obj) {
  NS_STATS.importedTotal++;
  const t = topics.find(tp => tp.lec === obj.l && obj.s >= tp.from && obj.s <= tp.to)
    || topics.find(tp => tp.lec === obj.l) || topics[0];
  obj.i = t ? t.i : 0;
  const fp = _qFp(obj.stem, obj.type === 'complete' ? [obj.ans] : obj.opts);
  if (_seenFp.has(fp)) {
    obj.dupOf = _seenFp.get(fp);
    NS_STATS.duplicates.push({ id: obj.id, dupOf: obj.dupOf, source: obj.source, stem: obj.stem });
  } else {
    _seenFp.set(fp, obj.id);
    NS_STATS.uniqueIds.push(obj.id);
  }
  db[obj.id] = obj;
  return obj;
}

function initUnifiedBank() {
  if (NS_STATS.importedTotal > 0) return; // idempotent: never duplicate on re-run!
  _registerExisting();

  if (typeof FINAL_2026 !== 'undefined') {
    FINAL_2026.mcq.forEach(x => _registerNewItem({
      id: x.id, l: x.l, s: x.s, type: 'mcq', topic: x.topic, stem: x.stem, opts: x.opts, a: x.a,
      ex: x.ex, correctionNote: x.correctionNote, source: 'فاينل 2026', srcTag: 'فاينل يناير 2026 · س' + x.n,
      examYear: 2026, examForm: 'final2026', origNum: x.n, priority: x.l >= 5 ? 'high' : 'normal', isPrevExam: true
    }));
    FINAL_2026.tf.forEach(x => _registerNewItem({
      id: x.id, l: x.l, s: x.s, type: 'tf', topic: x.topic, stem: x.stem, opts: ['True', 'False'], a: x.a,
      ex: x.ex, correction: x.correction, source: 'فاينل 2026', srcTag: 'فاينل يناير 2026 · صح/غلط س' + x.n,
      examYear: 2026, examForm: 'final2026', origNum: x.n, priority: x.l >= 5 ? 'high' : 'normal', isPrevExam: true
    }));
  }

  if (typeof PRACTICE_FINALS !== 'undefined') {
    ['A', 'B', 'C'].forEach(form => {
      const pf = PRACTICE_FINALS[form];
      pf.mcq.forEach(x => _registerNewItem({
        id: x.id, l: x.l, s: x.s, type: 'mcq', topic: x.topic, stem: x.stem, opts: x.opts, a: x.a,
        ex: x.ex, source: pf.source, srcTag: `Practice Final ${form} · س${x.n}`,
        examForm: pf.id, origNum: x.n, priority: x.l >= 5 ? 'high' : 'normal'
      }));
      pf.tf.forEach(x => _registerNewItem({
        id: x.id, l: x.l, s: x.s, type: 'tf', topic: x.topic, stem: x.stem, opts: ['True', 'False'], a: x.a,
        ex: x.ex, correction: x.correction, source: pf.source, srcTag: `Practice Final ${form} · صح/غلط س${x.n}`,
        examForm: pf.id, origNum: x.n, priority: x.l >= 5 ? 'high' : 'normal'
      }));
      pf.complete.forEach(x => _registerNewItem({
        id: x.id, l: x.l, s: x.s, type: 'complete', topic: x.topic, stem: x.q, q: x.q, ans: x.ans, alts: x.alts || [],
        opts: [], a: 0, ex: x.ex, source: pf.source, srcTag: `Practice Final ${form} · أكمل س${x.n}`,
        examForm: pf.id, origNum: x.n, priority: x.l >= 5 ? 'high' : 'normal', kind: x.kind
      }));
    });
  }

  if (typeof COMPLETION_ITEMS !== 'undefined') {
    COMPLETION_ITEMS.forEach(x => {
      const firstSlide = parseInt(String(x.slide).split(/[,\-\s]+/)[0], 10) || 1;
      _registerNewItem({
        id: x.id, l: x.lec, s: firstSlide, slideLabel: x.slide, type: 'complete',
        topic: x.topicEn, topicAr: x.topicAr, stem: x.q, q: x.q, ans: x.ans, ar: x.ar, arMeaning: x.ar,
        tip: x.tip, ex: `${x.ar}${x.tip ? ' — ' + x.tip : ''}`, opts: [], a: 0,
        source: 'بنك أكمل (312)', srcTag: `أكمل #${x.num} · م${x.lec}${x.isCore8 ? ' · CORE 8' : ''}`,
        origNum: x.num, setId: x.setId, isCore8: x.isCore8, isQuick40: x.isQuick40, priority: x.priority
      });
    });
  }

  NS_STATS.duplicatesCount = NS_STATS.duplicates.length;
  NS_STATS.uniqueTotal = NS_STATS.uniqueIds.length;
  for (let l = 1; l <= 9; l++) {
    NS_STATS.byLec[l] = { mcq: 0, tf: 0, complete: 0, total: 0 };
  }
  NS_STATS.byType = { mcq: 0, tf: 0, complete: 0 };
  NS_STATS.uniqueIds.forEach(id => {
    const q = db[id];
    if (!q) return;
    const tp = q.type || 'mcq';
    NS_STATS.byType[tp] = (NS_STATS.byType[tp] || 0) + 1;
    if (NS_STATS.byLec[q.l]) {
      NS_STATS.byLec[q.l][tp]++;
      NS_STATS.byLec[q.l].total++;
    }
  });
}

/* ---------------- Progress & Daily Helpers ---------------- */
function setLastActivity(type, label, target) {
  state.lastActivity = { type, label, target, at: Date.now() };
  persist();
}
function bumpDailyRev() {
  const today = new Date().toISOString().slice(0, 10);
  if (!state.dailyRev || state.dailyRev.date !== today) state.dailyRev = { date: today, count: 1 };
  else state.dailyRev.count++;
}
function getDailyCount() {
  const today = new Date().toISOString().slice(0, 10);
  return state.dailyRev && state.dailyRev.date === today ? state.dailyRev.count : 0;
}
function getMasteryStats() {
  const unique = NS_STATS.uniqueIds;
  let attempted = 0, right = 0;
  const lecStat = {};
  for (let l = 1; l <= 9; l++) lecStat[l] = { att: 0, ok: 0, total: NS_STATS.byLec[l].total };

  unique.forEach(id => {
    const q = db[id];
    if (!q) return;
    if (q.type === 'complete') {
      const ca = state.compAttempts[id];
      if (ca && (ca.right > 0 || ca.wrong > 0)) {
        attempted++;
        lecStat[q.l].att++;
        if (ca.last === 'ok') { right++; lecStat[q.l].ok++; }
      }
    } else if (has(state.answers, id)) {
      attempted++;
      lecStat[q.l].att++;
      if (state.answers[id] === q.a) { right++; lecStat[q.l].ok++; }
    }
  });

  const acc = attempted ? Math.round((right / attempted) * 100) : 0;
  const compMastered = COMPLETION_ITEMS.filter(x => ['known', 'memorized'].includes(state.compStatus[x.id])).length;
  const ranked = Object.entries(lecStat).filter(([, s]) => s.att >= 3)
    .map(([l, s]) => ({ l: +l, pct: Math.round((s.ok / s.att) * 100), att: s.att, ok: s.ok }))
    .sort((a, b) => b.pct - a.pct);

  return {
    uniqueTotal: unique.length, attempted, right, wrongCount: attempted - right, acc,
    compMastered, compTotal: COMPLETION_ITEMS.length,
    lecStat, strongest: ranked[0] || null, weakest: ranked.length ? ranked[ranked.length - 1] : null
  };
}

function getFormStats(formId) {
  const runs = (state.finalHistory || []).filter(r => r.formId === formId);
  if (!runs.length) return { attempts: 0, best: null, last: null };
  const pcts = runs.map(r => r.pct ?? 0);
  return { attempts: runs.length, best: Math.max(...pcts), last: runs[0] };
}

/* ---------------- Compact Study Dashboard ---------------- */
function renderDashboard() {
  const st = getMasteryStats();
  const missCount = wrong().length;
  const contTarget = state.finalExam ? 'finalResume' : state.lastActivity ? state.lastActivity.target : ('topic:' + state.ti);
  const contLabel = state.finalExam ? 'استكمال الامتحان المتوقف' : state.lastActivity ? state.lastActivity.label : ('محاضرة ' + topics[state.ti].lec);
  return `
  <section class="card dash-card">
    <div class="dash-stats">
      <div class="dstat"><strong>${st.uniqueTotal}</strong><span>سؤال فريد</span></div>
      <div class="dstat"><strong>${st.attempted}</strong><span>تم حلّه</span></div>
      <div class="dstat"><strong>${st.acc}%</strong><span>الدقة</span></div>
      <div class="dstat"><strong>${st.compMastered}/${st.compTotal}</strong><span>إتقان أكمل</span></div>
      <div class="dstat"><strong>${getDailyCount()}</strong><span>مراجعة اليوم</span></div>
    </div>
    ${st.strongest || st.weakest ? `<div class="dash-insights">
      ${st.strongest ? `<span class="ins good">أقوى محاضرة: م${st.strongest.l} (${st.strongest.pct}%)</span>` : ''}
      ${st.weakest && st.weakest.l !== st.strongest?.l ? `<span class="ins bad">تحتاج تركيز: م${st.weakest.l} (${st.weakest.pct}%)</span>` : ''}
      <span class="ins">تركيز الفاينل: 70% محاضرات 5–9 · 30% محاضرات 1–4 (توصية)</span>
    </div>` : `<div class="dash-insights"><span class="ins">⭐ الأولوية الموصى بها: المحاضرات 5–9 (خاصة 7، 8، 9) — جاء منها 29 من 30 سؤالاً في فاينل 2026!</span></div>`}
    <div class="dash-shortcuts">
      ${b('startMockFinal', 'ابدأ فاينل (38 سؤال)', 'test', 'sc-btn sc-pri')}
      ${b('openFinal:final2026:exam', 'فاينل 2026 (30)', 'cap', 'sc-btn')}
      ${b('openFinal:practiceA:exam', 'نموذج A', 'file', 'sc-btn')}
      ${b('openFinal:practiceB:exam', 'نموذج B', 'file', 'sc-btn')}
      ${b('openFinal:practiceC:exam', 'نموذج C', 'file', 'sc-btn')}
      ${b('nav:comp', 'أكمل (312)', 'pen', 'sc-btn sc-hl')}
      ${b('compMode:core8', 'CORE 8 (72)', 'lamp', 'sc-btn sc-hl')}
      ${b('compMode:quick40', 'مراجعة سريعة (40)', 'clock', 'sc-btn sc-hl')}
      ${b('compMode:flash', 'فلاش كاردز', 'cards', 'sc-btn')}
      ${b('nav:bank', 'بنك الأسئلة', 'layers', 'sc-btn')}
      ${b('nav:rev', `أخطائي والمراجعة (${missCount})`, 'retry', 'sc-btn')}
      ${b(contTarget, 'كمل: ' + esc(contLabel), 'book', 'sc-btn')}
    </div>
  </section>`;
}

/* ---------------- Final Exam Generator & Engine ---------------- */
function weightedPick(pool, count, w59) {
  const arr = mix(pool);
  const p59 = arr.filter(x => x.l >= 5);
  const p79 = mix(p59.filter(x => x.l >= 7));
  const p56 = mix(p59.filter(x => x.l <= 6));
  const p14 = mix(arr.filter(x => x.l <= 4));

  const target59 = Math.min(p59.length, Math.round(count * (w59 / 100)));
  const target14 = Math.min(p14.length, count - target59);
  const target79 = Math.min(p79.length, Math.round(target59 * 0.65)); // extra boost to L7–L9
  const chosen = [];
  const used = new Set();
  const pushFrom = (list, lim) => {
    for (const item of list) {
      if (chosen.length >= count || lim <= 0) break;
      if (!used.has(item.id)) { used.add(item.id); chosen.push(item); lim--; }
    }
  };
  pushFrom(p79, target79);
  pushFrom(p56, target59 - chosen.length);
  pushFrom(p59, target59 - chosen.length);
  pushFrom(p14, target14);
  pushFrom(arr, count - chosen.length);
  return mix(chosen).slice(0, count);
}

function buildFinalExamRun(formId, mode = 'exam') {
  const cfg = state.finalSettings;
  if (formId === 'final2026') {
    const mcq = FINAL_2026.mcq.map(x => db[x.id]);
    const tf = FINAL_2026.tf.map(x => db[x.id]);
    return {
      formId: 'final2026', title: FINAL_2026.arTitle, titleEn: FINAL_2026.title,
      mode, isOfficial: true, hasWritten: false,
      mcq, tf, complete: [],
      mcqMarks: {}, tfMarks: {}, compInputs: {}, compResults: {}, flags: {},
      mins: 60, writtenMarks: 0, end: mode === 'exam' ? Date.now() + 60 * 60000 : null,
      submitted: false, activePart: 'mcq'
    };
  }
  if (['practiceA', 'practiceB', 'practiceC'].includes(formId)) {
    const key = formId.slice(-1);
    const pf = PRACTICE_FINALS[key];
    return {
      formId, title: pf.arTitle, titleEn: pf.title,
      mode, isOfficial: false, hasWritten: true,
      mcq: pf.mcq.map(x => db[x.id]),
      tf: pf.tf.map(x => db[x.id]),
      complete: pf.complete.map(x => db[x.id]),
      mcqMarks: {}, tfMarks: {}, compInputs: {}, compResults: {}, flags: {},
      mins: cfg.mins, writtenMarks: cfg.writtenMarks, end: mode === 'exam' ? Date.now() + cfg.mins * 60000 : null,
      submitted: false, activePart: 'mcq'
    };
  }
  // Generated Mock Final (38 Qs: 20 MCQ + 10 T/F + 8 Complete) from unique pool
  const mcqPool = NS_STATS.uniqueIds.map(id => db[id]).filter(q => q && q.type === 'mcq');
  const tfPool = NS_STATS.uniqueIds.map(id => db[id]).filter(q => q && q.type === 'tf');
  const compPool = COMPLETION_ITEMS.map(x => db[x.id]).filter(Boolean);
  const w59 = Math.max(0, Math.min(100, +cfg.w59 || 70));

  const mcq = weightedPick(mcqPool, 20, w59);
  const tf = weightedPick(tfPool, 10, w59);
  const complete = weightedPick(compPool, 8, w59);

  return {
    formId: 'mockFinal', title: `امتحان فاينل تدريبي مولّد (38 سؤال)`, titleEn: 'Generated Mock Final',
    mode, isOfficial: false, hasWritten: true, generatedW59: w59,
    mcq, tf, complete,
    mcqMarks: {}, tfMarks: {}, compInputs: {}, compResults: {}, flags: {},
    mins: cfg.mins, writtenMarks: cfg.writtenMarks, end: mode === 'exam' ? Date.now() + cfg.mins * 60000 : null,
    submitted: false, activePart: 'mcq'
  };
}

let activeFinalReview = null;
function _allFinalItems(run) {
  return [...run.mcq, ...run.tf, ...run.complete];
}

function gradeFinalRun(run) {
  let mcqOk = 0, tfOk = 0, compOk = 0, compPending = 0;
  run.mcq.forEach(q => {
    const val = run.mcqMarks[q.id];
    if (val === q.a) mcqOk++;
    if (val !== undefined) { state.answers[q.id] = val; bumpDailyRev(); }
  });
  run.tf.forEach(q => {
    const val = run.tfMarks[q.id];
    if (val === q.a) tfOk++;
    if (val !== undefined) { state.answers[q.id] = val; bumpDailyRev(); }
  });
  run.complete.forEach(q => {
    const inp = run.compInputs[q.id] || '';
    const existing = run.compResults[q.id];
    const res = existing && existing.manual ? existing : checkCompletionAnswer(inp, q);
    run.compResults[q.id] = res;
    if (res.status === 'exact' || res.manual === 'ok') {
      compOk++;
      state.compAttempts[q.id] = { right: (state.compAttempts[q.id]?.right || 0) + 1, wrong: state.compAttempts[q.id]?.wrong || 0, last: 'ok' };
    } else if (res.status === 'close' && !res.manual) {
      compPending++;
    } else {
      state.compAttempts[q.id] = { right: state.compAttempts[q.id]?.right || 0, wrong: (state.compAttempts[q.id]?.wrong || 0) + 1, last: 'bad' };
    }
    if (inp.trim()) bumpDailyRev();
  });

  const totalQs = run.mcq.length + run.tf.length + run.complete.length;
  const totalOk = mcqOk + tfOk + compOk;
  const wMarks = run.hasWritten ? (+run.writtenMarks || 16) : 0;
  const maxPoints = run.mcq.length + run.tf.length + wMarks;
  const earnedPoints = mcqOk + tfOk + (run.complete.length ? (compOk / run.complete.length) * wMarks : 0);
  const pct = maxPoints ? Math.round((earnedPoints / maxPoints) * 100) : 0;

  return { mcqOk, tfOk, compOk, compPending, totalQs, totalOk, maxPoints, earnedPoints: +earnedPoints.toFixed(1), pct };
}

function submitFinalExam(expired = false) {
  if (!state.finalExam) return;
  dlg.close();
  const run = state.finalExam;
  run.submitted = true;
  run.expired = expired;
  run.date = Date.now();
  const g = gradeFinalRun(run);
  run.scoreSummary = g;
  run.pct = g.pct;

  state.finalHistory.unshift(JSON.parse(JSON.stringify(run)));
  state.finalHistory = state.finalHistory.slice(0, 20);
  activeFinalReview = run;
  state.finalExam = null;
  page = 'finalResult';
  setLastActivity('final', run.title, 'openFinal:' + run.formId + ':exam');
  persist();
  render('top');
}

/* ---------------- Final Exams Hub Page ---------------- */
function finalsPage() {
  const cfg = state.finalSettings;
  const forms = [
    { id: 'final2026', num: '01', badge: 'امتحان جامعي سابق', badgeCls: 'is-extra', title: FINAL_2026.arTitle, sub: `${FINAL_2026.date} · 20 اختيار + 10 صح/غلط (30 سؤال مصوّر فقط)`, desc: FINAL_2026.noteAr, pdf: 'final-2026.pdf', pdfSol: 'final-2026-solved.pdf' },
    { id: 'practiceA', num: '02', badge: 'نموذج تدريبي', badgeCls: 'is-orig', title: 'Practice Final A', sub: '20 اختيار + 10 صح/غلط + 8 أكمل (38 سؤال كامل)', desc: 'نموذج يحاكي نظام الفاينل الكامل (الجزء الأول Bubble Sheet + الجزء الثاني أكمل).', pdf: 'practice-finals.pdf', pdfSol: 'practice-keys.pdf' },
    { id: 'practiceB', num: '03', badge: 'نموذج تدريبي', badgeCls: 'is-orig', title: 'Practice Final B', sub: '20 اختيار + 10 صح/غلط + 8 أكمل (38 سؤال كامل)', desc: 'نموذج تاني متنوع لتغطية كل المحاضرات خاصة الأخيرة.', pdf: 'practice-finals.pdf', pdfSol: 'practice-keys.pdf' },
    { id: 'practiceC', num: '04', badge: 'نموذج تدريبي', badgeCls: 'is-orig', title: 'Practice Final C', sub: '20 اختيار + 10 صح/غلط + 8 أكمل (38 سؤال كامل)', desc: 'نموذج تالت كامل مع إجابات وتصحيحات وشرح مصري.', pdf: 'practice-finals.pdf', pdfSol: 'practice-keys.pdf' }
  ];

  const resumeBanner = state.finalExam ? `<div class="quick resume-bar"><div>${icon('clock')}<span><b>عندك امتحان غير مكتمل:</b> ${esc(state.finalExam.title)}</span></div><div class="inline">${b('finalResume', 'استكمال الامتحان', 'pen', 'primary')}${b('discardFinal', 'إلغاء الامتحان', 'close', 'outline')}</div></div>` : '';

  return pageTitle('الامتحانات النهائية | Final Exams', 'محاكاة كاملة لنظام الفاينل: الجزء الأول Bubble Sheet (20 اختيار + 10 صح/غلط) والجزء الثاني (8 أكمل).', 'test') +
    resumeBanner +
    `<div class="finals-grid">${forms.map(f => {
      const st = getFormStats(f.id);
      return `<section class="card pad final-card">
        <div class="spread"><span class="src-badge ${f.badgeCls}">${f.num} · ${f.badge}</span>${st.attempts ? `<span class="muted">${st.attempts} محاولة · الأفضل ${st.best}%</span>` : `<span class="muted">لسه ما اتحلّش</span>`}</div>
        <h2 style="margin-top:10px">${esc(f.title)}</h2>
        <p class="final-sub">${esc(f.sub)}</p>
        <p class="muted" style="margin-bottom:14px">${esc(f.desc)}</p>
        <div class="inline">
          ${b(`openFinal:${f.id}:exam`, 'ابدأ الامتحان', 'clock', 'primary')}
          ${b(`openFinal:${f.id}:practice`, 'وضع التدريب', 'book', 'outline')}
          ${st.last ? b(`viewFinalHistById:${f.id}`, 'مراجعة آخر محاولة', 'test', 'text') : ''}
        </div>
      </section>`;
    }).join('')}</div>

    <section class="card pad custom block">
      <div class="spread"><h2>${icon('shuffle')} 05 · إنشاء امتحان فاينل جديد (38 سؤال)</h2><span class="src-badge">Recommended Weight</span></div>
      <p>يولّد نموذجاً جديداً بلا تكرار داخل نفس المحاولة: <b>20 اختيار من متعدد + 10 صح/غلط + 8 أكمل</b>. التوزيع الافتراضي (70% للمحاضرات 5–9 و30% للمحاضرات 1–4) هو <b>توزيع مذاكرة موصى به وليس توزيعاً رسمياً</b>، وتقدر تعدّله.</p>
      <div class="filters">
        <label class="cfg-lbl">المدة (دقيقة)<input id="fc-mins" type="number" min="15" max="180" value="${cfg.mins}"></label>
        <label class="cfg-lbl">نسبة المحاضرات 5–9 (%)<input id="fc-w59" type="number" min="0" max="100" value="${cfg.w59}"></label>
        <label class="cfg-lbl">درجة سؤال أكمل (8 أسئلة)<input id="fc-wm" type="number" min="4" max="40" value="${cfg.writtenMarks}"></label>
      </div>
      <div class="inline" style="margin-top:14px">
        ${b('startMockFinal', 'ابدأ الامتحان المولّد (Exam Mode)', 'clock', 'primary')}
        ${b('startMockPractice', 'ابدأ في وضع التدريب (فوري)', 'pen', 'outline')}
      </div>
    </section>

    <section class="card pad block">
      <h2>${icon('test')} امتحانات الميدتيرم (د. حسام مفتاح)</h2>
      <div class="examgrid" style="margin-top:12px">
        ${[26, 25].map(yr => `<div class="sub-exam"><h3>ميد نوفمبر 20${yr}</h3><p class="muted">16 اختيار + 5 صح/غلط · 60 دقيقة</p><div class="inline">${b('exam:' + yr, 'ابدأ الميد', 'clock', 'outline')}${openFile('mid' + yr + '.pdf', 'نسخة بالإجابات')}</div></div>`).join('')}
      </div>
    </section>

    ${state.finalHistory.length ? `<section class="card pad block"><h2>${icon('bars')} سجل محاولات الفاينل (${state.finalHistory.length})</h2>
      ${state.finalHistory.map((r, idx) => b('openFinalHist:' + idx, `<span><strong>${esc(r.title)}</strong><small>${new Date(r.date).toLocaleString('ar-EG')} · ${r.mode === 'exam' ? 'وضع امتحان' : 'وضع تدريب'}</small></span><span class="pill">${r.pct ?? 0}% (${r.scoreSummary?.totalOk ?? 0}/${r.scoreSummary?.totalQs ?? 0})</span>`, '', 'qrow')).join('')}
    </section>` : ''}

    <section class="card pad block">
      <h2>${icon('file')} ملفات PDF المعتمدة (معاينة وتحميل)</h2>
      <div class="pdf-pack-grid">
        ${[
          ['final-2026.pdf', 'Previous Final Exam 2026', 'امتحان فاينل يناير 2026 (غير محلول)'],
          ['final-2026-solved.pdf', 'Previous Final Exam 2026 — Solved', 'نموذج الحل الرسمي بالألوان والملاحظات'],
          ['practice-finals.pdf', 'Practice Final Exams (A, B, C)', '3 نماذج فاينل كاملة مع Bubble Sheet'],
          ['practice-keys.pdf', 'Practice Final Answer Keys', 'إجابات وشروحات وتصحيحات A, B, C'],
          ['fill-in-the-blanks.pdf', 'Complete the Following — 312 Solved', '39 مجموعة أكمل + CORE 8 + المراجعة السريعة']
        ].map(([fn, enT, arT]) => `<div class="pdf-tile">
          <strong dir="ltr">${enT}</strong><small>${arT}</small>
          <div class="inline" style="margin-top:8px">
            <a href="papers/${fn}" target="_blank" rel="noopener" class="outline sm-btn">${icon('screen', 16)} معاينة</a>
            <a href="papers/${fn}" download class="primary sm-btn">${icon('file', 16)} تحميل</a>
          </div>
        </div>`).join('')}
      </div>
      <details open><summary>المحاضرات كاملة (PDF للقراءة — 1 إلى 9)</summary><div class="filegrid">${lectures.slice(1).map((txt, i) => openFile('lec-' + (i + 1) + '.pdf', 'محاضرة ' + (i + 1) + ' · ' + txt)).join('')}</div></details>
      <details><summary>السكاشن العشرة + الواجبات + الميدتيرم</summary><div class="filegrid">
        ${openFile('nov-1.jpg', 'ميد 2026 · صورة ١')}${openFile('nov-2.jpg', 'ميد 2026 · صورة ٢')}${openFile('assignment-1.pdf', 'واجب RSA')}${openFile('assignment-2.pdf', 'واجب Diffie-Hellman')}${openFile('des.pdf', 'واجب S-DES')}${openFile('extra.pdf', 'نماذج إضافية بالحل')}
        ${['Introduction', 'Classical Algorithms', 'RC4', 'AES', 'AES Decryption', 'Cryptographic Keys', '3DES', 'Hash & HMAC', 'VPN', 'Wireless Security'].map((txt, i) => openFile(i === 2 ? 'rc4.pdf' : 'sec-' + (i + 1) + '.pdf', 'سكشن ' + (i + 1) + ' · ' + txt)).join('')}
      </div></details>
    </section>`;
}

/* ---------------- Interactive Bubble Sheet + Written Final View ---------------- */
function finalSittingView() {
  const run = state.finalExam;
  if (!run) return finalsPage();
  const isPractice = run.mode === 'practice';
  const totalQ = run.mcq.length + run.tf.length + run.complete.length;
  const doneCount = Object.keys(run.mcqMarks).length + Object.keys(run.tfMarks).length +
    run.complete.filter(q => (run.compInputs[q.id] || '').trim().length > 0).length;

  const bubbleGrid = (items, map, kind) => items.map((q, idx) => {
    const val = map[q.id];
    const flagged = !!run.flags[q.id];
    const opts = kind === 'tf' ? ['T', 'F'] : ['A', 'B', 'C', 'D'];
    return `<div class="bubble-row${flagged ? ' is-flag' : ''}" data-scroll-q="${q.id}">
      <span class="b-num">${num(idx + 1)}</span>
      <div class="b-dots">${opts.map((lab, oi) => `<button type="button" data-go="fAns:${kind}:${q.id}:${oi}" class="b-dot${val === oi ? ' on' : ''}${isPractice && val !== undefined ? (oi === q.a ? ' right' : val === oi ? ' bad' : '') : ''}" title="${esc(q.opts[oi])}">${lab}</button>`).join('')}</div>
      <button type="button" data-go="fFlag:${q.id}" class="b-flag${flagged ? ' on' : ''}" title="علّم للمراجعة">⚑</button>
    </div>`;
  }).join('');

  return `<div class="final-shell">
    <div class="card pad final-topbar">
      <div class="spread">
        <div>
          <span class="src-badge ${run.isOfficial ? 'is-extra' : ''}">${isPractice ? 'وضع التدريب (تصحيح فوري)' : 'وضع الامتحان (بدون إجابات)'}</span>
          <h2 style="margin-top:4px">${esc(run.title)}</h2>
        </div>
        <div class="inline">
          ${run.mode === 'exam' ? `<strong class="timer">${icon('clock')} <bdi dir="ltr" id="finalTimer">--:--</bdi></strong>` : ''}
          <span class="pill">${doneCount} / ${totalQ} مجاب</span>
          ${b('fSubmit', isPractice ? 'إنهاء وعرض النتيجة' : 'تسليم الامتحان', 'check', 'primary')}
        </div>
      </div>
      <div class="final-tabs">
        ${b('fPart:mcq', `Part I · Q1: اختيار (${run.mcq.length})`, 'layers', run.activePart === 'mcq' ? 'tab current' : 'tab')}
        ${b('fPart:tf', `Part I · Q2: صح/غلط (${run.tf.length})`, 'check', run.activePart === 'tf' ? 'tab current' : 'tab')}
        ${run.hasWritten ? b('fPart:comp', `Part II · Q3: أكمل (${run.complete.length})`, 'pen', run.activePart === 'comp' ? 'tab current' : 'tab') : ''}
      </div>
    </div>

    <div class="final-layout">
      <aside class="card pad bubble-panel">
        <h3>${icon('grid', 18)} Bubble Sheet</h3>
        <div class="b-sec"><small>Q1 · MCQ</small>${bubbleGrid(run.mcq, run.mcqMarks, 'mcq')}</div>
        <div class="b-sec"><small>Q2 · True / False</small>${bubbleGrid(run.tf, run.tfMarks, 'tf')}</div>
        ${run.hasWritten ? `<div class="b-sec"><small>Q3 · Complete (${run.complete.length})</small><div class="b-comp-nav">${run.complete.map((q, i) => `<button type="button" data-go="fPart:comp" class="box${(run.compInputs[q.id] || '').trim() ? ' marked' : ''}${run.flags[q.id] ? ' flag-box' : ''}">${i + 1}${run.flags[q.id] ? '•' : ''}</button>`).join('')}</div></div>` : ''}
        <p class="muted" style="margin-top:10px;font-size:.82rem">التقدّم محفوظ تلقائياً على المتصفح.</p>
      </aside>

      <div class="final-qs">
        ${run.activePart === 'mcq' ? run.mcq.map((q, idx) => {
          const val = run.mcqMarks[q.id];
          const showFb = isPractice && val !== undefined;
          return `<article class="card pad fq-card${run.flags[q.id] ? ' is-flag' : ''}" id="fq-${q.id}">
            <div class="spread"><span class="pill">Q1 · #${num(idx + 1)}</span><div class="inline">${isPractice ? `<span class="muted">م${q.l} · س${q.s}</span>` : ''}${b(`fFlag:${q.id}`, run.flags[q.id] ? 'معلّم ⚑' : 'علّم', 'flag', 'sm-btn outline')}</div></div>
            <h3 class="fq-stem" dir="ltr" lang="en">${esc(q.stem)}</h3>
            <div class="options">${q.opts.map((opt, oi) => {
              const cls = showFb ? (oi === q.a ? 'right' : val === oi ? 'incorrect' : '') : (val === oi ? 'selected' : '');
              return b(`fAns:mcq:${q.id}:${oi}`, `<b>${String.fromCharCode(65 + oi)}</b><span style="flex:1">${esc(opt)}</span>`, '', 'option ' + cls);
            }).join('')}</div>
            ${showFb ? `<div class="feedback ${val === q.a ? 'yes' : 'no'}"><p>${esc(q.ex)}</p>${q.correctionNote ? `<p class="muted">${esc(q.correctionNote)}</p>` : ''}</div>` : ''}
          </article>`;
        }).join('') : ''}

        ${run.activePart === 'tf' ? run.tf.map((q, idx) => {
          const val = run.tfMarks[q.id];
          const showFb = isPractice && val !== undefined;
          return `<article class="card pad fq-card${run.flags[q.id] ? ' is-flag' : ''}" id="fq-${q.id}">
            <div class="spread"><span class="pill">Q2 · #${num(idx + 1)}</span><div class="inline">${isPractice ? `<span class="muted">م${q.l} · س${q.s}</span>` : ''}${b(`fFlag:${q.id}`, run.flags[q.id] ? 'معلّم ⚑' : 'علّم', 'flag', 'sm-btn outline')}</div></div>
            <h3 class="fq-stem" dir="ltr" lang="en">${esc(q.stem)}</h3>
            <div class="tf-row">${['True', 'False'].map((lab, oi) => {
              const cls = showFb ? (oi === q.a ? 'right' : val === oi ? 'incorrect' : '') : (val === oi ? 'selected' : '');
              return b(`fAns:tf:${q.id}:${oi}`, `<b>${oi === 0 ? 'T' : 'F'}</b><span>${lab}</span>`, '', 'option tf-opt ' + cls);
            }).join('')}</div>
            ${showFb ? `<div class="feedback ${val === q.a ? 'yes' : 'no'}"><p>${esc(q.ex)}</p>${q.correction ? `<p dir="ltr" class="muted"><b>Correction:</b> ${esc(q.correction)}</p>` : ''}</div>` : ''}
          </article>`;
        }).join('') : ''}

        ${run.activePart === 'comp' ? `<div class="card pad"><h3>Part II · Question 3: Complete the Following</h3><p class="muted">اكتب المصطلح أو الكلمة أو الرقم الناقص. الاختصارات المقبولة زي <code>IoT</code>، <code>VPN</code>، <code>SA</code>، <code>NLP</code> بتتحسب صح تلقائياً.</p></div>` +
        run.complete.map((q, idx) => {
          const val = run.compInputs[q.id] || '';
          const res = isPractice ? run.compResults[q.id] : null;
          return `<article class="card pad fq-card${run.flags[q.id] ? ' is-flag' : ''}" id="fq-${q.id}">
            <div class="spread"><span class="pill">Q3 · #${num(idx + 1)}</span><div class="inline">${isPractice ? `<span class="muted">م${q.l} · س${q.slideLabel || q.s}</span>` : ''}${b(`fFlag:${q.id}`, run.flags[q.id] ? 'معلّم ⚑' : 'علّم', 'flag', 'sm-btn outline')}</div></div>
            <h3 class="fq-stem" dir="ltr" lang="en">${esc(q.q || q.stem)}</h3>
            <div class="comp-input-row">
              <input type="text" dir="ltr" class="comp-input" data-fcomp="${q.id}" value="${esc(val)}" placeholder="Type your answer here...">
              ${isPractice ? b(`fCheckOne:${q.id}`, 'تحقق', 'check', 'primary sm-btn') : ''}
            </div>
            ${res ? `<div class="feedback ${res.status === 'exact' || res.manual === 'ok' ? 'yes' : res.status === 'close' ? 'warn-box' : 'no'}">
              <p><b>${esc(res.message)}</b></p>
              <p dir="ltr">Model answer: <strong>${esc(q.ans)}</strong></p>
              <p>${esc(q.ar || q.ex || '')}</p>
              ${res.selfReview && !res.manual ? `<div class="inline">${b(`fSelfReview:${q.id}:ok`, 'اعتبرها صح ✓', 'check', 'outline sm-btn')}${b(`fSelfReview:${q.id}:bad`, 'اعتبرها غلط ✕', 'cross', 'outline sm-btn')}</div>` : ''}
            </div>` : ''}
          </article>`;
        }).join('') : ''}

        <div class="spread foot-nav">
          ${run.activePart === 'mcq' ? b('fPart:tf', 'التالي: صح أو غلط (Q2)', 'down', 'primary') :
            run.activePart === 'tf' && run.hasWritten ? b('fPart:comp', 'التالي: أكمل (Q3)', 'pen', 'primary') :
            b('fSubmit', isPractice ? 'إنهاء وعرض النتيجة' : 'تسليم الامتحان', 'check', 'primary')}
          ${b('discardFinal', 'حفظ والخروج مؤقتاً', 'close', 'outline')}
        </div>
      </div>
    </div>
  </div>`;
}

function finalResultView() {
  const run = activeFinalReview;
  if (!run) return finalsPage();
  const g = run.scoreSummary || gradeFinalRun(run);
  const byLec = {};
  for (let l = 1; l <= 9; l++) byLec[l] = { ok: 0, total: 0 };
  run.mcq.forEach(q => { byLec[q.l].total++; if (run.mcqMarks[q.id] === q.a) byLec[q.l].ok++; });
  run.tf.forEach(q => { byLec[q.l].total++; if (run.tfMarks[q.id] === q.a) byLec[q.l].ok++; });
  run.complete.forEach(q => {
    byLec[q.l].total++;
    const r = run.compResults[q.id];
    if (r && (r.status === 'exact' || r.manual === 'ok')) byLec[q.l].ok++;
  });

  return `<div class="pad card single result">
    <div class="ring" style="--score:${Math.round(g.pct * 3.6)}deg"><strong>${g.pct}%</strong></div>
    <h2>${g.pct >= 90 ? 'ممتاز جداً! كمل على كده' : g.pct >= 70 ? 'أداء قوي — راجع أخطائك البسيطة' : 'بداية كويسة — راجع المحاضرات الضعيفة'}</h2>
    <p>${esc(run.title)} · <b>${g.earnedPoints} / ${g.maxPoints}</b> درجة (${g.totalOk} / ${g.totalQs} سؤال صح)</p>
    ${g.compPending ? `<div class="warn" style="border-radius:10px;margin:12px 0">فيه <b>${g.compPending}</b> إجابة كتابية قريبة إملائياً بالأسفل — راجعها واضغط "اعتبرها صح" أو "غلط".</div>` : ''}
    ${run.expired ? '<p class="muted">انتهى الوقت وتم تصحيح الإجابات تلقائياً.</p>' : ''}
    <div class="type-bars">
      <div><strong>Q1 · MCQ</strong><span>${g.mcqOk} / ${run.mcq.length}</span>${bar(g.mcqOk, run.mcq.length || 1)}</div>
      <div><strong>Q2 · True / False</strong><span>${g.tfOk} / ${run.tf.length}</span>${bar(g.tfOk, run.tf.length || 1)}</div>
      ${run.hasWritten ? `<div><strong>Q3 · Complete</strong><span>${g.compOk} / ${run.complete.length}</span>${bar(g.compOk, run.complete.length || 1)}</div>` : ''}
    </div>
    <div class="breakdown">
      <h3>التحليل حسب المحاضرة</h3>
      ${Object.entries(byLec).filter(([, s]) => s.total > 0).map(([l, s]) => `<div class="spread"><span>م${l} · ${lectures[l]}</span><span>${frac(s.ok, s.total)} (${Math.round(s.ok / s.total * 100)}%)</span></div>`).join('')}
    </div>
    <div class="actions">
      ${b('retryFinalWrong', 'حل الأخطاء تاني', 'retry', 'primary')}
      ${b('openFinal:' + run.formId + ':exam', 'إعادة الامتحان', 'shuffle', 'outline')}
      ${b('nav:finals', 'رجوع للامتحانات النهائية', 'test', 'outline')}
    </div>
    <div class="real" style="margin-top:24px">
      <h3>مراجعة كل الإجابات والتصحيحات</h3>
      ${run.mcq.map((q, i) => {
        const val = run.mcqMarks[q.id], ok = val === q.a;
        return `<div class="rev-item ${ok ? 'yes' : 'no'}">
          <div class="spread"><b>Q1 #${i + 1} · م${q.l} س${q.s}</b><span>${ok ? 'صح ✓' : val === undefined ? 'متساب' : 'غلط ✕'}</span></div>
          <p dir="ltr" class="rev-stem">${esc(q.stem)}</p>
          <p dir="ltr"><small>Your choice:</small> ${val !== undefined ? esc(q.opts[val]) : '—'} | <b>Correct:</b> ${esc(q.opts[q.a])}</p>
          <p>${esc(q.ex)}</p>${q.correctionNote ? `<p class="muted">${esc(q.correctionNote)}</p>` : ''}
        </div>`;
      }).join('')}
      ${run.tf.map((q, i) => {
        const val = run.tfMarks[q.id], ok = val === q.a;
        return `<div class="rev-item ${ok ? 'yes' : 'no'}">
          <div class="spread"><b>Q2 #${i + 1} · م${q.l} س${q.s}</b><span>${ok ? 'صح ✓' : val === undefined ? 'متساب' : 'غلط ✕'}</span></div>
          <p dir="ltr" class="rev-stem">${esc(q.stem)}</p>
          <p dir="ltr"><small>Your choice:</small> ${val !== undefined ? (val === 0 ? 'True' : 'False') : '—'} | <b>Correct:</b> ${q.a === 0 ? 'True' : 'False'}</p>
          <p>${esc(q.ex)}</p>${q.correction ? `<p dir="ltr" class="muted"><b>Correction:</b> ${esc(q.correction)}</p>` : ''}
        </div>`;
      }).join('')}
      ${run.complete.map((q, i) => {
        const inp = run.compInputs[q.id] || '';
        const res = run.compResults[q.id] || checkCompletionAnswer(inp, q);
        const ok = res.status === 'exact' || res.manual === 'ok';
        return `<div class="rev-item ${ok ? 'yes' : res.status === 'close' && !res.manual ? 'warn-box' : 'no'}">
          <div class="spread"><b>Q3 #${i + 1} · م${q.l} س${q.slideLabel || q.s}</b><span>${ok ? 'صح ✓' : res.status === 'close' && !res.manual ? 'مراجعة ذاتية' : 'غلط ✕'}</span></div>
          <p dir="ltr" class="rev-stem">${esc(q.q || q.stem)}</p>
          <p dir="ltr"><small>Your answer:</small> ${esc(inp || '—')} | <b>Model answer:</b> ${esc(q.ans)}</p>
          <p>${esc(q.ar || '')} — ${esc(q.ex || '')}</p>
          ${res.selfReview ? `<div class="inline" style="margin-top:8px">${b(`revSelf:${q.id}:ok`, 'اعتبرها صح ✓', 'check', ok ? 'primary sm-btn' : 'outline sm-btn')}${b(`revSelf:${q.id}:bad`, 'اعتبرها غلط ✕', 'cross', res.manual === 'bad' ? 'primary sm-btn' : 'outline sm-btn')}</div>` : ''}
        </div>`;
      }).join('')}
    </div>
  </div>`;
}

/* ---------------- Complete the Following | أكمل Hub ---------------- */
let compMode = 'core8', compLec = 'all', compSet = 'all', compReveal = {}, compFlashAt = 0, compFlashFlip = false;
let compChallenge = [], compWriteDraft = {}, compWriteRes = {};

function getCompFiltered() {
  if (compMode === 'quick40') return COMPLETION_ITEMS.filter(x => x.isQuick40);
  if (compMode === 'core8') return COMPLETION_ITEMS.filter(x => x.isCore8 && (compLec === 'all' || x.lec === +compLec));
  if (compMode === 'challenge') {
    if (!compChallenge.length) compChallenge = weightedPick(COMPLETION_ITEMS, 8, 70);
    return compChallenge;
  }
  return COMPLETION_ITEMS.filter(x =>
    (compLec === 'all' || x.lec === +compLec) &&
    (compSet === 'all' || x.setId === compSet)
  );
}

function completionPage() {
  const mastered = COMPLETION_ITEMS.filter(x => ['known', 'memorized'].includes(state.compStatus[x.id])).length;
  const items = getCompFiltered();
  const setsForLec = COMPLETION_SETS.filter(s => compLec === 'all' || s.lec === +compLec);

  let bodyHtml = '';
  if (compMode === 'flash') {
    const deck = items;
    if (compFlashAt >= deck.length) compFlashAt = 0;
    const c = deck[compFlashAt];
    if (!c) {
      bodyHtml = '<p class="empty">لا توجد بطاقات بهذا الفلتر.</p>';
    } else {
      const st = state.compStatus[c.id];
      bodyHtml = `<div class="flash-wrap">
        <div class="spread" style="margin-bottom:10px"><span>بطاقة ${compFlashAt + 1} من ${deck.length}</span><span class="pill">م${c.lec} · س${c.slide}${c.isCore8 ? ' · CORE 8' : ''}</span></div>
        ${bar(compFlashAt + 1, deck.length)}
        <button type="button" data-go="flashFlip" class="flash-card${compFlashFlip ? ' flipped' : ''}">
          ${!compFlashFlip
            ? `<small>التعريف / الجملة الناقصة — اضغط لإظهار الإجابة</small><p dir="ltr" lang="en">${esc(c.q)}</p>`
            : `<small>${esc(c.topicAr)}</small><h2 dir="ltr" lang="en">${esc(c.ans)}</h2><p class="flash-ar">${esc(c.ar)}</p><p class="muted">${esc(c.tip)}</p>`}
        </button>
        <div class="flash-actions">
          ${b(`cMark:${c.id}:known`, 'عرفتها ✓', 'check', st === 'known' ? 'primary' : 'outline')}
          ${b(`cMark:${c.id}:review`, 'راجعها تاني', 'retry', st === 'review' ? 'primary' : 'outline')}
          ${b(`cMark:${c.id}:difficult`, 'صعبة !', 'lamp', st === 'difficult' ? 'primary' : 'outline')}
          ${b(`save:${c.id}`, state.saved.includes(c.id) ? 'محفوظة ★' : 'حفظ', 'bookmark', state.saved.includes(c.id) ? 'primary' : 'outline')}
        </div>
        <div class="spread" style="margin-top:14px">${b('flashNav:-1', 'السابقة', '', 'outline')}${b('flashShuffle', 'خلط البطاقات', 'shuffle', 'text')}${b('flashNav:1', 'التالية', '', 'primary')}</div>
      </div>`;
    }
  } else if (compMode === 'write' || compMode === 'challenge') {
    bodyHtml = `${compMode === 'challenge' ? `<div class="quick"><div>${icon('target')}<span><b>تحدي 8 أسئلة</b> — محاكاة للجزء الثاني من الفاينل (أكمل 8 تعريفات)</span></div>${b('newChallenge', 'توليد 8 أسئلة جديدة', 'shuffle', 'outline')}</div>` : ''}
    <div class="comp-list">${items.map((c, idx) => {
      const val = compWriteDraft[c.id] || '';
      const res = compWriteRes[c.id];
      return `<article class="card pad comp-card">
        <div class="spread"><span class="pill">#${compMode === 'challenge' ? idx + 1 : c.num} · م${c.lec} س${c.slide}${c.isCore8 ? ' · ⭐ CORE 8' : ''}</span>${badge(c.id)}</div>
        <p class="comp-q" dir="ltr" lang="en">${esc(c.q)}</p>
        <div class="comp-input-row">
          <input type="text" dir="ltr" class="comp-input${res ? (res.status === 'exact' || res.manual === 'ok' ? ' ok' : ' bad') : ''}" data-cwrite="${c.id}" value="${esc(val)}" placeholder="Type the term, number, or short phrase...">
          ${b(`cCheck:${c.id}`, 'تحقق ✓', 'check', 'primary sm-btn')}
        </div>
        ${res ? `<div class="feedback ${res.status === 'exact' || res.manual === 'ok' ? 'yes' : res.status === 'close' ? 'warn-box' : 'no'}">
          <p><b>${esc(res.message)}</b></p>
          <p dir="ltr">Answer: <strong>${esc(c.ans)}</strong> — <bdi dir="rtl">${esc(c.ar)}</bdi></p>
          <p class="muted">💡 ${esc(c.tip)}</p>
          ${res.selfReview && !res.manual ? `<div class="inline">${b(`cSelf:${c.id}:ok`, 'اعتبرها صح ✓', 'check', 'outline sm-btn')}${b(`cSelf:${c.id}:bad`, 'اعتبرها غلط ✕', 'cross', 'outline sm-btn')}</div>` : ''}
        </div>` : ''}
      </article>`;
    }).join('')}</div>`;
  } else {
    // Study / CORE 8 / Quick 40
    bodyHtml = `${compMode === 'quick40' ? `<div class="quick"><div>${icon('clock')}<span><b>المراجعة السريعة للفاينل (40 سؤال)</b> — أهم 8 تعريفات من كل محاضرة من 5 لـ 9!</span></div>${b('compMode:write', 'جرّب تحلهم كتابة', 'pen', 'outline')}</div>` : ''}
    <div class="spread" style="margin-bottom:12px"><strong>${items.length} سؤال</strong><div class="inline">${b('compRevealAll', 'إظهار/إخفاء كل الإجابات', 'screen', 'outline sm-btn')}${b('compMode:flash', 'حوّلهم فلاش كاردز', 'cards', 'text')}</div></div>
    <div class="comp-list">${items.map(c => {
      const shown = !!compReveal[c.id];
      const mem = ['memorized', 'known'].includes(state.compStatus[c.id]);
      return `<article class="card pad comp-card${mem ? ' is-mem' : ''}">
        <div class="spread">
          <span class="pill">#${num(c.num)} · م${c.lec} س${c.slide}${c.isCore8 ? ' · ⭐ CORE 8' : ''}</span>
          <div class="inline">
            ${b(`cMark:${c.id}:${mem ? 'review' : 'memorized'}`, mem ? 'تم الحفظ ✓' : 'احفظته', 'check', mem ? 'sm-btn primary' : 'sm-btn outline')}
            ${ref(c.lec, parseInt(String(c.slide), 10) || 1, 'السلايد')}
          </div>
        </div>
        <p class="comp-q" dir="ltr" lang="en">${esc(c.q)}</p>
        ${shown ? `<div class="comp-ans-box">
          <strong dir="ltr">${esc(c.ans)}</strong>
          <span>${esc(c.ar)}</span>
          <small>💡 ${esc(c.tip)}</small>
        </div>` : b(`cReveal:${c.id}`, 'إظهار الإجابة والمعنى', 'book', 'outline sm-btn')}
      </article>`;
    }).join('')}</div>`;
  }

  return pageTitle('أكمل | Complete the Following', `312 سؤال محلول في 39 مجموعة (منها 72 سؤال CORE 8 و40 للمراجعة السريعة). حفظت حتى الآن ${mastered} من 312.`, 'pen') +
    `<div class="card pad comp-toolbar">
      <div class="comp-tabs">
        ${[['core8', 'CORE 8 (72)'], ['quick40', 'سريعة 5–9 (40)'], ['study', 'مذاكرة (312)'], ['write', 'تدريب كتابي'], ['flash', 'فلاش كاردز'], ['challenge', 'تحدي 8 أسئلة']].map(([m, label]) =>
          b('compMode:' + m, label, '', compMode === m ? 'tab current' : 'tab')
        ).join('')}
      </div>
      ${['core8', 'study', 'write', 'flash'].includes(compMode) ? `<div class="filters" style="margin-top:12px">
        ${sel('compLec', [['all', 'كل المحاضرات (1–9)'], ...lectures.slice(1).map((x, i) => [i + 1, `م${i + 1} · ${x}`])], compLec, 'المحاضرة')}
        ${compMode !== 'core8' ? sel('compSet', [['all', `كل المجموعات (${setsForLec.length})`], ...setsForLec.map(s => [s.setId, `م${s.lec} · Set ${s.setNum}: ${s.titleAr}`])], compSet, 'المجموعة') : ''}
      </div>` : ''}
    </div>` + bodyHtml;
}

/* ---------------- Smart Revision & Progress Hub ---------------- */
let revTab = 'mistakes';
function revisionPage() {
  const st = getMasteryStats();
  const mistIds = wrong();
  const savedIds = state.saved.filter(id => db[id]);
  const savedTopics = state.saved.filter(id => id[0] === 't').map(id => topics[+id.slice(1)]);
  const diffIds = NS_STATS.uniqueIds.filter(id => state.qDiff[id] === 'difficult' || state.compStatus[id] === 'difficult');
  const mastIds = NS_STATS.uniqueIds.filter(id => state.qDiff[id] === 'mastered' || ['known', 'memorized'].includes(state.compStatus[id]));
  const unansIds = NS_STATS.uniqueIds.filter(id => {
    const q = db[id];
    if (!q) return false;
    return q.type === 'complete' ? !state.compAttempts[id] : !has(state.answers, id);
  });
  const weakLecs = Object.entries(st.lecStat).filter(([, s]) => s.att >= 2 && (s.ok / s.att) < 0.7).map(([l]) => +l);
  const weakIds = weakLecs.length ? NS_STATS.uniqueIds.filter(id => weakLecs.includes(db[id]?.l)) : [];

  const smartPool = mix([...new Set([...mistIds, ...diffIds, ...weakIds])]).filter(id => db[id] && db[id].type !== 'complete').slice(0, 20);

  let listHtml = '';
  const activeIds = revTab === 'mistakes' ? mistIds : revTab === 'saved' ? savedIds : revTab === 'difficult' ? diffIds : revTab === 'mastered' ? mastIds : revTab === 'weak' ? weakIds : unansIds.slice(0, 40);

  if (revTab === 'saved' && savedTopics.length) listHtml += savedTopics.map(t => lessonRow(t)).join('');
  if (activeIds.length) {
    listHtml += `<div class="spread call"><strong>${revTab === 'unanswered' ? unansIds.length : activeIds.length} سؤال</strong>${activeIds.some(id => db[id]?.type !== 'complete') ? b('revStart:' + revTab, 'ابدأ تدريب الآن', 'pen', 'primary') : ''}</div>` +
      activeIds.slice(0, 40).map(id => db[id]?.type === 'complete'
        ? `<button type="button" data-go="compMode:study" class="qrow"><span><small>أكمل · م${db[id].l}</small><bdi dir="ltr">${esc(db[id].q)}</bdi></span>${icon('pen', 17)}</button>`
        : qRow(id, 'solo')).join('');
  } else if (!savedTopics.length) {
    listHtml = `<div class="empty">${icon('check', 38)}<h2>مفيش عناصر في القسم ده حالياً</h2>${b('nav:bank', 'افتح بنك الأسئلة', 'layers', 'outline')}</div>`;
  }

  return pageTitle('المراجعة الذكية والتقدّم', 'كل أخطائك والمحفوظات ونقاط الضعف ومتابعة التقدّم في مكان واحد.', 'retry') +
    `<section class="card pad">
      <div class="dash-stats">
        <div class="dstat"><strong>${st.uniqueTotal}</strong><span>إجمالي الأسئلة الفريدة</span></div>
        <div class="dstat"><strong>${st.attempted}</strong><span>تم حلّه</span></div>
        <div class="dstat"><strong>${st.acc}%</strong><span>نسبة الدقة</span></div>
        <div class="dstat"><strong>${st.compMastered}/312</strong><span>إتقان أكمل</span></div>
        <div class="dstat"><strong>${getDailyCount()}</strong><span>مراجعة اليوم</span></div>
      </div>
      <div class="inline" style="margin-top:14px">
        ${smartPool.length ? b('startSmartRev', `ابدأ جلسة مراجعة ذكية (${smartPool.length} سؤال)`, 'shuffle', 'primary') : ''}
        ${b('compMode:quick40', 'مراجعة سريعة (40 أكمل)', 'clock', 'outline')}
      </div>
      <details style="margin-top:14px"><summary>تفصيل التقدّم حسب المحاضرة (1–9)</summary>
        <div class="breakdown">${Object.entries(st.lecStat).map(([l, s]) => `<div class="spread"><span>م${l} · ${lectures[l]} ${+l >= 5 ? '⭐' : ''}</span><span>${s.att}/${s.total} (${s.att ? Math.round(s.ok / s.att * 100) : 0}% دقة)</span></div>`).join('')}</div>
      </details>
    </section>
    <section class="card pad block">
      <div class="comp-tabs" style="margin-bottom:14px">
        ${[['mistakes', `أخطائي (${mistIds.length})`], ['saved', `المحفوظات (${savedIds.length + savedTopics.length})`], ['weak', `نقاط الضعف (${weakLecs.length} محاضرات)`], ['difficult', `الصعبة (${diffIds.length})`], ['mastered', `المتقنة (${mastIds.length})`], ['unanswered', `غير المحلولة (${unansIds.length})`]].map(([k, lbl]) =>
          b('revTab:' + k, lbl, '', revTab === k ? 'tab current' : 'tab')
        ).join('')}
      </div>
      ${listHtml}
    </section>`;
}

/* ---------------- Final Exam Live Timer ---------------- */
function tickFinal() {
  if (!state.finalExam || state.finalExam.mode !== 'exam' || !state.finalExam.end) return;
  const n = Math.ceil((state.finalExam.end - Date.now()) / 1000);
  if (n <= 0) { submitFinalExam(true); return; }
  const el = document.getElementById('finalTimer');
  if (el) el.textContent = num(Math.floor(n / 60)) + ':' + num(n % 60);
}
setInterval(tickFinal, 1000);

/* ---------------- Event Router for New Actions ---------------- */
function handleEnhanced(cmd) {
  const parts = cmd.split(':');
  const a = parts[0], v = parts[1], z = parts[2], w = parts[3];

  if (a === 'openFinal') {
    state.finalExam = buildFinalExamRun(v, z || 'exam');
    setLastActivity('final', state.finalExam.title, 'finalResume');
    page = 'finalSit'; persist(); render('top'); return true;
  }
  if (a === 'startMockFinal' || a === 'startMockPractice') {
    const minsEl = document.getElementById('fc-mins');
    const w59El = document.getElementById('fc-w59');
    const wmEl = document.getElementById('fc-wm');
    if (minsEl) state.finalSettings.mins = Math.max(15, Math.min(180, +minsEl.value || 90));
    if (w59El) state.finalSettings.w59 = Math.max(0, Math.min(100, +w59El.value || 70));
    if (wmEl) state.finalSettings.writtenMarks = Math.max(4, Math.min(40, +wmEl.value || 16));
    state.finalExam = buildFinalExamRun('mockFinal', a === 'startMockPractice' ? 'practice' : 'exam');
    setLastActivity('final', state.finalExam.title, 'finalResume');
    page = 'finalSit'; persist(); render('top'); return true;
  }
  if (a === 'finalResume') { if (state.finalExam) { page = 'finalSit'; render('top'); } else { page = 'finals'; render('top'); } return true; }
  if (a === 'discardFinal') { state.finalExam = null; persist(); page = 'finals'; render('top'); return true; }
  if (a === 'fPart') { if (state.finalExam) { state.finalExam.activePart = v; persist(); render('top'); } return true; }
  if (a === 'fFlag') {
    if (state.finalExam) {
      state.finalExam.flags[v] = !state.finalExam.flags[v];
      persist(); render();
    }
    return true;
  }
  if (a === 'fAns') {
    const run = state.finalExam; if (!run) return true;
    const map = v === 'tf' ? run.tfMarks : run.mcqMarks;
    map[z] = +w;
    persist(); render(); return true;
  }
  if (a === 'fCheckOne') {
    const run = state.finalExam; if (!run) return true;
    const q = run.complete.find(x => x.id === v); if (!q) return true;
    run.compResults[v] = checkCompletionAnswer(run.compInputs[v] || '', q);
    persist(); render(); return true;
  }
  if (a === 'fSelfReview') {
    const run = state.finalExam; if (!run || !run.compResults[v]) return true;
    run.compResults[v].manual = z;
    persist(); render(); return true;
  }
  if (a === 'revSelf') {
    if (!activeFinalReview || !activeFinalReview.compResults[v]) return true;
    activeFinalReview.compResults[v].manual = z;
    activeFinalReview.scoreSummary = gradeFinalRun(activeFinalReview);
    activeFinalReview.pct = activeFinalReview.scoreSummary.pct;
    persist(); render(); return true;
  }
  if (a === 'fSubmit') {
    const run = state.finalExam; if (!run) return true;
    if (run.mode === 'practice') { submitFinalExam(false); return true; }
    const totalQ = run.mcq.length + run.tf.length + run.complete.length;
    const doneCount = Object.keys(run.mcqMarks).length + Object.keys(run.tfMarks).length +
      run.complete.filter(q => (run.compInputs[q.id] || '').trim().length > 0).length;
    const missing = totalQ - doneCount;
    modal('تسليم الامتحان؟', `<p>${missing ? `لسه فيه <b>${missing}</b> سؤال من غير إجابة — هيتحسبوا غلط لو سلّمت دلوقتي.` : 'ممتاز، حلّيت كل الأسئلة! بعد التسليم هتظهر النتيجة والتصحيح الكامل.'}</p><div class="actions">${b('close', 'مراجعة الإجابات', '', 'outline')}${b('fConfirmSubmit', 'سلّم واعرض النتيجة', 'check', 'primary')}</div>`);
    return true;
  }
  if (a === 'fConfirmSubmit') { submitFinalExam(false); return true; }
  if (a === 'openFinalHist') { activeFinalReview = state.finalHistory[+v]; page = 'finalResult'; render('top'); return true; }
  if (a === 'viewFinalHistById') {
    const found = state.finalHistory.find(r => r.formId === v);
    if (found) { activeFinalReview = found; page = 'finalResult'; render('top'); }
    return true;
  }
  if (a === 'retryFinalWrong') {
    if (!activeFinalReview) return true;
    const r = activeFinalReview;
    const wrongIds = [
      ...r.mcq.filter(q => r.mcqMarks[q.id] !== q.a).map(q => q.id),
      ...r.tf.filter(q => r.tfMarks[q.id] !== q.a).map(q => q.id)
    ];
    if (wrongIds.length) { start(wrongIds, 'rev', 'أخطاء الامتحان النهائي'); return true; }
    const wrongComp = r.complete.filter(q => {
      const cr = r.compResults[q.id];
      return !cr || (cr.status !== 'exact' && cr.manual !== 'ok');
    });
    if (wrongComp.length) {
      compChallenge = wrongComp; compMode = 'challenge'; compWriteDraft = {}; compWriteRes = {};
      page = 'comp'; render('top'); return true;
    }
    toast('مفيش أخطاء للمراجعة! ✓'); return true;
  }

  // Completion hub actions
  if (a === 'compMode') {
    compMode = v; compFlashAt = 0; compFlashFlip = false;
    if (v === 'challenge' && !compChallenge.length) compChallenge = weightedPick(COMPLETION_ITEMS, 8, 70);
    setLastActivity('comp', 'أكمل (' + v + ')', 'compMode:' + v);
    page = 'comp'; render('top'); return true;
  }
  if (a === 'newChallenge') { compChallenge = weightedPick(COMPLETION_ITEMS, 8, 70); compWriteDraft = {}; compWriteRes = {}; render(); return true; }
  if (a === 'cReveal') { compReveal[v] = !compReveal[v]; render(); return true; }
  if (a === 'compRevealAll') {
    const items = getCompFiltered();
    const anyHidden = items.some(x => !compReveal[x.id]);
    items.forEach(x => compReveal[x.id] = anyHidden);
    render(); return true;
  }
  if (a === 'cMark') {
    state.compStatus[v] = z;
    if (['known', 'memorized'].includes(z)) bumpDailyRev();
    persist(); render(); return true;
  }
  if (a === 'cCheck') {
    const c = COMPLETION_ITEMS.find(x => x.id === v); if (!c) return true;
    const res = checkCompletionAnswer(compWriteDraft[v] || '', c);
    compWriteRes[v] = res;
    if (res.status === 'exact') {
      state.compAttempts[v] = { right: (state.compAttempts[v]?.right || 0) + 1, wrong: state.compAttempts[v]?.wrong || 0, last: 'ok' };
      state.compStatus[v] = 'known';
    } else if (res.status === 'wrong') {
      state.compAttempts[v] = { right: state.compAttempts[v]?.right || 0, wrong: (state.compAttempts[v]?.wrong || 0) + 1, last: 'bad' };
    }
    bumpDailyRev(); persist(); render(); return true;
  }
  if (a === 'cSelf') {
    if (!compWriteRes[v]) return true;
    compWriteRes[v].manual = z;
    state.compAttempts[v] = { right: (state.compAttempts[v]?.right || 0) + (z === 'ok' ? 1 : 0), wrong: (state.compAttempts[v]?.wrong || 0) + (z === 'bad' ? 1 : 0), last: z };
    if (z === 'ok') state.compStatus[v] = 'known';
    persist(); render(); return true;
  }
  if (a === 'flashFlip') { compFlashFlip = !compFlashFlip; render(); return true; }
  if (a === 'flashNav') {
    const deck = getCompFiltered();
    compFlashAt = (compFlashAt + (+v) + deck.length) % Math.max(1, deck.length);
    compFlashFlip = false; render(); return true;
  }
  if (a === 'flashShuffle') { compFlashAt = Math.floor(Math.random() * Math.max(1, getCompFiltered().length)); compFlashFlip = false; render(); return true; }

  // Revision hub actions
  if (a === 'revTab') { revTab = v; render(); return true; }
  if (a === 'revStart') {
    let ids = [];
    if (v === 'mistakes') ids = wrong();
    else if (v === 'saved') ids = state.saved.filter(id => db[id] && db[id].type !== 'complete');
    else if (v === 'difficult') ids = NS_STATS.uniqueIds.filter(id => state.qDiff[id] === 'difficult' && db[id]?.type !== 'complete');
    else if (v === 'mastered') ids = NS_STATS.uniqueIds.filter(id => state.qDiff[id] === 'mastered' && db[id]?.type !== 'complete');
    else if (v === 'unanswered') ids = NS_STATS.uniqueIds.filter(id => db[id] && db[id].type !== 'complete' && !has(state.answers, id)).slice(0, 30);
    else if (v === 'weak') {
      const st = getMasteryStats();
      const weakLecs = Object.entries(st.lecStat).filter(([, s]) => s.att >= 2 && (s.ok / s.att) < 0.7).map(([l]) => +l);
      ids = mix(NS_STATS.uniqueIds.filter(id => weakLecs.includes(db[id]?.l) && db[id]?.type !== 'complete')).slice(0, 20);
    }
    if (ids.length) start(ids, 'rev', 'جلسة مراجعة');
    return true;
  }
  if (a === 'startSmartRev') {
    const st = getMasteryStats();
    const weakLecs = Object.entries(st.lecStat).filter(([, s]) => s.att >= 2 && (s.ok / s.att) < 0.7).map(([l]) => +l);
    const pool = [...new Set([
      ...wrong(),
      ...NS_STATS.uniqueIds.filter(id => state.qDiff[id] === 'difficult' && db[id]?.type !== 'complete'),
      ...NS_STATS.uniqueIds.filter(id => weakLecs.includes(db[id]?.l) && db[id]?.type !== 'complete')
    ])];
    if (pool.length) start(mix(pool).slice(0, 20), 'rev', 'جلسة المراجعة الذكية');
    return true;
  }
  if (a === 'toggleDiff') {
    const cur = state.qDiff[v];
    state.qDiff[v] = cur === z ? null : z;
    persist(); render(); toast(state.qDiff[v] === 'difficult' ? 'تم التعليم كسؤال صعب' : state.qDiff[v] === 'mastered' ? 'تم التعليم كمتقن ✓' : 'تم الإزالة');
    return true;
  }

  return false;
}

// Written input sync (auto-save without re-rendering cursor focus!)
document.addEventListener('input', e => {
  const el = e.target;
  if (el.dataset && el.dataset.fcomp && state.finalExam) {
    state.finalExam.compInputs[el.dataset.fcomp] = el.value;
    persist();
  }
  if (el.dataset && el.dataset.cwrite) {
    compWriteDraft[el.dataset.cwrite] = el.value;
  }
});
document.addEventListener('change', e => {
  const { id, value } = e.target;
  if (id === 'compLec') { compLec = value; compSet = 'all'; compFlashAt = 0; compFlashFlip = false; render(); }
  if (id === 'compSet') { compSet = value; compFlashAt = 0; compFlashFlip = false; render(); }
});

/* ---------------- Boot Unified Bank & First Render ---------------- */
initUnifiedBank();
if (state.finalExam && !state.exam) page = 'finalSit';
render();

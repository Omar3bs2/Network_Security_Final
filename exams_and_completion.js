'use strict';
/* =====================================================================
   MIRAN Network Security — Unified Final Exam (40 Qs), Scientific Terms
   (360 Terms / 36 Groups), Traditional Fill-in-the-Blanks (312),
   Smart Grading, Revision Hub & Deduplication Engine.
   100% backward-compatible with existing miran-network-1 localStorage!
   ===================================================================== */

// Ensure new state fields exist without overwriting any legacy progress
state.compStatus = state.compStatus || {};      // { c001: 'known'|'review'|'difficult'|'memorized' }
state.compAttempts = state.compAttempts || {};  // { c001: { right, wrong, last } }
state.termStatus = state.termStatus || {};      // { 'ns-term-001': 'known'|'review'|'difficult'|'memorized' }
state.termAttempts = state.termAttempts || {};  // { 'ns-term-001': { right, wrong, last } }
state.flashDir = state.flashDir || 'def2term';  // 'def2term' (default, matches exam!) | 'term2def'
state.challengeBest = state.challengeBest || null; // { score, total, date }
state.termLast = state.termLast || null;        // { id, number, lecture }
state.qDiff = state.qDiff || {};                // { [id]: 'difficult'|'mastered' }
state.finalSettings = Object.assign({ mins: 90, w59: 70, writtenMarks: 10 }, state.finalSettings || {});
state.finalExam = state.finalExam || null;      // active unfinished final/mixed exam
state.finalHistory = state.finalHistory || [];  // completed attempts
state.lastActivity = state.lastActivity || null;
state.dailyRev = state.dailyRev || { date: '', count: 0 };

// Final 2026 Dr. Hossam focus topics per lecture
const LEC_FINAL_FOCUS = {
  4: 'جاء منها سؤال 1 في فاينل 2026 (خصائص التوقيع الرقمي: Integrity & Authentication فقط بدون سرية).',
  5: '⭐ أولوية عالية جداً! جاء منها 9 أسئلة في فاينل 2026 (طبقة TLS، منفذ 443، التشفير المتماثل، المفتاح العام، 4 مفاتيح Toy TLS، أرقام التسلسل، 1-RTT، خطر 0-RTT، SHA-256/384).',
  6: '⭐ أولوية عالية جداً! جاء منها 3 أسئلة في فاينل 2026 (Transport mode، SPI، والـ SA أحادية الاتجاه one-way).',
  7: '⭐ أولوية عالية جداً! جاء منها 4 أسئلة في فاينل 2026 (802.11 Associate أولاً، اختصار EAP، طرفا EAP، وقرار المصادقة في 5G من الشبكة الأصلية).',
  8: '⭐ أولوية عالية جداً! جاء منها 7 أسئلة في فاينل 2026 (SYN flooding، ICMP، منع ACK=0 الوارد، ترتيب ACL من أعلى لأسفل، Port scanning، Stateful firewall، Application gateways).',
  9: '⭐ أولوية عالية جداً! جاء منها 6 أسئلة في فاينل 2026 (Qualitative data، Sentiment vs Anomaly، LDA، محدودية طاقة IoT، وNLP لتحسين الإتاحة).'
};

/* ---------------- Deduplication & Unified Question Registry ---------------- */
const NS_STATS = {
  existingBefore: 0,
  uniqueBefore: 0,
  importedTotal: 0,
  previousUniqueTotal: 0,
  duplicatesCount: 0,
  duplicates: [],
  uniqueTotal: 0,
  uniqueIds: [],
  byLec: {},
  byType: { mcq: 0, tf: 0, complete: 0, scientific_term: 0 },
  termDupCount: 0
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
      NS_STATS.duplicates.push({ id, dupOf: q.dupOf, source: q.source, stem: q.stem, kind: 'legacy' });
    } else {
      _seenFp.set(fp, id);
      NS_STATS.uniqueIds.push(id);
    }
  }
  NS_STATS.uniqueBefore = NS_STATS.uniqueIds.length;
}

function _registerNewItem(obj, fpKeyOverride) {
  NS_STATS.importedTotal++;
  const t = topics.find(tp => tp.lec === obj.l && obj.s >= tp.from && obj.s <= tp.to)
    || topics.find(tp => tp.lec === obj.l) || topics[0];
  obj.i = t ? t.i : 0;
  const fp = fpKeyOverride || _qFp(obj.stem, ['complete', 'scientific_term'].includes(obj.type) ? [obj.ans || obj.answer] : obj.opts);
  if (_seenFp.has(fp)) {
    obj.dupOf = _seenFp.get(fp);
    NS_STATS.duplicates.push({ id: obj.id, dupOf: obj.dupOf, source: obj.source, stem: obj.stem, kind: obj.type });
    if (obj.type === 'scientific_term') NS_STATS.termDupCount++;
  } else {
    _seenFp.set(fp, obj.id);
    NS_STATS.uniqueIds.push(obj.id);
  }
  db[obj.id] = obj;
  return obj;
}

function initUnifiedBank() {
  if (NS_STATS.importedTotal > 0) return; // idempotent!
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
        id: x.id, l: x.l, s: x.s, type: 'complete', topic: x.topic, stem: x.q, q: x.q, ans: x.ans, answer: x.ans, alts: x.alts || [],
        opts: [], a: 0, ex: x.ex, source: pf.source + ' (أرشيف 38)', srcTag: `Practice Final ${form} · أكمل س${x.n}`,
        examForm: pf.id + '_38', origNum: x.n, priority: x.l >= 5 ? 'high' : 'normal', kind: x.kind
      }));
    });
  }

  if (typeof COMPLETION_ITEMS !== 'undefined') {
    COMPLETION_ITEMS.forEach(x => {
      const firstSlide = parseInt(String(x.slide).split(/[,\-\s]+/)[0], 10) || 1;
      _registerNewItem({
        id: x.id, l: x.lec, s: firstSlide, slideLabel: x.slide, type: 'complete',
        topic: x.topicEn, topicAr: x.topicAr, stem: x.q, q: x.q, ans: x.ans, answer: x.ans, ar: x.ar, arMeaning: x.ar,
        tip: x.tip, ex: `${x.ar}${x.tip ? ' — ' + x.tip : ''}`, opts: [], a: 0,
        source: 'أكمل التقليدي (312)', srcTag: `أكمل #${x.num} · م${x.lec}${x.isCore8 ? ' · CORE 8' : ''}`,
        origNum: x.num, setId: x.setId, isCore8: x.isCore8, isQuick40: x.isQuick40, priority: x.priority
      });
    });
  }

  // Record baseline unique count right BEFORE scientific terms (should be 844!)
  NS_STATS.previousUniqueTotal = NS_STATS.uniqueIds.length;

  // Register ALL 360 Scientific Terms cleanly with distinct concept-aware fingerprint
  if (typeof SCIENTIFIC_TERMS !== 'undefined') {
    SCIENTIFIC_TERMS.forEach(t => {
      const firstSlide = parseInt(String(t.slideRef).split(/[,\-\s]+/)[0], 10) || 1;
      const fp = 'sci||' + (typeof nsNorm === 'function' ? nsNorm(t.answer) : t.answer.toLowerCase()) + '||' + (typeof nsNorm === 'function' ? nsNorm(t.definition) : t.definition.toLowerCase());
      _registerNewItem({
        id: t.id, l: t.lecture, s: firstSlide, slideLabel: t.slideRef, type: 'scientific_term',
        topic: t.topic, topicAr: t.topicAr, stem: t.definition, q: t.definition, definition: t.definition,
        ans: t.answer, answer: t.answer, abbr: t.abbr, fullName: t.fullName,
        acceptedAliases: t.acceptedAliases, ar: t.meaningAr, arMeaning: t.meaningAr, meaningAr: t.meaningAr,
        ex: `${t.meaningAr} (محاضرة ${t.lecture} · سلايد ${t.slideRef})`, opts: [], a: 0,
        source: 'المصطلحات العلمية (360)', srcTag: `مصطلح #${t.number} · م${t.lecture}${t.first50 ? ' · أول 50' : t.first10InLecture ? ' · أهم 10' : ''}`,
        origNum: parseInt(t.number, 10), number: t.number, set: t.set, lectureSet: t.lectureSet, page: t.page,
        first50: t.first50, first10InLecture: t.first10InLecture, relatedTerm: t.relatedTerm,
        priority: t.first50 ? 'first50' : t.first10InLecture ? 'core90' : t.lecture >= 5 ? 'high' : 'normal'
      }, fp);
    });
  }

  NS_STATS.duplicatesCount = NS_STATS.duplicates.length;
  NS_STATS.uniqueTotal = NS_STATS.uniqueIds.length;
  for (let l = 1; l <= 9; l++) {
    NS_STATS.byLec[l] = { mcq: 0, tf: 0, complete: 0, scientific_term: 0, total: 0 };
  }
  NS_STATS.byType = { mcq: 0, tf: 0, complete: 0, scientific_term: 0 };
  NS_STATS.uniqueIds.forEach(id => {
    const q = db[id];
    if (!q) return;
    const tp = q.type || 'mcq';
    NS_STATS.byType[tp] = (NS_STATS.byType[tp] || 0) + 1;
    if (NS_STATS.byLec[q.l]) {
      NS_STATS.byLec[q.l][tp] = (NS_STATS.byLec[q.l][tp] || 0) + 1;
      NS_STATS.byLec[q.l].total++;
    }
  });
}

/* ---------------- Progress, Terminology & Daily Helpers ---------------- */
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

function getTermStats() {
  const all = typeof SCIENTIFIC_TERMS !== 'undefined' ? SCIENTIFIC_TERMS : [];
  let memorized = 0, difficult = 0, wrongTerms = 0, attempted = 0, right = 0;
  const byLec = {}, byGroup = {};
  for (let l = 1; l <= 9; l++) byLec[l] = { total: 0, mem: 0, att: 0, ok: 0 };
  if (typeof SCIENTIFIC_GROUPS !== 'undefined') SCIENTIFIC_GROUPS.forEach(g => byGroup[g.set] = { total: g.count, mem: 0, lec: g.lecture, lectureSet: g.lectureSet, topicAr: g.topicAr });
  all.forEach(t => {
    const st = state.termStatus[t.id];
    const att = state.termAttempts[t.id];
    byLec[t.lecture].total++;
    if (st === 'memorized' || st === 'known') { memorized++; byLec[t.lecture].mem++; if (byGroup[t.set]) byGroup[t.set].mem++; }
    if (st === 'difficult') difficult++;
    if (att && (att.right > 0 || att.wrong > 0)) {
      attempted++; byLec[t.lecture].att++;
      if (att.last === 'ok') { right++; byLec[t.lecture].ok++; }
      else wrongTerms++;
    }
  });
  return {
    total: all.length, memorized, remaining: all.length - memorized,
    difficult, wrongTerms, attempted, right,
    acc: attempted ? Math.round((right / attempted) * 100) : 0,
    byLec, byGroup
  };
}

function getMasteryStats() {
  const unique = NS_STATS.uniqueIds;
  let attempted = 0, right = 0;
  const lecStat = {};
  for (let l = 1; l <= 9; l++) lecStat[l] = { att: 0, ok: 0, total: NS_STATS.byLec[l]?.total || 0 };

  unique.forEach(id => {
    const q = db[id];
    if (!q) return;
    if (q.type === 'scientific_term') {
      const ta = state.termAttempts[id];
      if (ta && (ta.right > 0 || ta.wrong > 0)) {
        attempted++; lecStat[q.l].att++;
        if (ta.last === 'ok') { right++; lecStat[q.l].ok++; }
      }
    } else if (q.type === 'complete') {
      const ca = state.compAttempts[id];
      if (ca && (ca.right > 0 || ca.wrong > 0)) {
        attempted++; lecStat[q.l].att++;
        if (ca.last === 'ok') { right++; lecStat[q.l].ok++; }
      }
    } else if (has(state.answers, id)) {
      attempted++; lecStat[q.l].att++;
      if (state.answers[id] === q.a) { right++; lecStat[q.l].ok++; }
    }
  });

  const acc = attempted ? Math.round((right / attempted) * 100) : 0;
  const compMastered = (typeof COMPLETION_ITEMS !== 'undefined' ? COMPLETION_ITEMS : []).filter(x => ['known', 'memorized'].includes(state.compStatus[x.id])).length;
  const ts = getTermStats();
  const ranked = Object.entries(lecStat).filter(([, s]) => s.att >= 3)
    .map(([l, s]) => ({ l: +l, pct: Math.round((s.ok / s.att) * 100), att: s.att, ok: s.ok }))
    .sort((a, b) => b.pct - a.pct);

  return {
    uniqueTotal: unique.length, attempted, right, wrongCount: attempted - right, acc,
    compMastered, compTotal: typeof COMPLETION_ITEMS !== 'undefined' ? COMPLETION_ITEMS.length : 0,
    termStats: ts,
    lecStat, strongest: ranked[0] || null, weakest: ranked.length ? ranked[ranked.length - 1] : null
  };
}

function getFormStats(formId) {
  const runs = (state.finalHistory || []).filter(r => r.formId === formId);
  if (!runs.length) return { attempts: 0, best: null, last: null };
  return { attempts: runs.length, best: Math.max(...runs.map(r => r.pct ?? 0)), last: runs[0] };
}

/* ---------------- Compact Dashboard with All Dedicated Shortcuts ---------------- */
function renderDashboard() {
  const st = getMasteryStats();
  const ts = st.termStats;
  const missCount = wrong().length + ts.wrongTerms;
  const contTarget = state.finalExam ? 'finalResume' : state.lastActivity ? state.lastActivity.target : (state.termLast ? 'compMode:study' : ('topic:' + state.ti));
  const contLabel = state.finalExam ? 'استكمال الامتحان المتوقف' : state.lastActivity ? state.lastActivity.label : ('محاضرة ' + topics[state.ti].lec);
  return `
  <section class="card dash-card">
    <div class="dash-stats">
      <div class="dstat"><strong>${st.uniqueTotal}</strong><span>سؤال فريد بالبنك</span></div>
      <div class="dstat"><strong>${ts.memorized}/${ts.total}</strong><span>مصطلحات محفوظة</span></div>
      <div class="dstat"><strong>${ts.remaining}</strong><span>مصطلح متبقّي</span></div>
      <div class="dstat"><strong>${ts.acc}%</strong><span>دقة المصطلحات</span></div>
      <div class="dstat"><strong>${state.challengeBest ? `${state.challengeBest.score}/${state.challengeBest.total}` : '—'}</strong><span>أفضل تحدي الـ10</span></div>
    </div>
    <div class="dash-insights">
      <span class="ins">⭐ الفاينل الجديد: <b>20 اختيار + 10 صح/غلط + 10 مصطلح علمي = 40 سؤالاً</b></span>
      ${ts.difficult ? `<span class="ins bad">مصطلحات صعبة: ${ts.difficult}</span>` : ''}
      ${st.weakest ? `<span class="ins bad">أضعف محاضرة: م${st.weakest.l} (${st.weakest.pct}%)</span>` : ''}
      ${st.strongest ? `<span class="ins good">أقوى محاضرة: م${st.strongest.l} (${st.strongest.pct}%)</span>` : ''}
    </div>
    <div class="dash-shortcuts">
      ${b('compMode:study', 'ذاكر المصطلحات العلمية (360)', 'book', 'sc-btn sc-pri')}
      ${b('compMode:first50', 'أهم 50 تعريف', 'lamp', 'sc-btn sc-hl')}
      ${b('compMode:challenge', 'تحدي 10 تعريفات', 'target', 'sc-btn sc-hl')}
      ${b('startMockFinal', 'امتحان فاينل كامل (40)', 'test', 'sc-btn sc-pri')}
      ${b('compLast5', 'المحاضرات الأخيرة (210)', 'clock', 'sc-btn')}
      ${b('nav:rev', `راجع أخطاءك (${missCount})`, 'retry', 'sc-btn')}
      ${b(contTarget, 'كمل: ' + esc(contLabel), 'pen', 'sc-btn')}
    </div>
  </section>`;
}

/* ---------------- Smart Weighted Pickers ---------------- */
function weightedPick(pool, count, w59) {
  const arr = mix(pool);
  const lecOf = x => x.l ?? x.lecture ?? 1;
  const p59 = arr.filter(x => lecOf(x) >= 5);
  const p79 = mix(p59.filter(x => lecOf(x) >= 7));
  const p56 = mix(p59.filter(x => lecOf(x) <= 6));
  const p14 = mix(arr.filter(x => lecOf(x) <= 4));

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
  const resolveTerms = ids => ids.map(id => db[id]).filter(Boolean);

  if (formId === 'final2026') {
    return {
      formId: 'final2026', title: FINAL_2026.arTitle, titleEn: FINAL_2026.title,
      mode, isOfficial: true, hasWritten: false, writtenKind: 'none',
      mcq: FINAL_2026.mcq.map(x => db[x.id]),
      tf: FINAL_2026.tf.map(x => db[x.id]),
      complete: [],
      mcqMarks: {}, tfMarks: {}, compInputs: {}, compResults: {}, flags: {},
      mins: 60, writtenMarks: 0, end: mode === 'exam' ? Date.now() + 60 * 60000 : null,
      submitted: false, activePart: 'mcq'
    };
  }

  if (formId === 'final2026_reconstructed') {
    return {
      formId, title: 'فاينل 2026 — نسخة تدريبية مُعاد بناؤها (40 سؤال)', titleEn: 'Final 2026 Reconstructed Practice',
      mode, isOfficial: false, isReconstructed: true, hasWritten: true, writtenKind: 'term',
      mcq: FINAL_2026.mcq.map(x => db[x.id]),
      tf: FINAL_2026.tf.map(x => db[x.id]),
      complete: resolveTerms(RECONSTRUCTED_2026_TERM_IDS),
      mcqMarks: {}, tfMarks: {}, compInputs: {}, compResults: {}, flags: {},
      mins: cfg.mins, writtenMarks: cfg.writtenMarks, end: mode === 'exam' ? Date.now() + cfg.mins * 60000 : null,
      submitted: false, activePart: 'mcq'
    };
  }

  // Updated 40-Question Practice Finals A / B / C (20 MCQ + 10 T/F + 10 Scientific Terms)
  if (['practiceA', 'practiceB', 'practiceC'].includes(formId)) {
    const key = formId.slice(-1);
    const pf = PRACTICE_FINALS[key];
    return {
      formId, title: `${pf.arTitle} (محدّث · 40 سؤال)`, titleEn: `${pf.title} (40 Qs)`,
      mode, isOfficial: false, hasWritten: true, writtenKind: 'term',
      mcq: pf.mcq.map(x => db[x.id]),
      tf: pf.tf.map(x => db[x.id]),
      complete: resolveTerms(UPDATED_PRACTICE_TERM_IDS[key]),
      mcqMarks: {}, tfMarks: {}, compInputs: {}, compResults: {}, flags: {},
      mins: cfg.mins, writtenMarks: cfg.writtenMarks, end: mode === 'exam' ? Date.now() + cfg.mins * 60000 : null,
      submitted: false, activePart: 'mcq'
    };
  }

  // Archived 38-Question Practice Finals A / B / C (legacy 8 Fill-in-the-Blank)
  if (['practiceA_38', 'practiceB_38', 'practiceC_38'].includes(formId)) {
    const key = formId.charAt(8);
    const pf = PRACTICE_FINALS[key];
    return {
      formId, title: `${pf.arTitle} (أرشيف · 38 سؤال)`, titleEn: `${pf.title} (Archived 38 Qs)`,
      mode, isOfficial: false, hasWritten: true, writtenKind: 'complete',
      mcq: pf.mcq.map(x => db[x.id]),
      tf: pf.tf.map(x => db[x.id]),
      complete: pf.complete.map(x => db[x.id]),
      mcqMarks: {}, tfMarks: {}, compInputs: {}, compResults: {}, flags: {},
      mins: cfg.mins, writtenMarks: 16, end: mode === 'exam' ? Date.now() + cfg.mins * 60000 : null,
      submitted: false, activePart: 'mcq'
    };
  }

  // Scientific Terms Mixed Tests A & B (10 written definitions each)
  if (formId === 'termsTestA' || formId === 'termsTestB') {
    const form = formId.slice(-1);
    const mt = SCIENTIFIC_MIXED_TESTS.find(m => m.form === form);
    const items = mt.items.map(it => {
      const ref = db[it.termId];
      return {
        id: `${mt.id}-${it.position}`, termId: it.termId, l: it.lecture, s: parseInt(String(it.slideRef), 10) || 1,
        slideLabel: it.slideRef, type: 'scientific_term', stem: it.definition, q: it.definition,
        ans: it.answer, answer: it.answer, acceptedAliases: it.acceptedAliases,
        ar: it.meaningAr, meaningAr: it.meaningAr, explanationAr: it.explanationAr, ex: it.explanationAr,
        abbr: ref?.abbr || '', fullName: ref?.fullName || it.answer
      };
    });
    return {
      formId, title: mt.arTitle, titleEn: mt.title,
      mode, isOfficial: false, hasWritten: true, writtenKind: 'term', isMixedTest: true,
      mcq: [], tf: [], complete: items,
      mcqMarks: {}, tfMarks: {}, compInputs: {}, compResults: {}, flags: {},
      mins: 20, writtenMarks: 10, end: mode === 'exam' ? Date.now() + 20 * 60000 : null,
      submitted: false, activePart: 'comp'
    };
  }

  // Generated Mock Final (40 Qs: 20 MCQ + 10 T/F + 10 Scientific Terms — EXCLUSIVELY from 360 terms!)
  const mcqPool = NS_STATS.uniqueIds.map(id => db[id]).filter(q => q && q.type === 'mcq');
  const tfPool = NS_STATS.uniqueIds.map(id => db[id]).filter(q => q && q.type === 'tf');
  const w59 = Math.max(0, Math.min(100, +cfg.w59 || 70));

  const mcq = weightedPick(mcqPool, 20, w59);
  const tf = weightedPick(tfPool, 10, w59);
  // Filter terms so we avoid direct answer leaks from MCQ/T&F stems in the same exam where possible
  const mcqStems = new Set([...mcq, ...tf].map(q => (q.stem || '').toLowerCase()));
  const termPool = SCIENTIFIC_TERMS.map(t => db[t.id]).filter(Boolean);
  const safeTerms = termPool.filter(t => {
    const abbrLow = (t.abbr || '').toLowerCase();
    return !(abbrLow.length >= 3 && [...mcqStems].some(s => new RegExp(`\\b${abbrLow.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`).test(s)));
  });
  const complete = weightedPick(safeTerms.length >= 10 ? safeTerms : termPool, 10, w59);

  return {
    formId: 'mockFinal', title: 'امتحان فاينل تدريبي مولّد (40 سؤال)', titleEn: 'Generated Mock Final (40 Qs)',
    mode, isOfficial: false, hasWritten: true, writtenKind: 'term', generatedW59: w59,
    mcq, tf, complete,
    mcqMarks: {}, tfMarks: {}, compInputs: {}, compResults: {}, flags: {},
    mins: cfg.mins, writtenMarks: cfg.writtenMarks, end: mode === 'exam' ? Date.now() + cfg.mins * 60000 : null,
    submitted: false, activePart: 'mcq'
  };
}

let activeFinalReview = null;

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
    const res = existing && existing.manual ? existing : checkTermAnswer(inp, q);
    run.compResults[q.id] = res;
    const isOk = res.status === 'exact' || res.manual === 'ok';
    const isPend = res.status === 'close' && !res.manual;
    if (isOk) compOk++;
    else if (isPend) compPending++;

    // Record attempt to the right store (scientific terms vs legacy completion)
    const targetId = q.termId || q.id;
    const store = q.type === 'scientific_term' || q.termId ? state.termAttempts : state.compAttempts;
    if (inp.trim()) {
      store[targetId] = {
        right: (store[targetId]?.right || 0) + (isOk ? 1 : 0),
        wrong: (store[targetId]?.wrong || 0) + (!isOk && !isPend ? 1 : 0),
        last: isOk ? 'ok' : isPend ? 'pending' : 'bad'
      };
      if (isOk && (q.type === 'scientific_term' || q.termId)) state.termStatus[targetId] = 'known';
      bumpDailyRev();
    }
  });

  const totalQs = run.mcq.length + run.tf.length + run.complete.length;
  const totalOk = mcqOk + tfOk + compOk;
  const wMarks = run.hasWritten ? (+run.writtenMarks || 10) : 0;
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
  state.finalHistory = state.finalHistory.slice(0, 25);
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
    { id: 'final2026', num: '01', badge: 'امتحان جامعي أصلي', badgeCls: 'is-extra', title: FINAL_2026.arTitle, sub: '20 اختيار + 10 صح/غلط (30 سؤالاً مصوراً أصلياً)', desc: FINAL_2026.noteAr },
    { id: 'final2026_reconstructed', num: '01b', badge: 'نسخة تدريبية متوقّعة', badgeCls: 'is-orig', title: 'فاينل 2026 — نسخة مُعاد بناؤها (40 سؤال)', sub: 'الأصلية 30 + 10 مصطلحات علمية متوقّعة (ليست أصلية)', desc: 'نفس الـ30 سؤال الأصليين مضافاً لهم 10 مصطلحات علمية متوقّعة كـ تدريب فقط (مميزة بوضوح).' },
    { id: 'practiceA', num: '02', badge: 'محدّث · 40 سؤال', badgeCls: 'is-orig', title: 'Practice Final A', sub: '20 اختيار + 10 صح/غلط + 10 مصطلحات علمية', desc: 'نموذج كامل يطابق نظام الفاينل الجديد (الجزء الأول Bubble Sheet + الجزء الثاني اكتب المصطلح).', arch: 'practiceA_38' },
    { id: 'practiceB', num: '03', badge: 'محدّث · 40 سؤال', badgeCls: 'is-orig', title: 'Practice Final B', sub: '20 اختيار + 10 صح/غلط + 10 مصطلحات علمية', desc: 'نموذج تاني بـ 10 مصطلحات علمية مختلفة تماماً عن A و C.', arch: 'practiceB_38' },
    { id: 'practiceC', num: '04', badge: 'محدّث · 40 سؤال', badgeCls: 'is-orig', title: 'Practice Final C', sub: '20 اختيار + 10 صح/غلط + 10 مصطلحات علمية', desc: 'نموذج تالت بـ 10 مصطلحات علمية مختلفة تماماً لتغطية المنهج كله.', arch: 'practiceC_38' }
  ];

  const resumeBanner = state.finalExam ? `<div class="quick resume-bar"><div>${icon('clock')}<span><b>عندك امتحان غير مكتمل:</b> ${esc(state.finalExam.title)}</span></div><div class="inline">${b('finalResume', 'استكمال الامتحان', 'pen', 'primary')}${b('discardFinal', 'إلغاء الامتحان', 'close', 'outline')}</div></div>` : '';

  return pageTitle('الامتحانات النهائية | Final Exams', 'النظام المحدّث للفاينل: <bdi dir="ltr">Q1 (20 MCQ) + Q2 (10 T/F) + Q3 (10 Scientific Terms) = 40</bdi> سؤالاً.', 'test') +
    resumeBanner +
    `<div class="finals-grid">${forms.map(f => {
      const st = getFormStats(f.id);
      return `<section class="card pad final-card">
        <div class="spread"><span class="src-badge ${f.badgeCls}">${f.num} · ${f.badge}</span>${st.attempts ? `<span class="muted">${st.attempts} محاولة · الأفضل ${st.best}%</span>` : `<span class="muted">جديد</span>`}</div>
        <h2 style="margin-top:10px">${esc(f.title)}</h2>
        <p class="final-sub">${esc(f.sub)}</p>
        <p class="muted" style="margin-bottom:12px">${esc(f.desc)}</p>
        <div class="inline">
          ${b(`openFinal:${f.id}:exam`, 'ابدأ الامتحان', 'clock', 'primary')}
          ${b(`openFinal:${f.id}:practice`, 'وضع التدريب', 'book', 'outline')}
          ${st.last ? b(`viewFinalHistById:${f.id}`, 'مراجعة', 'test', 'text') : ''}
          ${f.arch ? b(`openFinal:${f.arch}:exam`, 'أرشيف (38)', 'layers', 'text') : ''}
        </div>
      </section>`;
    }).join('')}</div>

    <section class="card pad custom block">
      <div class="spread"><h2>${icon('shuffle')} 05 · إنشاء امتحان فاينل جديد (40 سؤالاً)</h2><span class="src-badge">7 م5–9 + 3 م1–4 (توصية)</span></div>
      <p>يولّد نموذجاً بلا تكرار: <b>20 اختيار من متعدد + 10 صح/غلط + 10 اكتب المصطلح العلمي (حصرياً من بنك الـ360 مصطلح!)</b>. التوزيع الافتراضي (70% للمحاضرات 5–9 مع تعزيز لـ 7–9، و30% للمحاضرات 1–4) هو <b>أولوية مذاكرة موصى بها وليس توزيعاً رسمياً</b>.</p>
      <div class="filters">
        <label class="cfg-lbl">المدة (دقيقة)<input id="fc-mins" type="number" min="15" max="180" value="${cfg.mins}"></label>
        <label class="cfg-lbl">نسبة المحاضرات 5–9 (%)<input id="fc-w59" type="number" min="0" max="100" value="${cfg.w59}"></label>
        <label class="cfg-lbl">درجة سؤال المصطلح (10 أسئلة)<input id="fc-wm" type="number" min="5" max="50" value="${cfg.writtenMarks}"></label>
      </div>
      <div class="inline" style="margin-top:14px">
        ${b('startMockFinal', 'ابدأ الامتحان المولّد (40 سؤال)', 'clock', 'primary')}
        ${b('startMockPractice', 'وضع التدريب (فوري)', 'pen', 'outline')}
      </div>
    </section>

    <section class="card pad block">
      <h2>${icon('pen')} 06 · اختبارات المصطلحات العلمية المختلطة (Test A &amp; B)</h2>
      <div class="examgrid" style="margin-top:12px">
        ${SCIENTIFIC_MIXED_TESTS.map(mt => {
          const fid = 'termsTest' + mt.form;
          const st = getFormStats(fid);
          return `<div class="sub-exam"><div class="spread"><h3>${mt.arTitle}</h3>${st.attempts ? `<span class="pill">الأفضل ${st.best}%</span>` : ''}</div><p class="muted">10 تعريفات مصاغة بأسلوب مختلف (ص ${mt.page} من ملف المصطلحات)</p><div class="inline">${b(`openFinal:${fid}:exam`, 'وضع امتحان', 'clock', 'primary sm-btn')}${b(`openFinal:${fid}:practice`, 'وضع تدريب', 'book', 'outline sm-btn')}</div></div>`;
        }).join('')}
      </div>
    </section>

    <section class="card pad block">
      <h2>${icon('test')} امتحانات الميدتيرم (د. حسام مفتاح)</h2>
      <div class="examgrid" style="margin-top:12px">
        ${[26, 25].map(yr => `<div class="sub-exam"><h3>ميد نوفمبر 20${yr}</h3><p class="muted">16 اختيار + 5 صح/غلط · 60 دقيقة</p><div class="inline">${b('exam:' + yr, 'ابدأ الميد', 'clock', 'outline sm-btn')}${openFile('mid' + yr + '.pdf', 'نسخة بالإجابات')}</div></div>`).join('')}
      </div>
    </section>

    ${state.finalHistory.length ? `<section class="card pad block"><h2>${icon('bars')} سجل محاولات الامتحانات (${state.finalHistory.length})</h2>
      ${state.finalHistory.map((r, idx) => b('openFinalHist:' + idx, `<span><strong>${esc(r.title)}</strong><small>${new Date(r.date).toLocaleString('ar-EG')} · ${r.mode === 'exam' ? 'وضع امتحان' : 'وضع تدريب'}</small></span><span class="pill">${r.pct ?? 0}% (${r.scoreSummary?.totalOk ?? 0}/${r.scoreSummary?.totalQs ?? 0})</span>`, '', 'qrow')).join('')}
    </section>` : ''}

    <section class="card pad block">
      <h2>${icon('file')} ملفات PDF المعتمدة (معاينة وتحميل)</h2>
      <div class="pdf-pack-grid">
        ${[
          ['scientific-terms.pdf', 'Write the Scientific Term (360 Terms)', '360 مصطلح + أهم 50 + اختبارين مختلطين + الحل'],
          ['final-2026.pdf', 'Previous Final Exam 2026', 'امتحان فاينل يناير 2026 (غير محلول)'],
          ['final-2026-solved.pdf', 'Previous Final Exam 2026 — Solved', 'نموذج الحل الرسمي بالألوان والملاحظات'],
          ['practice-finals.pdf', 'Practice Final Exams (A, B, C)', '3 نماذج فاينل مع Bubble Sheet'],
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

/* ---------------- Interactive Bubble Sheet + Written Scientific Terms View ---------------- */
function finalSittingView() {
  const run = state.finalExam;
  if (!run) return finalsPage();
  const isPractice = run.mode === 'practice';
  const totalQ = run.mcq.length + run.tf.length + run.complete.length;
  const doneCount = Object.keys(run.mcqMarks).length + Object.keys(run.tfMarks).length +
    run.complete.filter(q => (run.compInputs[q.id] || '').trim().length > 0).length;
  const hasBubble = run.mcq.length > 0 || run.tf.length > 0;
  const wLabel = run.writtenKind === 'complete' ? `أكمل (${run.complete.length})` : `اكتب المصطلح العلمي (${run.complete.length})`;

  const bubbleGrid = (items, map, kind) => items.map((q, idx) => {
    const val = map[q.id];
    const flagged = !!run.flags[q.id];
    const opts = kind === 'tf' ? ['T', 'F'] : ['A', 'B', 'C', 'D'];
    return `<div class="bubble-row${flagged ? ' is-flag' : ''}">
      <span class="b-num">${num(idx + 1)}</span>
      <div class="b-dots">${opts.map((lab, oi) => `<button type="button" data-go="fAns:${kind}:${q.id}:${oi}" class="b-dot${val === oi ? ' on' : ''}${isPractice && val !== undefined ? (oi === q.a ? ' right' : val === oi ? ' bad' : '') : ''}" title="${esc(q.opts[oi])}">${lab}</button>`).join('')}</div>
      <button type="button" data-go="fFlag:${q.id}" class="b-flag${flagged ? ' on' : ''}" title="علّم للمراجعة">⚑</button>
    </div>`;
  }).join('');

  return `<div class="final-shell">
    <div class="card pad final-topbar">
      <div class="spread">
        <div>
          <span class="src-badge ${run.isOfficial ? 'is-extra' : run.isReconstructed ? 'is-orig' : ''}">${isPractice ? 'وضع التدريب (تصحيح فوري)' : 'وضع الامتحان (الإجابات مخفية)'}</span>
          <h2 style="margin-top:4px">${esc(run.title)}</h2>
        </div>
        <div class="inline">
          ${run.mode === 'exam' ? (() => { const rem = run.end ? Math.max(0, Math.ceil((run.end - Date.now()) / 1000)) : 0; return `<strong class="timer">${icon('clock')} <bdi dir="ltr" id="finalTimer">${num(Math.floor(rem / 60))}:${num(rem % 60)}</bdi></strong>`; })() : ''}
          <span class="pill">${doneCount} / ${totalQ} مجاب</span>
          ${b('fSubmit', isPractice ? 'إنهاء وعرض النتيجة' : 'تسليم الامتحان', 'check', 'primary')}
        </div>
      </div>
      <div class="final-tabs">
        ${run.mcq.length ? b('fPart:mcq', `Q1: اختيار (${run.mcq.length})`, 'layers', run.activePart === 'mcq' ? 'tab current' : 'tab') : ''}
        ${run.tf.length ? b('fPart:tf', `Q2: صح/غلط (${run.tf.length})`, 'check', run.activePart === 'tf' ? 'tab current' : 'tab') : ''}
        ${run.hasWritten ? b('fPart:comp', `${hasBubble ? 'Q3: ' : ''}${wLabel}`, 'pen', run.activePart === 'comp' ? 'tab current' : 'tab') : ''}
      </div>
    </div>

    <div class="final-layout${!hasBubble ? ' no-bubble' : ''}">
      ${hasBubble ? `<aside class="card pad bubble-panel">
        <h3>${icon('grid', 18)} Bubble Sheet</h3>
        ${run.mcq.length ? `<div class="b-sec"><small>Q1 · MCQ (${run.mcq.length})</small>${bubbleGrid(run.mcq, run.mcqMarks, 'mcq')}</div>` : ''}
        ${run.tf.length ? `<div class="b-sec"><small>Q2 · True / False (${run.tf.length})</small>${bubbleGrid(run.tf, run.tfMarks, 'tf')}</div>` : ''}
        ${run.hasWritten ? `<div class="b-sec"><small>Q3 · Written (${run.complete.length})</small><div class="b-comp-nav">${run.complete.map((q, i) => `<button type="button" data-go="fPart:comp" class="box${(run.compInputs[q.id] || '').trim() ? ' marked' : ''}${run.flags[q.id] ? ' flag-box' : ''}">${i + 1}${run.flags[q.id] ? '•' : ''}</button>`).join('')}</div></div>` : ''}
        <p class="muted" style="margin-top:10px;font-size:.82rem">التقدّم محفوظ تلقائياً.</p>
      </aside>` : ''}

      <div class="final-qs">
        ${run.activePart === 'mcq' ? run.mcq.map((q, idx) => {
          const val = run.mcqMarks[q.id];
          const showFb = isPractice && val !== undefined;
          return `<article class="card pad fq-card${run.flags[q.id] ? ' is-flag' : ''}">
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
          return `<article class="card pad fq-card${run.flags[q.id] ? ' is-flag' : ''}">
            <div class="spread"><span class="pill">Q2 · #${num(idx + 1)}</span><div class="inline">${isPractice ? `<span class="muted">م${q.l} · س${q.s}</span>` : ''}${b(`fFlag:${q.id}`, run.flags[q.id] ? 'معلّم ⚑' : 'علّم', 'flag', 'sm-btn outline')}</div></div>
            <h3 class="fq-stem" dir="ltr" lang="en">${esc(q.stem)}</h3>
            <div class="tf-row">${['True', 'False'].map((lab, oi) => {
              const cls = showFb ? (oi === q.a ? 'right' : val === oi ? 'incorrect' : '') : (val === oi ? 'selected' : '');
              return b(`fAns:tf:${q.id}:${oi}`, `<b>${oi === 0 ? 'T' : 'F'}</b><span>${lab}</span>`, '', 'option tf-opt ' + cls);
            }).join('')}</div>
            ${showFb ? `<div class="feedback ${val === q.a ? 'yes' : 'no'}"><p>${esc(q.ex)}</p>${q.correction ? `<p dir="ltr" class="muted"><b>Correction:</b> ${esc(q.correction)}</p>` : ''}</div>` : ''}
          </article>`;
        }).join('') : ''}

        ${run.activePart === 'comp' ? `<div class="card pad"><h3>${run.writtenKind === 'complete' ? 'Part II · Complete the Following' : 'Question 3 · Write the Scientific Term'}</h3>${run.isReconstructed ? '<p class="src-badge is-extra" style="margin:6px 0">⚠️ هذه الأسئلة الـ10 متوقّعة للتدريب فقط وليست من ورقة فاينل 2026 الأصلية.</p>' : ''}<p class="muted">اقرأ التعريف بالإنجليزي واكتب المصطلح العلمي أو الاختصار الصحيح (مثال: <code>VPN</code> أو <code>Virtual Private Network</code>).</p></div>` +
        run.complete.map((q, idx) => {
          const val = run.compInputs[q.id] || '';
          const res = isPractice ? run.compResults[q.id] : null;
          return `<article class="card pad fq-card${run.flags[q.id] ? ' is-flag' : ''}">
            <div class="spread"><span class="pill">${hasBubble ? 'Q3 · ' : ''}#${num(idx + 1)}</span><div class="inline">${isPractice ? `<span class="muted">م${q.l} · س${q.slideLabel || q.s}</span>` : ''}${b(`fFlag:${q.id}`, run.flags[q.id] ? 'معلّم ⚑' : 'علّم', 'flag', 'sm-btn outline')}</div></div>
            <h3 class="fq-stem" dir="ltr" lang="en">${esc(q.definition || q.q || q.stem)}</h3>
            <div class="comp-input-row">
              <input type="text" dir="ltr" class="comp-input" data-fcomp="${q.id}" value="${esc(val)}" placeholder="Write the scientific term...">
              ${isPractice ? b(`fCheckOne:${q.id}`, 'تحقق', 'check', 'primary sm-btn') : ''}
            </div>
            ${res ? `<div class="feedback ${res.status === 'exact' || res.manual === 'ok' ? 'yes' : res.status === 'close' ? 'warn-box' : 'no'}">
              <p><b>${esc(res.message)}</b></p>
              <p dir="ltr">Correct term: <strong>${esc(q.answer || q.ans)}</strong></p>
              <p>${esc(q.meaningAr || q.ar || '')}${q.explanationAr ? ' — ' + esc(q.explanationAr) : ''}</p>
              ${res.selfReview && !res.manual ? `<div class="inline">${b(`fSelfReview:${q.id}:ok`, 'اعتبرها صح ✓', 'check', 'outline sm-btn')}${b(`fSelfReview:${q.id}:bad`, 'اعتبرها غلط ✕', 'cross', 'outline sm-btn')}</div>` : ''}
            </div>` : ''}
          </article>`;
        }).join('') : ''}

        <div class="spread foot-nav">
          ${run.activePart === 'mcq' && run.tf.length ? b('fPart:tf', 'التالي: صح أو غلط (Q2)', 'down', 'primary') :
            run.activePart === 'tf' && run.hasWritten ? b('fPart:comp', `التالي: ${wLabel}`, 'pen', 'primary') :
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
    <h2>${g.pct >= 90 ? 'ممتاز جداً! أداء قوي' : g.pct >= 70 ? 'كويس جداً — راجع أخطاءك البسيطة' : 'بداية موفقة — ركّز على المحاضرات الضعيفة'}</h2>
    <p>${esc(run.title)} · <b>${g.earnedPoints} / ${g.maxPoints}</b> درجة (${g.totalOk} / ${g.totalQs} صح)</p>
    ${g.compPending ? `<div class="warn" style="border-radius:10px;margin:12px 0">فيه <b>${g.compPending}</b> إجابة كتابية قريبة إملائياً — راجعها بالأسفل وحدد صح أو غلط.</div>` : ''}
    ${run.expired ? '<p class="muted">انتهى الوقت وتم التصحيح تلقائياً.</p>' : ''}
    <div class="type-bars">
      ${run.mcq.length ? `<div><strong>Q1 · MCQ</strong><span>${g.mcqOk} / ${run.mcq.length}</span>${bar(g.mcqOk, run.mcq.length)}</div>` : ''}
      ${run.tf.length ? `<div><strong>Q2 · True / False</strong><span>${g.tfOk} / ${run.tf.length}</span>${bar(g.tfOk, run.tf.length)}</div>` : ''}
      ${run.hasWritten ? `<div><strong>${run.writtenKind === 'complete' ? 'Q3 · Complete' : 'Scientific Terms'}</strong><span>${g.compOk} / ${run.complete.length}</span>${bar(g.compOk, run.complete.length || 1)}</div>` : ''}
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
        return `<div class="rev-item ${ok ? 'yes' : 'no'}"><div class="spread"><b>Q1 #${i + 1} · م${q.l} س${q.s}</b><span>${ok ? 'صح ✓' : val === undefined ? 'متساب' : 'غلط ✕'}</span></div><p dir="ltr" class="rev-stem">${esc(q.stem)}</p><p dir="ltr"><small>Your choice:</small> ${val !== undefined ? esc(q.opts[val]) : '—'} | <b>Correct:</b> ${esc(q.opts[q.a])}</p><p>${esc(q.ex)}</p>${q.correctionNote ? `<p class="muted">${esc(q.correctionNote)}</p>` : ''}</div>`;
      }).join('')}
      ${run.tf.map((q, i) => {
        const val = run.tfMarks[q.id], ok = val === q.a;
        return `<div class="rev-item ${ok ? 'yes' : 'no'}"><div class="spread"><b>Q2 #${i + 1} · م${q.l} س${q.s}</b><span>${ok ? 'صح ✓' : val === undefined ? 'متساب' : 'غلط ✕'}</span></div><p dir="ltr" class="rev-stem">${esc(q.stem)}</p><p dir="ltr"><small>Your choice:</small> ${val !== undefined ? (val === 0 ? 'True' : 'False') : '—'} | <b>Correct:</b> ${q.a === 0 ? 'True' : 'False'}</p><p>${esc(q.ex)}</p>${q.correction ? `<p dir="ltr" class="muted"><b>Correction:</b> ${esc(q.correction)}</p>` : ''}</div>`;
      }).join('')}
      ${run.complete.map((q, i) => {
        const inp = run.compInputs[q.id] || '';
        const res = run.compResults[q.id] || checkTermAnswer(inp, q);
        const ok = res.status === 'exact' || res.manual === 'ok';
        return `<div class="rev-item ${ok ? 'yes' : res.status === 'close' && !res.manual ? 'warn-box' : 'no'}"><div class="spread"><b>#${i + 1} · م${q.l} س${q.slideLabel || q.s}</b><span>${ok ? 'صح ✓' : res.status === 'close' && !res.manual ? 'مراجعة ذاتية' : 'غلط ✕'}</span></div><p dir="ltr" class="rev-stem">${esc(q.definition || q.q || q.stem)}</p><p dir="ltr"><small>Your answer:</small> ${esc(inp || '—')} | <b>Correct:</b> ${esc(q.answer || q.ans)}</p><p>${esc(q.meaningAr || q.ar || '')}${q.explanationAr ? ' — ' + esc(q.explanationAr) : ''}</p>${res.selfReview ? `<div class="inline" style="margin-top:8px">${b(`revSelf:${q.id}:ok`, 'اعتبرها صح ✓', 'check', ok ? 'primary sm-btn' : 'outline sm-btn')}${b(`revSelf:${q.id}:bad`, 'اعتبرها غلط ✕', 'cross', res.manual === 'bad' ? 'primary sm-btn' : 'outline sm-btn')}</div>` : ''}</div>`;
      }).join('')}
    </div>
  </div>`;
}

/* ---------------- Redesigned Hub: أكمل والمصطلحات العلمية (9 Tabs) ---------------- */
let compMode = 'study'; // Primary default: Scientific Terms Study Mode!
let termLec = 'all', termGroup = 'all', termPrio = 'all', termStatusF = 'all', termSearch = '', termShuffled = null;
let termReveal = {}, termWriteDraft = {}, termWriteRes = {};
let termFlashAt = 0, termFlashFlip = false;
let chScope = 'last5', chItems = [], chDraft = {}, chRes = {}, chDone = false;
// Legacy Traditional 312 Fill-in-the-Blank sub-state
let tradMode = 'core8', tradLec = 'all', tradReveal = {}, tradDraft = {}, tradRes = {};

function getTermList(overrideScope) {
  let base = [...SCIENTIFIC_TERMS];
  const m = overrideScope || compMode;
  if (m === 'first50') base = base.filter(t => t.first50);
  else if (m === 'core90') base = base.filter(t => t.first10InLecture);
  else if (m === 'mistakes') base = base.filter(t => state.termAttempts[t.id]?.last === 'bad' || state.termStatus[t.id] === 'difficult' || state.termStatus[t.id] === 'review');
  else {
    if (termLec !== 'all') base = base.filter(t => t.lecture === +termLec);
    if (termGroup !== 'all') base = base.filter(t => t.set === +termGroup);
    if (termPrio === 'first50') base = base.filter(t => t.first50);
    else if (termPrio === 'core90') base = base.filter(t => t.first10InLecture);
    else if (termPrio === 'last5') base = base.filter(t => t.lecture >= 5);
    else if (termPrio === 'last3') base = base.filter(t => t.lecture >= 7);
    if (termStatusF === 'memorized') base = base.filter(t => ['memorized', 'known'].includes(state.termStatus[t.id]));
    else if (termStatusF === 'remaining') base = base.filter(t => !['memorized', 'known'].includes(state.termStatus[t.id]));
    else if (termStatusF === 'difficult') base = base.filter(t => state.termStatus[t.id] === 'difficult');
    else if (termStatusF === 'saved') base = base.filter(t => state.saved.includes(t.id));
    if (termSearch.trim()) {
      const w = termSearch.trim().toLowerCase();
      base = base.filter(t => `${t.definition} ${t.answer} ${t.meaningAr} ${t.topic} ${t.topicAr}`.toLowerCase().includes(w));
    }
  }
  if (termShuffled && m === 'study') {
    const orderMap = new Map(termShuffled.map((id, i) => [id, i]));
    base.sort((a, b) => (orderMap.get(a.id) ?? 999) - (orderMap.get(b.id) ?? 999));
  }
  return base;
}

function buildChallenge(scope) {
  let pool = [...SCIENTIFIC_TERMS];
  if (scope === 'last5') pool = pool.filter(t => t.lecture >= 5);
  else if (scope === 'last3') pool = pool.filter(t => t.lecture >= 7);
  else if (scope === 'first50') pool = pool.filter(t => t.first50);
  else if (scope === 'core90') pool = pool.filter(t => t.first10InLecture);
  else if (scope === 'difficult') pool = pool.filter(t => state.termStatus[t.id] === 'difficult');
  else if (scope === 'mistakes') pool = pool.filter(t => state.termAttempts[t.id]?.last === 'bad');
  else if (/^lec\d$/.test(scope)) pool = pool.filter(t => t.lecture === +scope.slice(3));
  return mix(pool).slice(0, 10);
}

function termFiltersBar(showGroup = true) {
  const gOpts = SCIENTIFIC_GROUPS.filter(g => termLec === 'all' || g.lecture === +termLec);
  return `<div class="filters" style="margin-top:12px">
    ${sel('termLec', [['all', 'كل المحاضرات (1–9)'], ...lectures.slice(1).map((x, i) => [i + 1, `م${i + 1} · ${x}`])], termLec, 'المحاضرة')}
    ${showGroup ? sel('termGroup', [['all', `كل المجموعات (${gOpts.length})`], ...gOpts.map(g => [g.set, `مجموعة ${g.set} · م${g.lecture} (${g.topicAr})`])], termGroup, 'المجموعة') : ''}
    ${sel('termPrio', [['all', 'كل الأولويات (360)'], ['first50', 'أهم 50 تعريف (م5–9)'], ['core90', 'أهم 10 من كل محاضرة (90)'], ['last5', 'المحاضرات الأخيرة 5–9 (210)'], ['last3', 'آخر 3 محاضرات 7–9 (140)']], termPrio, 'الأولوية')}
    ${sel('termStatusF', [['all', 'كل الحالات'], ['remaining', 'غير المحفوظة'], ['memorized', 'المحفوظة'], ['difficult', 'الصعبة'], ['saved', 'المحفوظات ★']], termStatusF, 'الحالة')}
    <input type="search" id="termSearch" value="${esc(termSearch)}" placeholder="ابحث بالمصطلح أو التعريف (Enter)" aria-label="بحث في المصطلحات">
  </div>`;
}

function renderTermCard(t) {
  const shown = !!termReveal[t.id];
  const st = state.termStatus[t.id];
  const mem = st === 'memorized' || st === 'known';
  const diff = st === 'difficult';
  return `<article class="card pad comp-card${mem ? ' is-mem' : diff ? ' is-diff' : ''}">
    <div class="spread">
      <div class="inline">
        <span class="pill">#${t.number} · م${t.lecture} · س${t.slideRef}${t.relatedTerm ? ' *' : ''}</span>
        ${t.first50 ? '<span class="src-badge is-extra">FIRST 50</span>' : t.first10InLecture ? '<span class="src-badge">CORE 90</span>' : ''}
        <span class="muted">${esc(t.topicAr)}</span>
      </div>
      <div class="inline">
        ${b(`tMark:${t.id}:${mem ? 'review' : 'memorized'}`, mem ? 'تم الحفظ ✓' : 'حفظت', 'check', mem ? 'sm-btn primary' : 'sm-btn outline')}
        ${b(`tMark:${t.id}:${diff ? 'review' : 'difficult'}`, diff ? 'صعب !' : 'صعب', 'lamp', diff ? 'sm-btn primary' : 'sm-btn outline')}
        ${badge(t.id)}
      </div>
    </div>
    <p class="comp-q" dir="ltr" lang="en">${esc(t.definition)}</p>
    ${t.relatedTerm ? '<small class="muted">* مصطلح مستنتج من شرح أو مثال في السلايد — قد يرد بصياغة مختلفة.</small>' : ''}
    ${shown ? `<div class="comp-ans-box">
      <div class="spread" style="align-items:baseline;flex-wrap:wrap">
        <strong dir="ltr">${esc(t.answer)}</strong>
        ${t.abbr ? `<span class="src-badge" dir="ltr">abbr: ${esc(t.abbr)}</span>` : ''}
      </div>
      ${t.abbr && t.fullName !== t.answer ? `<small dir="ltr">Full name: <b>${esc(t.fullName)}</b></small>` : ''}
      <span>${esc(t.meaningAr)}</span>
      <div class="inline" style="margin-top:4px">${ref(t.lecture, parseInt(String(t.slideRef), 10) || 1, `سلايد ${t.slideRef}`)}<span class="muted">ص ${t.page} من PDF</span></div>
    </div>` : `<div style="margin-top:8px">${b(`tReveal:${t.id}`, 'إظهار المصطلح العلمي', 'book', 'outline sm-btn')}</div>`}
  </article>`;
}

function renderTraditionalComp() {
  let items = COMPLETION_ITEMS;
  if (tradMode === 'core8') items = items.filter(x => x.isCore8 && (tradLec === 'all' || x.lec === +tradLec));
  else if (tradMode === 'quick40') items = items.filter(x => x.isQuick40);
  else if (tradLec !== 'all') items = items.filter(x => x.lec === +tradLec);

  return `<div class="card pad" style="margin-bottom:14px">
    <div class="spread"><h3>أكمل التقليدي (312 سؤال من الملف السابق)</h3><span class="muted">محفوظة بالكامل دون حذف</span></div>
    <div class="comp-tabs" style="margin-top:10px">
      ${[['core8', 'CORE 8 (72)'], ['quick40', 'سريعة 5–9 (40)'], ['study', 'كل الـ312']].map(([k, l]) => b('tradMode:' + k, l, '', tradMode === k ? 'tab current' : 'tab')).join('')}
    </div>
    ${tradMode !== 'quick40' ? `<div class="filters" style="margin-top:10px">${sel('tradLec', [['all', 'كل المحاضرات (1–9)'], ...lectures.slice(1).map((x, i) => [i + 1, `م${i + 1} · ${x}`])], tradLec, 'المحاضرة')}</div>` : ''}
  </div>
  <div class="comp-list">${items.map(c => {
    const shown = !!tradReveal[c.id];
    const mem = ['memorized', 'known'].includes(state.compStatus[c.id]);
    return `<article class="card pad comp-card${mem ? ' is-mem' : ''}">
      <div class="spread"><span class="pill">#${num(c.num)} · م${c.lec} س${c.slide}${c.isCore8 ? ' · CORE 8' : ''}</span>${b(`cMark:${c.id}:${mem ? 'review' : 'memorized'}`, mem ? 'محفوظ ✓' : 'احفظته', 'check', mem ? 'sm-btn primary' : 'sm-btn outline')}</div>
      <p class="comp-q" dir="ltr">${esc(c.q)}</p>
      ${shown ? `<div class="comp-ans-box"><strong dir="ltr">${esc(c.ans)}</strong><span>${esc(c.ar)}</span><small>💡 ${esc(c.tip)}</small></div>` : b(`tradRev:${c.id}`, 'إظهار الإجابة', 'book', 'outline sm-btn')}
    </article>`;
  }).join('')}</div>`;
}

function completionPage() {
  const ts = getTermStats();
  let body = '';

  if (compMode === 'study' || compMode === 'first50' || compMode === 'core90' || compMode === 'mistakes') {
    const list = getTermList();
    const prioNote = compMode === 'first50'
      ? '<div class="quick"><div>'+icon('lamp')+'<span><b>أهم 50 تعريف (FIRST 50)</b> — أولوية مذاكرة موصى بها من المحاضرات 5–9 (ص 2–6 من PDF)، وليست ضماناً للامتحان.</span></div>'+b('compMode:challenge','تحدّي سريع','target','outline sm-btn')+'</div>'
      : compMode === 'core90'
      ? '<div class="quick"><div>'+icon('layers')+'<span><b>أهم 10 من كل محاضرة (CORE 90)</b> — 10 مصطلحات أساسية × 9 محاضرات = 90 مصطلحاً.</span></div></div>'
      : '';
    const lecProgress = compMode === 'study' ? `<details class="card pad" style="margin-bottom:14px"><summary>تقدّم الحفظ حسب المحاضرة (1–9) والمجموعات (36 مجموعة × 10)</summary><div class="breakdown">${Object.entries(ts.byLec).map(([l, s]) => `<div class="spread"><span>م${l} · ${lectures[l]}</span><span>${s.mem} / ${s.total} محفوظ (${Math.round(s.mem / s.total * 100)}%)</span></div>`).join('')}</div></details>` : '';

    body = prioNote + lecProgress +
      (compMode === 'study' ? `<div class="card pad comp-toolbar" style="margin-top:-4px">${termFiltersBar(true)}</div>` : '') +
      `<div class="spread" style="margin-bottom:12px"><strong>${list.length} مصطلح</strong><div class="inline">${b('tRevealAll', 'إظهار/إخفاء الكل', 'screen', 'outline sm-btn')}${compMode === 'study' ? b('tShuffle', termShuffled ? 'إلغاء الخلط' : 'خلط التعريفات', 'shuffle', 'outline sm-btn') : ''}${b('compMode:write', 'تدريب كتابي', 'pen', 'text')}</div></div>` +
      (list.length ? `<div class="comp-list">${list.map(renderTermCard).join('')}</div>` : '<p class="empty">لا توجد مصطلحات مطابقة للفلتر الحالي.</p>');
  } else if (compMode === 'write') {
    const list = getTermList('study');
    body = `<div class="card pad comp-toolbar">${termFiltersBar(true)}</div>` +
      `<p class="muted" style="margin-bottom:10px">اكتب المصطلح العلمي أو الاختصار الصحيح بالإنجليزي لكل تعريف (${list.length} تعريف).</p>` +
      `<div class="comp-list">${list.slice(0, 60).map(t => {
        const val = termWriteDraft[t.id] || '';
        const res = termWriteRes[t.id];
        const ok = res && (res.status === 'exact' || res.manual === 'ok');
        return `<article class="card pad comp-card${ok ? ' is-mem' : ''}">
          <div class="spread"><span class="pill">#${t.number} · م${t.lecture} · س${t.slideRef}</span>${badge(t.id)}</div>
          <p class="comp-q" dir="ltr" lang="en">${esc(t.definition)}</p>
          <div class="comp-input-row">
            <input type="text" dir="ltr" class="comp-input${res ? (ok ? ' ok' : ' bad') : ''}" data-twrite="${t.id}" value="${esc(val)}" placeholder="Write the scientific term or abbreviation...">
            ${b(`tCheck:${t.id}`, 'تحقق ✓', 'check', 'primary sm-btn')}
          </div>
          ${res ? `<div class="feedback ${ok ? 'yes' : res.status === 'close' ? 'warn-box' : 'no'}">
            <p><b>${esc(res.message)}</b></p>
            <p dir="ltr">Your answer: ${esc(val || '—')} | <strong>Correct: ${esc(t.answer)}</strong></p>
            <p>${esc(t.meaningAr)} — م${t.lecture} س${t.slideRef}</p>
            ${res.selfReview && !res.manual ? `<div class="inline">${b(`tSelf:${t.id}:ok`, 'اعتبرها صح ✓', 'check', 'outline sm-btn')}${b(`tSelf:${t.id}:bad`, 'اعتبرها غلط ✕', 'cross', 'outline sm-btn')}</div>` : ''}
          </div>` : ''}
        </article>`;
      }).join('')}</div>${list.length > 60 ? '<p class="muted" style="text-align:center;margin-top:12px">يُعرض أول 60 مصطلحاً — استخدم فلتر المحاضرة أو المجموعة للتدريب المركّز.</p>' : ''}`;
  } else if (compMode === 'flash') {
    const rawDeck = getTermList('study');
    // Prioritize difficult, review, and wrong cards first!
    const deck = [...rawDeck].sort((a, b) => {
      const scoreP = t => (state.termStatus[t.id] === 'difficult' ? 0 : state.termAttempts[t.id]?.last === 'bad' ? 1 : state.termStatus[t.id] === 'review' ? 2 : ['memorized','known'].includes(state.termStatus[t.id]) ? 4 : 3);
      return scoreP(a) - scoreP(b);
    });
    if (termFlashAt >= deck.length) termFlashAt = 0;
    const t = deck[termFlashAt];
    const dir = state.flashDir || 'def2term';
    body = `<div class="card pad comp-toolbar">
      <div class="spread" style="flex-wrap:wrap;gap:8px">
        <div class="inline">
          ${b('flashDir:def2term', 'تعريف ← مصطلح (الأهم)', '', dir === 'def2term' ? 'tab current' : 'tab')}
          ${b('flashDir:term2def', 'مصطلح ← تعريف', '', dir === 'term2def' ? 'tab current' : 'tab')}
        </div>
        <span class="muted">يُقدّم تلقائياً الصعبة والخاطئة أولاً</span>
      </div>
      ${termFiltersBar(false)}
    </div>` + (!t ? '<p class="empty">لا توجد بطاقات بهذا الفلتر.</p>' : `<div class="flash-wrap">
      <div class="spread" style="margin-bottom:8px"><span>بطاقة ${termFlashAt + 1} من ${deck.length}</span><span class="pill">#${t.number} · م${t.lecture} س${t.slideRef}</span></div>
      ${bar(termFlashAt + 1, deck.length)}
      <button type="button" data-go="tFlashFlip" class="flash-card${termFlashFlip ? ' flipped' : ''}">
        ${!termFlashFlip
          ? (dir === 'def2term'
            ? `<small>التعريف — اضغط لإظهار المصطلح العلمي</small><p dir="ltr" lang="en">${esc(t.definition)}</p>`
            : `<small>المصطلح العلمي — اضغط لإظهار التعريف</small><h2 dir="ltr" lang="en">${esc(t.answer)}</h2><p class="flash-ar">${esc(t.meaningAr)}</p>`)
          : (dir === 'def2term'
            ? `<small>${esc(t.topicAr)}</small><h2 dir="ltr" lang="en">${esc(t.answer)}</h2><p class="flash-ar">${esc(t.meaningAr)}</p><small>م${t.lecture} · سلايد ${t.slideRef}</small>`
            : `<small>التعريف</small><p dir="ltr" lang="en">${esc(t.definition)}</p><small>م${t.lecture} · سلايد ${t.slideRef}</small>`)}
      </button>
      <div class="flash-actions">
        ${b(`tMark:${t.id}:known`, 'عرفتها ✓', 'check', state.termStatus[t.id] === 'known' ? 'primary' : 'outline')}
        ${b(`tMark:${t.id}:review`, 'راجعها تاني', 'retry', state.termStatus[t.id] === 'review' ? 'primary' : 'outline')}
        ${b(`tMark:${t.id}:difficult`, 'صعبة !', 'lamp', state.termStatus[t.id] === 'difficult' ? 'primary' : 'outline')}
        ${b(`save:${t.id}`, state.saved.includes(t.id) ? 'في المفضلة ★' : 'حفظ في المفضلة', 'bookmark', state.saved.includes(t.id) ? 'primary' : 'outline')}
      </div>
      <div class="spread" style="margin-top:14px">${b('tFlashNav:-1', 'السابق', '', 'outline')}${b('tFlashRand', 'بطاقة عشوائية', 'shuffle', 'text')}${b('tFlashNav:1', 'التالي', '', 'primary')}</div>
    </div>`);
  } else if (compMode === 'challenge') {
    if (!chItems.length) chItems = buildChallenge(chScope);
    const shortNote = chItems.length < 10 ? `<div class="warn" style="border-radius:10px;margin-bottom:12px">الاختيار الحالي فيه <b>${chItems.length}</b> مصطلحات فقط (أقل من 10) — هتبدأ جلسة أقصر من غير تكرار!</div>` : '';
    let chScore = 0, chPend = 0;
    if (chDone) chItems.forEach(t => { const r = chRes[t.id]; if (r && (r.status === 'exact' || r.manual === 'ok')) chScore++; else if (r && r.status === 'close' && !r.manual) chPend++; });
    body = `<div class="card pad comp-toolbar">
      <div class="spread" style="flex-wrap:wrap;gap:8px">
        <div><h3>تحدي الـ10 تعريفات (محاكاة Question 3)</h3><p class="muted">اختر النطاق وابدأ 10 تعريفات فريدة بلا تكرار.${state.challengeBest ? ` أفضل نتيجة: <b>${state.challengeBest.score}/${state.challengeBest.total}</b>` : ''}</p></div>
        ${b('chStart', 'تحدي جديد ↻', 'shuffle', 'primary sm-btn')}
      </div>
      <div class="filters" style="margin-top:10px">
        ${sel('chScope', [['last5','المحاضرات الأخيرة 5–9 (210)'],['last3','آخر 3 محاضرات 7–9 (140)'],['first50','أهم 50 تعريف (FIRST 50)'],['core90','أهم 10 من كل محاضرة (90)'],['all','كل المحاضرات (360)'],['difficult','الصعبة فقط'],['mistakes','أخطائي السابقة'],...lectures.slice(1).map((x,i)=>['lec'+(i+1),`م${i+1} · ${x}`])], chScope, 'نطاق التحدي')}
      </div>
    </div>` + shortNote +
    (chDone ? `<div class="card pad result" style="margin-bottom:14px"><div class="ring" style="--score:${Math.round(chScore / Math.max(1, chItems.length) * 360)}deg"><strong>${chScore}/${chItems.length}</strong></div><h2>${Math.round(chScore / Math.max(1, chItems.length) * 100)}% دقة!</h2><p>${chScore} صح · ${chItems.length - chScore - chPend} غلط${chPend ? ` · ${chPend} مراجعة ذاتية` : ''}</p><div class="actions">${b('chStart', 'إعادة التحدي بـ10 جداد', 'shuffle', 'primary')}</div></div>` : '') +
    `<div class="comp-list">${chItems.map((t, i) => {
      const val = chDraft[t.id] || '';
      const res = chDone ? chRes[t.id] : null;
      const ok = res && (res.status === 'exact' || res.manual === 'ok');
      return `<article class="card pad comp-card">
        <div class="spread"><span class="pill">#${i + 1} من ${chItems.length}${chDone ? ` · م${t.lecture} س${t.slideRef}` : ''}</span></div>
        <p class="comp-q" dir="ltr" lang="en">${esc(t.definition)}</p>
        <input type="text" dir="ltr" class="comp-input${res ? (ok ? ' ok' : ' bad') : ''}" data-chwrite="${t.id}" value="${esc(val)}" ${chDone ? 'disabled' : ''} placeholder="Write the scientific term...">
        ${res ? `<div class="feedback ${ok ? 'yes' : res.status === 'close' ? 'warn-box' : 'no'}">
          <p><b>${esc(res.message)}</b></p>
          <p dir="ltr">Correct: <strong>${esc(t.answer)}</strong> — <bdi dir="rtl">${esc(t.meaningAr)}</bdi></p>
          ${res.selfReview && !res.manual ? `<div class="inline">${b(`chSelf:${t.id}:ok`, 'اعتبرها صح ✓', 'check', 'outline sm-btn')}${b(`chSelf:${t.id}:bad`, 'اعتبرها غلط ✕', 'cross', 'outline sm-btn')}</div>` : ''}
        </div>` : ''}
      </article>`;
    }).join('')}</div>` +
    (!chDone && chItems.length ? `<div class="spread" style="margin-top:16px">${b('chSubmit', 'تصحيح التحدي وعرض النتيجة', 'check', 'primary')}${b('chStart', 'تغيير الأسئلة', 'shuffle', 'outline')}</div>` : '');
  } else if (compMode === 'tests') {
    body = `<div class="examgrid">${SCIENTIFIC_MIXED_TESTS.map(mt => {
      const fid = 'termsTest' + mt.form;
      const st = getFormStats(fid);
      return `<section class="card pad"><div class="spread"><span class="src-badge is-orig">10 تعريفات · ص ${mt.page}</span>${st.attempts ? `<span class="muted">الأفضل ${st.best}%</span>` : ''}</div><h2 style="margin:10px 0 6px">${mt.arTitle}</h2><p class="muted">صياغة بديلة لعشرة مصطلحات من أهم محاضرات المنهج مع الشرح العربي (مربوطة بـ termId).</p><div class="inline" style="margin-top:14px">${b(`openFinal:${fid}:exam`, 'ابدأ وضع الامتحان', 'clock', 'primary')}${b(`openFinal:${fid}:practice`, 'وضع التدريب', 'book', 'outline')}</div></section>`;
    }).join('')}</div>`;
  } else if (compMode === 'traditional') {
    body = renderTraditionalComp();
  }

  return pageTitle('أكمل والمصطلحات العلمية', `360 مصطلحاً علمياً في 36 مجموعة (أهم 50 + CORE 90) + اختبارين مختلطين + 312 سؤال أكمل تقليدي. حفظت ${ts.memorized} / 360 مصطلحاً.`, 'pen') +
    `<div class="card pad comp-toolbar">
      <div class="comp-tabs">
        ${[
          ['study', 'المصطلحات العلمية (360)'],
          ['first50', 'أهم 50 تعريف'],
          ['core90', 'أهم 10/محاضرة (90)'],
          ['write', 'تدريب على الكتابة'],
          ['flash', 'Flashcards'],
          ['challenge', 'تحدي الـ10'],
          ['tests', 'اختبارات التعريفات'],
          ['mistakes', `أخطائي (${ts.wrongTerms + ts.difficult})`],
          ['traditional', 'أكمل التقليدي (312)']
        ].map(([m, label]) => b('compMode:' + m, label, '', compMode === m ? 'tab current' : 'tab')).join('')}
      </div>
    </div>` + body;
}

/* ---------------- Smart Revision & Progress Hub ---------------- */
let revTab = 'mistakes';
function revisionPage() {
  const st = getMasteryStats();
  const ts = st.termStats;
  const mistIds = wrong();
  const mistTermIds = SCIENTIFIC_TERMS.filter(t => state.termAttempts[t.id]?.last === 'bad').map(t => t.id);
  const savedIds = state.saved.filter(id => db[id]);
  const savedTopics = state.saved.filter(id => id[0] === 't').map(id => topics[+id.slice(1)]);
  const diffIds = NS_STATS.uniqueIds.filter(id => state.qDiff[id] === 'difficult' || state.compStatus[id] === 'difficult' || state.termStatus[id] === 'difficult');
  const mastIds = NS_STATS.uniqueIds.filter(id => state.qDiff[id] === 'mastered' || ['known', 'memorized'].includes(state.compStatus[id]) || ['known', 'memorized'].includes(state.termStatus[id]));
  const unansIds = NS_STATS.uniqueIds.filter(id => {
    const q = db[id]; if (!q) return false;
    return q.type === 'scientific_term' ? !state.termAttempts[id] : q.type === 'complete' ? !state.compAttempts[id] : !has(state.answers, id);
  });
  const weakLecs = Object.entries(st.lecStat).filter(([, s]) => s.att >= 2 && (s.ok / s.att) < 0.7).map(([l]) => +l);
  const weakIds = weakLecs.length ? NS_STATS.uniqueIds.filter(id => weakLecs.includes(db[id]?.l)) : [];
  const smartPool = mix([...new Set([...mistIds, ...diffIds, ...weakIds])]).filter(id => db[id] && !['complete','scientific_term'].includes(db[id].type)).slice(0, 20);

  const activeIds = revTab === 'mistakes' ? [...mistIds, ...mistTermIds] : revTab === 'saved' ? savedIds : revTab === 'difficult' ? diffIds : revTab === 'mastered' ? mastIds : revTab === 'weak' ? weakIds : unansIds.slice(0, 40);
  let listHtml = '';
  if (revTab === 'saved' && savedTopics.length) listHtml += savedTopics.map(t => lessonRow(t)).join('');
  if (activeIds.length) {
    listHtml += `<div class="spread call"><strong>${revTab === 'unanswered' ? unansIds.length : activeIds.length} سؤال</strong>${activeIds.some(id => db[id] && !['complete','scientific_term'].includes(db[id].type)) ? b('revStart:' + revTab, 'ابدأ تدريب MCQ/T&F', 'pen', 'primary') : ''}</div>` +
      activeIds.slice(0, 40).map(id => {
        const q = db[id]; if (!q) return '';
        if (q.type === 'scientific_term') return b('compMode:mistakes', `<span><small>مصطلح علمي · م${q.l}</small><bdi dir="ltr">${esc(q.definition)}</bdi></span>${icon('book', 17)}`, '', 'qrow');
        if (q.type === 'complete') return b('compMode:traditional', `<span><small>أكمل · م${q.l}</small><bdi dir="ltr">${esc(q.q)}</bdi></span>${icon('pen', 17)}`, '', 'qrow');
        return qRow(id, 'solo');
      }).join('');
  } else if (!savedTopics.length) {
    listHtml = `<div class="empty">${icon('check', 38)}<h2>مفيش عناصر في القسم ده حالياً</h2>${b('compMode:first50', 'راجع أهم 50 تعريف', 'lamp', 'outline')}</div>`;
  }

  return pageTitle('المراجعة الذكية والتقدّم', 'متابعة شاملة لبنك الأسئلة الموحّد، المصطلحات العلمية الـ360، نقاط الضعف، والأخطاء.', 'retry') +
    `<section class="card pad">
      <div class="dash-stats">
        <div class="dstat"><strong>${st.uniqueTotal}</strong><span>إجمالي الأسئلة الفريدة</span></div>
        <div class="dstat"><strong>${ts.memorized}/${ts.total}</strong><span>مصطلحات محفوظة</span></div>
        <div class="dstat"><strong>${st.acc}%</strong><span>الدقة الكلية</span></div>
        <div class="dstat"><strong>${st.compMastered}/312</strong><span>إتقان أكمل التقليدي</span></div>
        <div class="dstat"><strong>${getDailyCount()}</strong><span>مراجعة اليوم</span></div>
      </div>
      <div class="inline" style="margin-top:14px">
        ${smartPool.length ? b('startSmartRev', `جلسة مراجعة ذكية (${smartPool.length} سؤال)`, 'shuffle', 'primary') : ''}
        ${b('compMode:first50', 'أهم 50 تعريف', 'lamp', 'outline')}
        ${b('compMode:challenge', 'تحدي الـ10 تعريفات', 'target', 'outline')}
      </div>
      <details style="margin-top:14px"><summary>التقدّم حسب المحاضرة (1–9)</summary>
        <div class="breakdown">${Object.entries(st.lecStat).map(([l, s]) => `<div class="spread"><span>م${l} · ${lectures[l]} ${+l >= 5 ? '⭐' : ''}</span><span>${s.att}/${s.total} (${s.att ? Math.round(s.ok / s.att * 100) : 0}% دقة) · مصطلحات ${ts.byLec[l].mem}/${ts.byLec[l].total}</span></div>`).join('')}</div>
      </details>
    </section>
    <section class="card pad block">
      <div class="comp-tabs" style="margin-bottom:14px">
        ${[['mistakes', `أخطائي (${mistIds.length + mistTermIds.length})`], ['saved', `المحفوظات (${savedIds.length + savedTopics.length})`], ['weak', `نقاط الضعف (${weakLecs.length})`], ['difficult', `الصعبة (${diffIds.length})`], ['mastered', `المتقنة (${mastIds.length})`], ['unanswered', `غير المحلولة (${unansIds.length})`]].map(([k, lbl]) => b('revTab:' + k, lbl, '', revTab === k ? 'tab current' : 'tab')).join('')}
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

/* ---------------- Event Router ---------------- */
function handleEnhanced(cmd) {
  const parts = cmd.split(':');
  const a = parts[0], v = parts[1], z = parts[2], w = parts[3];

  if (a === 'nav' && v === 'exam') { page = 'finals'; railOpen = false; drop(); render('top'); return true; }
  if (a === 'openFinal') {
    state.finalExam = buildFinalExamRun(v, z || 'exam');
    setLastActivity('final', state.finalExam.title, 'finalResume');
    page = 'finalSit'; persist(); render('top'); return true;
  }
  if (a === 'startMockFinal' || a === 'startMockPractice') {
    const minsEl = document.getElementById('fc-mins'), w59El = document.getElementById('fc-w59'), wmEl = document.getElementById('fc-wm');
    if (minsEl) state.finalSettings.mins = Math.max(15, Math.min(180, +minsEl.value || 90));
    if (w59El) state.finalSettings.w59 = Math.max(0, Math.min(100, +w59El.value || 70));
    if (wmEl) state.finalSettings.writtenMarks = Math.max(5, Math.min(50, +wmEl.value || 10));
    state.finalExam = buildFinalExamRun('mockFinal', a === 'startMockPractice' ? 'practice' : 'exam');
    setLastActivity('final', state.finalExam.title, 'finalResume');
    page = 'finalSit'; persist(); render('top'); return true;
  }
  if (a === 'finalResume') { page = state.finalExam ? 'finalSit' : 'finals'; render('top'); return true; }
  if (a === 'discardFinal') { state.finalExam = null; persist(); page = 'finals'; render('top'); return true; }
  if (a === 'fPart') { if (state.finalExam) { state.finalExam.activePart = v; persist(); render('top'); } return true; }
  if (a === 'fFlag') { if (state.finalExam) { state.finalExam.flags[v] = !state.finalExam.flags[v]; persist(); render(); } return true; }
  if (a === 'fAns') {
    const run = state.finalExam; if (!run) return true;
    (v === 'tf' ? run.tfMarks : run.mcqMarks)[z] = +w;
    persist(); render(); return true;
  }
  if (a === 'fCheckOne') {
    const run = state.finalExam; if (!run) return true;
    const q = run.complete.find(x => x.id === v); if (!q) return true;
    run.compResults[v] = checkTermAnswer(run.compInputs[v] || '', q);
    persist(); render(); return true;
  }
  if (a === 'fSelfReview') {
    const run = state.finalExam; if (!run || !run.compResults[v]) return true;
    run.compResults[v].manual = z; persist(); render(); return true;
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
    const doneCount = Object.keys(run.mcqMarks).length + Object.keys(run.tfMarks).length + run.complete.filter(q => (run.compInputs[q.id] || '').trim().length > 0).length;
    const missing = totalQ - doneCount;
    modal('تسليم الامتحان؟', `<p>${missing ? `لسه فيه <b>${missing}</b> سؤال من غير إجابة — هيتحسبوا غلط لو سلّمت دلوقتي.` : 'ممتاز، حلّيت كل الأسئلة! بعد التسليم هتظهر النتيجة والتصحيح.'}</p><div class="actions">${b('close', 'مراجعة الإجابات', '', 'outline')}${b('fConfirmSubmit', 'سلّم واعرض النتيجة', 'check', 'primary')}</div>`);
    return true;
  }
  if (a === 'fConfirmSubmit') { submitFinalExam(false); return true; }
  if (a === 'openFinalHist') { activeFinalReview = state.finalHistory[+v]; page = 'finalResult'; render('top'); return true; }
  if (a === 'viewFinalHistById') { const f = state.finalHistory.find(r => r.formId === v); if (f) { activeFinalReview = f; page = 'finalResult'; render('top'); } return true; }
  if (a === 'retryFinalWrong') {
    if (!activeFinalReview) return true;
    const r = activeFinalReview;
    const wrongIds = [...r.mcq.filter(q => r.mcqMarks[q.id] !== q.a).map(q => q.id), ...r.tf.filter(q => r.tfMarks[q.id] !== q.a).map(q => q.id)];
    if (wrongIds.length) { start(wrongIds, 'rev', 'أخطاء الامتحان النهائي'); return true; }
    const wrongTerms = r.complete.filter(q => { const cr = r.compResults[q.id]; return !cr || (cr.status !== 'exact' && cr.manual !== 'ok'); });
    if (wrongTerms.length) {
      chItems = wrongTerms.map(q => db[q.termId] || q); chDraft = {}; chRes = {}; chDone = false;
      compMode = 'challenge'; page = 'comp'; render('top'); return true;
    }
    toast('مفيش أخطاء للمراجعة! ✓'); return true;
  }

  // Scientific Terms & Completion actions
  if (a === 'compLast5') { compMode = 'study'; termLec = 'all'; termGroup = 'all'; termPrio = 'last5'; termShuffled = null; page = 'comp'; render('top'); return true; }
  if (a === 'compMode') {
    compMode = v; termFlashAt = 0; termFlashFlip = false;
    if (v === 'challenge' && !chItems.length) chItems = buildChallenge(chScope);
    setLastActivity('comp', 'المصطلحات العلمية (' + v + ')', 'compMode:' + v);
    page = 'comp'; render('top'); return true;
  }
  if (a === 'tReveal') { termReveal[v] = !termReveal[v]; render(); return true; }
  if (a === 'tRevealAll') {
    const items = getTermList();
    const anyHidden = items.some(x => !termReveal[x.id]);
    items.forEach(x => termReveal[x.id] = anyHidden);
    render(); return true;
  }
  if (a === 'tShuffle') {
    termShuffled = termShuffled ? null : mix(SCIENTIFIC_TERMS.map(t => t.id));
    render(); return true;
  }
  if (a === 'tMark') {
    state.termStatus[v] = z;
    state.termLast = { id: v, at: Date.now() };
    if (['known', 'memorized'].includes(z)) bumpDailyRev();
    persist(); render(); return true;
  }
  if (a === 'tCheck') {
    const t = SCIENTIFIC_TERMS.find(x => x.id === v); if (!t) return true;
    const res = checkTermAnswer(termWriteDraft[v] || '', t);
    termWriteRes[v] = res;
    if (res.status === 'exact') {
      state.termAttempts[v] = { right: (state.termAttempts[v]?.right || 0) + 1, wrong: state.termAttempts[v]?.wrong || 0, last: 'ok' };
      state.termStatus[v] = 'known';
    } else if (res.status === 'wrong') {
      state.termAttempts[v] = { right: state.termAttempts[v]?.right || 0, wrong: (state.termAttempts[v]?.wrong || 0) + 1, last: 'bad' };
    }
    bumpDailyRev(); persist(); render(); return true;
  }
  if (a === 'tSelf') {
    if (!termWriteRes[v]) return true;
    termWriteRes[v].manual = z;
    state.termAttempts[v] = { right: (state.termAttempts[v]?.right || 0) + (z === 'ok' ? 1 : 0), wrong: (state.termAttempts[v]?.wrong || 0) + (z === 'bad' ? 1 : 0), last: z };
    if (z === 'ok') state.termStatus[v] = 'known';
    persist(); render(); return true;
  }
  if (a === 'flashDir') { state.flashDir = v; termFlashFlip = false; persist(); render(); return true; }
  if (a === 'tFlashFlip') { termFlashFlip = !termFlashFlip; render(); return true; }
  if (a === 'tFlashNav') {
    const len = Math.max(1, getTermList('study').length);
    termFlashAt = (termFlashAt + (+v) + len) % len;
    termFlashFlip = false; render(); return true;
  }
  if (a === 'tFlashRand') { termFlashAt = Math.floor(Math.random() * Math.max(1, getTermList('study').length)); termFlashFlip = false; render(); return true; }

  // 10-Question Challenge
  if (a === 'chStart') { chItems = buildChallenge(chScope); chDraft = {}; chRes = {}; chDone = false; render('top'); return true; }
  if (a === 'chSubmit') {
    let ok = 0;
    chItems.forEach(t => {
      const r = checkTermAnswer(chDraft[t.id] || '', t);
      chRes[t.id] = r;
      const isOk = r.status === 'exact';
      if (isOk) { ok++; state.termStatus[t.id] = 'known'; }
      state.termAttempts[t.id] = { right: (state.termAttempts[t.id]?.right || 0) + (isOk ? 1 : 0), wrong: (state.termAttempts[t.id]?.wrong || 0) + (r.status === 'wrong' ? 1 : 0), last: isOk ? 'ok' : r.status === 'close' ? 'pending' : 'bad' };
      bumpDailyRev();
    });
    chDone = true;
    if (!state.challengeBest || ok > state.challengeBest.score) state.challengeBest = { score: ok, total: chItems.length, date: Date.now() };
    persist(); render('top'); return true;
  }
  if (a === 'chSelf') {
    if (!chRes[v]) return true;
    chRes[v].manual = z;
    let ok = 0; chItems.forEach(t => { const r = chRes[t.id]; if (r && (r.status === 'exact' || r.manual === 'ok')) ok++; });
    if (!state.challengeBest || ok > state.challengeBest.score) state.challengeBest = { score: ok, total: chItems.length, date: Date.now() };
    persist(); render(); return true;
  }

  // Legacy Traditional 312 Fill-in-the-Blank actions
  if (a === 'tradMode') { tradMode = v; render(); return true; }
  if (a === 'tradRev') { tradReveal[v] = !tradReveal[v]; render(); return true; }
  if (a === 'cMark') { state.compStatus[v] = z; if (['known', 'memorized'].includes(z)) bumpDailyRev(); persist(); render(); return true; }

  // Revision hub actions
  if (a === 'revTab') { revTab = v; render(); return true; }
  if (a === 'revStart') {
    let ids = [];
    if (v === 'mistakes') ids = wrong();
    else if (v === 'saved') ids = state.saved.filter(id => db[id] && !['complete','scientific_term'].includes(db[id].type));
    else if (v === 'difficult') ids = NS_STATS.uniqueIds.filter(id => state.qDiff[id] === 'difficult' && db[id] && !['complete','scientific_term'].includes(db[id].type));
    else if (v === 'mastered') ids = NS_STATS.uniqueIds.filter(id => state.qDiff[id] === 'mastered' && db[id] && !['complete','scientific_term'].includes(db[id].type));
    else if (v === 'unanswered') ids = NS_STATS.uniqueIds.filter(id => db[id] && !['complete','scientific_term'].includes(db[id].type) && !has(state.answers, id)).slice(0, 30);
    else if (v === 'weak') {
      const st = getMasteryStats();
      const weakLecs = Object.entries(st.lecStat).filter(([, s]) => s.att >= 2 && (s.ok / s.att) < 0.7).map(([l]) => +l);
      ids = mix(NS_STATS.uniqueIds.filter(id => weakLecs.includes(db[id]?.l) && !['complete','scientific_term'].includes(db[id]?.type))).slice(0, 20);
    }
    if (ids.length) start(ids, 'rev', 'جلسة مراجعة');
    return true;
  }
  if (a === 'startSmartRev') {
    const st = getMasteryStats();
    const weakLecs = Object.entries(st.lecStat).filter(([, s]) => s.att >= 2 && (s.ok / s.att) < 0.7).map(([l]) => +l);
    const pool = [...new Set([...wrong(), ...NS_STATS.uniqueIds.filter(id => state.qDiff[id] === 'difficult' && !['complete','scientific_term'].includes(db[id]?.type)), ...NS_STATS.uniqueIds.filter(id => weakLecs.includes(db[id]?.l) && !['complete','scientific_term'].includes(db[id]?.type))])];
    if (pool.length) start(mix(pool).slice(0, 20), 'rev', 'جلسة المراجعة الذكية');
    return true;
  }
  if (a === 'toggleDiff') {
    state.qDiff[v] = state.qDiff[v] === z ? null : z;
    persist(); render(); toast(state.qDiff[v] === 'difficult' ? 'تم التعليم كسؤال صعب' : state.qDiff[v] === 'mastered' ? 'تم التعليم كمتقن ✓' : 'تم الإزالة');
    return true;
  }

  return false;
}

document.addEventListener('input', e => {
  const el = e.target;
  if (el.dataset?.fcomp && state.finalExam) { state.finalExam.compInputs[el.dataset.fcomp] = el.value; persist(); }
  if (el.dataset?.twrite) termWriteDraft[el.dataset.twrite] = el.value;
  if (el.dataset?.chwrite) chDraft[el.dataset.chwrite] = el.value;
  if (el.id === 'termSearch') { termSearch = el.value; const list = document.querySelector('.comp-list'); if (list) { /* soft update on next render? skip stealing focus! */ } }
});
document.addEventListener('keydown', e => {
  if (e.target.id === 'termSearch' && e.key === 'Enter') render();
});
document.addEventListener('change', e => {
  const { id, value } = e.target;
  if (id === 'termLec') { termLec = value; termGroup = 'all'; termFlashAt = 0; termFlashFlip = false; render(); }
  if (id === 'termGroup') { termGroup = value; termFlashAt = 0; termFlashFlip = false; render(); }
  if (id === 'termPrio') { termPrio = value; termFlashAt = 0; termFlashFlip = false; render(); }
  if (id === 'termStatusF') { termStatusF = value; termFlashAt = 0; termFlashFlip = false; render(); }
  if (id === 'chScope') { chScope = value; chItems = buildChallenge(chScope); chDraft = {}; chRes = {}; chDone = false; render(); }
  if (id === 'tradLec') { tradLec = value; render(); }
  if (id === 'termSearch') { termSearch = value; render(); }
});

/* ---------------- Boot Unified Bank & First Render ---------------- */
initUnifiedBank();
if (state.finalExam && !state.exam) page = 'finalSit';
render();

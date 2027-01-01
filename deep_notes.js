'use strict';
const DEEP_NOTES = {};

/* ================= LECTURE 1 (Lessons 0–5) ================= */
Object.assign(DEEP_NOTES, {
0: `
<p>قبل ما ندخل في التشفير والهاش والـ Firewalls، د. حسام بيبدأ بأهم سؤال في الكورس كله: <strong>يعني إيه أصلاً أمن معلومات وشبكات؟</strong> المحاضرة دي مبنية على <strong>Chapter 1</strong> من كتاب <bdi dir="ltr">Network Security Essentials: Applications and Standards</bdi> لـ <strong>William Stallings</strong> <button type="button" data-go="slide:1:1" class="sref">سلايد 1</button> <button type="button" data-go="slide:1:2" class="sref">سلايد 2</button>.</p>

<h4>1. ليه احتجنا أمن الكمبيوتر والشبكات؟ <button type="button" data-go="slide:1:4" class="sref">سلايد 4</button> <button type="button" data-go="slide:1:5" class="sref">سلايد 5</button></h4>
<p>فكّر فيها ببساطة: <code dir="ltr">Security</code> معناها درجة الحماية أو المقاومة ضد أي ضرر ممكن يطول أي أصل مهم (<code dir="ltr">valuable/vulnerable asset</code>) زي شخص، مكان، مؤسسة، أو بيانات. زمان قبل الكمبيوتر، حماية الملفات كانت <strong>يدوية/مادية وإدارية</strong> (أقفال، خزنة حديد، أوراق سرية). حصلت نقلة تانية لما البيانات بقت مخزنة جوه أجهزة كمبيوتر: ظهر الاحتياج لـ <strong>أدوات آلية (automated tools)</strong> تحمي الملفات جوه الجهاز. والنقلة التالتة والأخطر هي انتشار <strong>الأنظمة الموزعة (distributed systems)</strong> والشبكات والإنترنت — البيانات مبقتش قاعدة في جهاز واحد، بقت بتسافر عبر كابلات وهواء بين أجهزة وطرفيات، ومن هنا ظهر الاحتياج الحقيقي لـ <strong>أمن الشبكات</strong>.</p>

<h4>2. التعريف الرسمي: Computer Security vs Network Security <button type="button" data-go="slide:1:6" class="sref">سلايد 6</button></h4>
<div class="deep-box">
  <p><strong>• Computer Security (تعريف NIST):</strong> حماية نظام المعلومات الآلي عشان نحافظ على تلات أهداف أساسية لموارد النظام: <strong>السلامة (Integrity)</strong> و<strong>الإتاحة (Availability)</strong> و<strong>السرية (Confidentiality)</strong>.</p>
  <p><strong>• Network and Internet Security (تعريف Stallings):</strong> كل الإجراءات اللي هدفها <strong>ردع (deter)</strong>، <strong>منع (prevent)</strong>، <strong>اكتشاف (detect)</strong>، و<strong>تصحيح (correct)</strong> أي اختراق أمني بيحصل أثناء <strong>نقل المعلومات (transmission of information)</strong>.</p>
</div>
<div class="deep-box deep-warn"><strong>ملاحظة على نص السلايد (6):</strong> في السلايد مكتوب كلمة <code dir="ltr">congeniality</code> — ده خطأ مطبعي شهير في بعض النسخ، والمقصود الصحيح هو <strong><code dir="ltr">confidentiality</code> (السرية)</strong>.</div>

<h4>3. مثلث CIA Triad وتفاصيله الدقيقة <button type="button" data-go="slide:1:7" class="sref">سلايد 7</button> <button type="button" data-go="slide:1:8" class="sref">سلايد 8</button></h4>
<p>السلايد ما اكتفتش بتعريف سطحـي، ده قسّمت كل ضلع في المثلث لتفصيلتين مهمين جداً في الامتحانات:</p>
<ul>
  <li><strong>Confidentiality (السرية والخصوصية):</strong> بتضم حاجتين:
    <br>– <code dir="ltr">Data Confidentiality</code>: ضمان إن المعلومات السرية ما تتكشفش ولا تبقى متاحة لحد مش مصرح له.
    <br>– <code dir="ltr">Privacy</code>: حق الأفراد إنهم يتحكموا أو يؤثروا في: <em>إيه البيانات اللي بتتجمع عنهم؟</em> و<em>تتخزن عند مين؟</em> و<em>لمين تتكشف؟</em></li>
  <li><strong>Integrity (السلامة):</strong> بتضم حاجتين برضه:
    <br>– <code dir="ltr">Data Integrity</code>: إن البيانات والبرامج تتعدل بس بطريقة محددة ومصرّح بيها.
    <br>– <code dir="ltr">System Integrity</code>: إن النظام يؤدي وظيفته المطلوبة من غير أي تلاعب متعمد (<code dir="ltr">deliberate</code>) أو غير مقصود (<code dir="ltr">inadvertent</code>).</li>
  <li><strong>Availability (الإتاحة):</strong> إن النظام يشتغل بسرعة وفي وقته (<code dir="ltr">promptly</code>) وما يتمش حجب الخدمة عن المستخدمين المصرّح لهم.</li>
</ul>

<h4>4. المفهومين الإضافيين (المكمّلين للـ CIA) <button type="button" data-go="slide:1:9" class="sref">سلايد 9</button></h4>
<ul>
  <li><strong>Authenticity (إثبات الهوية / الأصالة):</strong> إننا نتأكد إن المستخدم هو فعلاً الشخص اللي بيقول إنه هو، وإن كل مُدخل (<code dir="ltr">input</code>) واصل للنظام جاي من <strong>مصدر موثوق (trusted source)</strong>.</li>
  <li><strong>Accountability (المساءلة):</strong> إن كل فعل يعمله أي كيان جوه النظام نقدر <strong>نتتبعه ونربطه بيه هو بشكل فريد (traced uniquely)</strong> — عشان محدش يقدر يعمل كارثة وينكر، وعشان يبقى فيه سجلات (logs) تحاسب اللي غلط.</li>
</ul>
`,

1: `
<p>الجزء ده هو اللي بيعلّمك إزاي تفكّر في أي سيناريو امتحان وتحدد بالظبط انهي هدف أمني اتكسر! الدكتور بيجيب أمثلة عملية من البنك والمستشفى وبعدين تمرين <code dir="ltr">Group Exercise</code> مهم جداً جداً <button type="button" data-go="slide:1:10" class="sref">سلايد 10</button> <button type="button" data-go="slide:1:13" class="sref">سلايد 13</button>.</p>

<h4>1. تطبيق CIA على البنك (Bank) <button type="button" data-go="slide:1:10" class="sref">سلايد 10</button></h4>
<ul>
  <li><strong>Confidentiality:</strong> موظف البنك ما يطلعش بيانات حساب عميل لعميل تاني.</li>
  <li><strong>Integrity:</strong> موظف البنك ما يعدّلش رصيد عميل بطريقة غير مشروعة.</li>
  <li><strong>Availability:</strong> النظام لازم يكون شغال ومتاح وقت ما العملاء بيحاولوا يشتروا بالكارت.</li>
</ul>

<h4>2. تطبيق CIA على الرعاية الصحية (Healthcare) <button type="button" data-go="slide:1:11" class="sref">سلايد 11</button></h4>
<ul>
  <li><strong>Confidentiality:</strong> الدكاترة ما يكشفوش السجل الطبي للمريض من غير موافقته (<code dir="ltr">without consent</code>).</li>
  <li><strong>Integrity:</strong> السجلات الطبية ما تتعدلش أو تتمسح بشكل غير قانوني (تخيل خطورة تغيير فصيلة دم مريض أو جرعة دواء!).</li>
  <li><strong>Availability:</strong> لازم السجل الطبي يبقى متاح فوراً في حالات الطوارئ (<code dir="ltr">emergencies</code>).</li>
</ul>

<h4>3. حل تمرين المجموعة الرسمي (Group Exercise) <button type="button" data-go="slide:1:12" class="sref">سلايد 12</button> <button type="button" data-go="slide:1:13" class="sref">سلايد 13</button></h4>
<div class="compare">
  <table>
    <thead><tr><th>الموقف في السلايد</th><th>الانتهاك حسب حل الدكتور</th><th>ليه اخترنا كده؟</th></tr></thead>
    <tbody>
      <tr><td>أيمن نسخ واجب سيد (<code dir="ltr">Ayman copies Sayed's homework</code>)</td><td><strong>Confidentiality</strong></td><td>اطّلع على معلومة خاصة/غير مصرح له بيها بدون ما يعدل فيها.</td></tr>
      <tr><td>هيثم وقّع نظام فادي (<code dir="ltr">Hayham crashes Fady's system</code>)</td><td><strong>Availability</strong></td><td>منع النظام من إنه يشتغل ويخدم صاحبه.</td></tr>
      <tr><td>تامر زوّر توقيع سالم على عقد (<code dir="ltr">forges signature</code>)</td><td><strong>Integrity (integrity of origin)</strong></td><td>المستند باين كأنه جاي من سالم لكنه في الحقيقة من تامر — تزوير أصل المعلومة!</td></tr>
      <tr><td>طارق حجز دومين <code dir="ltr">AddisonWesley.com</code> ورفض يبيعه للدار</td><td><strong>Availability</strong></td><td>منع الدار المصرّح ليها/المعنية من إنها تستخدم الدومين بتاعها.</td></tr>
      <tr><td>جمال زيّف IP عمرو (<code dir="ltr">spoofs IP address</code>)</td><td><strong>Integrity (integrity of origin)</strong></td><td>الرسائل باينة كأنها طالعة من جهاز عمرو لكنها في الحقيقة من جمال!</td></tr>
    </tbody>
  </table>
</div>
<div class="deep-box deep-warn"><strong>تريكة امتحان خطيرة:</strong> الطلبة كتير لما تشوف <em>"زوّر توقيع"</em> أو <em>"زيّف IP"</em> بتقول <code dir="ltr">Authenticity</code> فوراً وتنسى إن حل السلايد الرسمي (سلايد 13) بيصنّف الاتنين تحديداً على إنهم <strong><code dir="ltr">Integrity of origin</code></strong>! احفظ الصياغة دي بالنص.</div>
`,

2: `
<p>هنا بنبني القاموس الرسمي لمادة أمن الشبكات حسب معمارية <strong><code dir="ltr">OSI Security Architecture</code></strong> (المعروفة بـ <strong><code dir="ltr">X.800</code></strong>) ومعيار المصطلحات <strong><code dir="ltr">RFC 4949</code></strong> <button type="button" data-go="slide:1:14" class="sref">سلايد 14</button> <button type="button" data-go="slide:1:15" class="sref">سلايد 15</button>.</p>

<h4>1. الفرق بين Attack و Mechanism و Service <button type="button" data-go="slide:1:14" class="sref">سلايد 14</button></h4>
<div class="deep-box">
  <p><strong>• Security Attack (الهجوم):</strong> أي تصرف بيهدد أو بيخترق أمن معلومات تملكها المؤسسة (المشكلة).</p>
  <p><strong>• Security Mechanism (الآلية/الأداة):</strong> عملية أو جهاز مصمم عشان <strong>يكتشف (detect)</strong> أو <strong>يمنع (prevent)</strong> أو <strong>يتعافى (recover)</strong> من هجوم أمني (الأداة زي التشفير أو التوقيع الرقمي).</p>
  <p><strong>• Security Service (الخدمة):</strong> خدمة معالجة أو اتصال بتعزّز أمن الأنظمة ونقل المعلومات — هدفها التصدّي للهجمات، وبتستخدم <strong>آلية واحدة أو أكتر</strong> عشان تقدم الخدمة (زي خدمة السرية اللي بتتحقق بآلية التشفير).</p>
</div>
<p>وسلايد 15 بتشير لجدول <strong>Table 1.1</strong> من RFC 4949 اللي بيفرق بين <em>Threat</em> (خطر محتمل) و<em>Attack</em> (استغلال فعلي للخطر).</p>

<h4>2. التقسيم الأشهر: Passive vs Active Attacks <button type="button" data-go="slide:1:16" class="sref">سلايد 16</button></h4>
<p>المعيارين <code dir="ltr">X.800</code> و<code dir="ltr">RFC 4949</code> بيقسموا الهجمات لنوعين كبار:</p>
<ul>
  <li><strong>Passive Attack (الهجوم السلبي):</strong> المهاجم بيحاول <strong>يتعلّم أو يستفيد</strong> من المعلومات اللي ماشية على الشبكة، لكن <strong>ما بيغيّرش حاجة ومش بيأثر على موارد النظام</strong> (<code dir="ltr">does not affect system resources</code>). تخيله زي واحد بيسمع مكالمتك من على ودن التليفون: إنت مش هتلاحظ إنه موجود!</li>
  <li><strong>Active Attack (الهجوم النشط):</strong> المهاجم بيحاول <strong>يعدّل في موارد النظام أو يأثر على تشغيلها</strong> — ده هتتعلم تفاصيله في الدرس اللي جاي.</li>
</ul>

<h4>3. نوعا الهجمات السلبية (Passive Attacks) <button type="button" data-go="slide:1:17" class="sref">سلايد 17</button> <button type="button" data-go="slide:1:18" class="sref">سلايد 18</button> <button type="button" data-go="slide:1:19" class="sref">سلايد 19</button></h4>
<ol>
  <li><strong>Release / Disclosure of Message Contents (كشف محتوى الرسالة):</strong> زي التنصت على مكالمة، أو قراءة إيميل أو ملف حساس ماشي في الشبكة من غير تشفير.</li>
  <li><strong>Traffic Analysis (تحليل حركة الاتصال):</strong> طب افرض الرسالة <strong>متشفرة</strong> والمهاجم مش قادر يقرأها؟ برضه يقدر يراقب <strong>النمط (pattern)</strong>: مين بيكلم مين؟ امتى؟ عدد الرسائل وطولها كام؟ المعلومات دي لوحدها ممكن تكشف طبيعة الاتصال (مثلاً: اتصال مفاجئ ومكثف بين قيادتين عسكريتين!).</li>
</ol>
<div class="deep-box"><strong>الخلاصة للامتحان:</strong> الهجوم السلبي <strong>صعب اكتشافه (hard to detect)</strong> لأنه ما بيسيبش أثر، لكن <strong>سهل منعه (easy to prevent)</strong> عن طريق التشفير (<code dir="ltr">encryption</code>) و<code dir="ltr">traffic padding</code>!</div>
`,

3: `
<p>عكس الهجوم السلبي اللي بيتفرج في صمت، <strong>الهجوم النشط (<code dir="ltr">Active Attack</code>)</strong> بيتدخل فعلياً: يا إما بيعدّل في تيار البيانات (<code dir="ltr">modification of data stream</code>) يا إما بيخلق تيار بيانات مزيف (<code dir="ltr">creation of a false stream</code>) <button type="button" data-go="slide:1:20" class="sref">سلايد 20</button>.</p>

<h4>1. ليه الهجمات النشطة صعب منعها بالكامل؟ <button type="button" data-go="slide:1:20" class="sref">سلايد 20</button></h4>
<p>لإن الثغرات الفيزيائية والبرمجية وفي الشبكات كتيرة ومتنوعة جداً. علشان كده الهدف الأساسي قصاد الهجوم النشط مش المنع المطلق، بل <strong>الاكتشاف والتعافي (<code dir="ltr">detect and recover</code>)</strong> من أي تعطيل أو تأخير يسببه الهجوم.</p>

<h4>2. الأنواع الأربعة للهجمات النشطة <button type="button" data-go="slide:1:21" class="sref">سلايد 21</button> <button type="button" data-go="slide:1:22" class="sref">سلايد 22</button> <button type="button" data-go="slide:1:23" class="sref">سلايد 23</button> <button type="button" data-go="slide:1:24" class="sref">سلايد 24</button></h4>
<div class="compare">
  <table>
    <thead><tr><th>النوع</th><th>إيه اللي بيحصل بالظبط؟</th><th>تشبيه سريع</th></tr></thead>
    <tbody>
      <tr><td><strong>Masquerade</strong> (انتحال)</td><td>كيان يتظاهر إنه كيان تاني، وغالباً بيصاحبه نوع تاني من الهجمات النشطة (مثلاً يدخل ببيانات حد تاني ثم يعدّل).</td><td>حرامي لبس لبس مهندس الصيانة ودخل الشركة.</td></tr>
      <tr><td><strong>Replay</strong> (إعادة الإرسال)</td><td>يلتقط رسالة سليمة بشكل سلبي الأول، وبعدين <strong>يعيد إرسالها</strong> عشان يعمل أثر غير مصرّح به (مش بيعدل محتواها!).</td><td>تسجل رسالة تحويل مبلغ وتبعتها تاني فيتخصم مرتين!</td></tr>
      <tr><td><strong>Modification of messages</strong></td><td>يغيّر جزء من رسالة شرعية، أو <strong>يأخرها (delayed)</strong>، أو <strong>يعيد ترتيبها (reordered)</strong> عشان يطلع أثر غير مصرّح.</td><td>تحويل «ادفع 100» لـ «ادفع 10000».</td></tr>
      <tr><td><strong>Denial of Service (DoS)</strong></td><td>يمنع أو يعوّق الاستخدام الطبيعي لمرافق الاتصال والخدمة.</td><td>ألف شخص يقفلوا باب البنك عشان العملاء ما يدخلوش.</td></tr>
    </tbody>
  </table>
</div>

<h4>3. ربط الهجمات بمثلث CIA في الشبكة <button type="button" data-go="slide:1:25" class="sref">سلايد 25</button> <button type="button" data-go="slide:1:26" class="sref">سلايد 26</button> <button type="button" data-go="slide:1:27" class="sref">سلايد 27</button></h4>
<ul>
  <li><strong>هجمات على Confidentiality:</strong> التنصت (<code dir="ltr">eavesdropping</code>)، التقاط الحزم (<code dir="ltr">packet sniffing</code>)، والنسخ غير الشرعي (<code dir="ltr">illegal copying</code>).</li>
  <li><strong>هجمات على Integrity:</strong> اعتراض الرسالة (<code dir="ltr">intercept</code>)، العبث بيها (<code dir="ltr">tamper</code>)، إعادة إرسالها بعد التعديل (<code dir="ltr">release again</code>)، أو حذفها وإتلافها (<code dir="ltr">discard</code>).</li>
  <li><strong>هجمات على Availability:</strong> هجمات <code dir="ltr">DoS</code> و<code dir="ltr">DDoS</code> زي <strong><code dir="ltr">SYN flooding</code></strong> و<strong><code dir="ltr">Smurfing</code></strong> — هدفها إغراق السيرفرات أو توقيعها وتعطيل البنية التحتية.</li>
</ul>
`,

4: `
<p>بعد ما عرفنا الهجمات، بنسأل: إيه <strong>الخدمات الأمنية (<code dir="ltr">Security Services</code>)</strong> اللي البروتوكولات والأنظمة لازم تقدمها عشان تحمينا؟ <button type="button" data-go="slide:1:28" class="sref">سلايد 28</button></p>

<h4>1. تعريف الخدمة الأمنية (X.800 vs RFC 4949) <button type="button" data-go="slide:1:28" class="sref">سلايد 28</button></h4>
<ul>
  <li><strong>X.800:</strong> خدمة بتقدمها طبقة بروتوكول في الأنظمة المفتوحة المتصلة، عشان تضمن أمن كافي للأنظمة أو لنقل البيانات.</li>
  <li><strong>RFC 4949:</strong> خدمة معالجة أو اتصال بيقدمها النظام عشان يوفّر نوع معين من الحماية لموارده.</li>
</ul>

<h4>2. الفئات الست لخدمات X.800 <button type="button" data-go="slide:1:29" class="sref">سلايد 29</button> <button type="button" data-go="slide:1:30" class="sref">سلايد 30</button></h4>
<div class="deep-box deep-steps">
  <p><strong>1. Authentication (المصادقة):</strong> تتأكد إن الطرف اللي بتكلمه هو فعلاً اللي بيدّعيه. ليها نوعين في الجدول:
  <br>– <code dir="ltr">Peer Entity Authentication</code>: بتشتغل وقت الاتصال/التعارف بين طرفين.
  <br>– <code dir="ltr">Data Origin Authentication</code>: بتتأكد من مصدر رسالة أو حزمة بيانات معينة (بدون اتصال مستمر، زي الإيميل).</p>
  <p><strong>2. Access Control (التحكم في الوصول):</strong> تمنع أي استخدام غير مصرّح به لمورد (<code dir="ltr">resource</code>) جوه النظام.</p>
  <p><strong>3. Data Confidentiality (سرية البيانات):</strong> تحمي البيانات من الكشف غير المصرّح به (بتشمل سرية الاتصال، سرية الحزمة الواحدة، سرية حقل معين، وسرية تدفق الحركة ضد <code dir="ltr">traffic analysis</code>).</p>
  <p><strong>4. Data Integrity (سلامة البيانات):</strong> تضمن إن البيانات اللي وصلت هي بالظبط اللي اتبعتت من الطرف المصرّح، من غير تعديل أو حذف أو تكرار أو تغيير ترتيب.</p>
  <p><strong>5. Nonrepudiation (عدم الإنكار):</strong> تحمي من إن طرف شارك في الاتصال ينكر إنه بعت الرسالة (<code dir="ltr">origin</code>) أو استلمها (<code dir="ltr">destination</code>) — بتشتغل زي «إيصال استلام موقع رسمي».</p>
  <p><strong>6. Availability (الإتاحة):</strong> إن النظام يفضل متاح وقابل للاستخدام عند الطلب (<code dir="ltr">on demand</code>) من المستخدمين المصرّح لهم حسب الهدف المقصود منه.</p>
</div>
<p>سلايد 30 بتحيلك لـ <strong>Table 1.2</strong> في كتاب Stallings (صفحة 18) للتفاصيل الفرعية لكل فئة من الفئات دي.</p>
`,

5: `
<p>إزاي الخدمات الأمنية الست بتتنفذ على أرض الواقع؟ ده دور <strong>الآليات الأمنية (<code dir="ltr">Security Mechanisms</code>)</strong> في معيار <strong>X.800</strong> و<strong>نموذج أمن الشبكات (<code dir="ltr">Model for Network Security</code>)</strong> <button type="button" data-go="slide:1:31" class="sref">سلايد 31</button> <button type="button" data-go="slide:1:33" class="sref">سلايد 33</button>.</p>

<h4>1. الفرق بين Specific و Pervasive Mechanisms <button type="button" data-go="slide:1:31" class="sref">سلايد 31</button> <button type="button" data-go="slide:1:32" class="sref">سلايد 32</button></h4>
<div class="compare">
  <table>
    <thead><tr><th>Specific Security Mechanisms (8 آليات محددة)</th><th>Pervasive Security Mechanisms (5 آليات شاملة/عامة)</th></tr></thead>
    <tbody>
      <tr>
        <td style="text-align:right">الآليات دي بتتركب في طبقة بروتوكول معينة عشان تقدم خدمة محددة:
        <br>• <code dir="ltr">Encipherment</code> (التشفير)
        <br>• <code dir="ltr">Digital signatures</code> (التوقيع الرقمي)
        <br>• <code dir="ltr">Access controls</code> (التحكم في الوصول)
        <br>• <code dir="ltr">Data integrity</code> (فحص السلامة/MAC/Hash)
        <br>• <code dir="ltr">Authentication exchange</code> (تبادل المصادقة)
        <br>• <code dir="ltr">Traffic padding</code> (حشو الحركة لخداع التحليل)
        <br>• <code dir="ltr">Routing control</code> (اختيار مسارات آمنة)
        <br>• <code dir="ltr">Notarization</code> (طرف ثالث موثوق/موثّق)</td>
        <td style="text-align:right">آليات مش مربوطة بطبقة ولا خدمة واحدة، لكنها شغالة عبر النظام كله:
        <br>• <code dir="ltr">Trusted functionality</code> (وظائف موثوقة)
        <br>• <code dir="ltr">Security labels</code> (تصنيفات السرية مثل Top Secret)
        <br>• <code dir="ltr">Event detection</code> (اكتشاف الأحداث المريبة)
        <br>• <code dir="ltr">Security audit trails</code> (سجلات التدقيق والمراجعة)
        <br>• <code dir="ltr">Security recovery</code> (التعافي بعد الحادث)</td>
      </tr>
    </tbody>
  </table>
</div>
<div class="deep-box deep-warn"><strong>سؤال امتحان متكرر:</strong> لازم تحفظ مين تبع <strong>Specific</strong> (الـ 8) ومين تبع <strong>Pervasive</strong> (الـ 5)! لاحظ إن <code dir="ltr">Traffic padding</code> و<code dir="ltr">Routing control</code> و<code dir="ltr">Notarization</code> تبع <strong>Specific</strong>، بينما <code dir="ltr">Security labels</code> و<code dir="ltr">Event detection</code> و<code dir="ltr">Security audit trails</code> تبع <strong>Pervasive</strong>.</div>

<h4>2. نموذج أمن الشبكات والمهام الأربع للتصميم <button type="button" data-go="slide:1:33" class="sref">سلايد 33</button> <button type="button" data-go="slide:1:34" class="sref">سلايد 34</button></h4>
<p>في الرسمة عندنا طرف مرسل (<code dir="ltr">Sender</code>) وطرف مستلم (<code dir="ltr">Receiver</code>) بيبعتوا رسالة عبر قناة معلومات غير آمنة قاعد عليها خصم (<code dir="ltr">Opponent</code>)، وفيه طرف تالت موثوق (<code dir="ltr">Trusted Third Party</code>) بيساعد في توزيع المفتاح أو فض النزاع. عشان نبني نظام آمن، لازم نعمل <strong>4 مهام أساسية</strong> بالترتيب:</p>
<ol>
  <li><strong>تصميم خوارزمية مناسبة</strong> للتحويل الأمني (<code dir="ltr">security transformation</code>) — زي التشفير أو التوقيع.</li>
  <li><strong>توليد المعلومات السرية (المفاتيح)</strong> اللي الخوارزمية هتستخدمها.</li>
  <li><strong>تطوير طرق آمنة لتوزيع ومشاركة المفاتيح</strong> بين الطرفين من غير ما الخصم يشوفها.</li>
  <li><strong>تحديد بروتوكول</strong> يخلّي الطرفين يستخدموا الخوارزمية والمفتاح صح عشان يطلعوا الخدمة الأمنية المطلوبة.</li>
</ol>
`
});

/* ================= LECTURE 2 (Lessons 6–11) ================= */
Object.assign(DEEP_NOTES, {
6: `
<p>هنا بنبدأ الجد في التشفير! المحاضرة التانية من <strong>Chapter 2</strong> في كتاب Stallings، وبتتكلم عن <strong>التشفير المتماثل (<code dir="ltr">Symmetric Encryption</code>)</strong> — أبو كل التشفير الحديث <button type="button" data-go="slide:2:1" class="sref">سلايد 1</button> <button type="button" data-go="slide:2:3" class="sref">سلايد 3</button>.</p>

<h4>1. يعني إيه التشفير المتماثل؟ <button type="button" data-go="slide:2:4" class="sref">سلايد 4</button></h4>
<p>ليه كذا اسم في الامتحان، احفظهم كلهم: <code dir="ltr">Symmetric</code> = <code dir="ltr">Conventional</code> = <code dir="ltr">Private-key</code> = <code dir="ltr">Single-key</code>. فكرته إن المرسل والمستلم <strong>بيتشاركوا مفتاح واحد مشترك (<code dir="ltr">common secret key</code>)</strong> للتشفير وفك التشفير. ده كان النوع الوحيد الموجود قبل اختراع التشفير بالمفتاح العام في السبعينات، ولسه لحد النهاردة هو <strong>الأوسع استخداماً</strong> في العالم (سرعته رهيبة!).</p>

<h4>2. المصطلحات الأساسية للتشفير <button type="button" data-go="slide:2:5" class="sref">سلايد 5</button></h4>
<ul>
  <li><strong><code dir="ltr">Plaintext</code>:</strong> الرسالة الأصلية المفهومة.</li>
  <li><strong><code dir="ltr">Ciphertext</code>:</strong> الرسالة المشفرة (المكتوبة بشفرة).</li>
  <li><strong><code dir="ltr">Cipher</code>:</strong> الخوارزمية اللي بتحوّل النص الأصلي لنص مشفّر.</li>
  <li><strong><code dir="ltr">Key</code>:</strong> المعلومة السرية اللي المستخدمة في الخوارزمية وما يعرفهاش غير المرسل والمستلم.</li>
  <li><strong><code dir="ltr">Encipher / Encrypt</code>:</strong> تحويل <code dir="ltr">plaintext → ciphertext</code>.</li>
  <li><strong><code dir="ltr">Decipher / Decrypt</code>:</strong> استرجاع <code dir="ltr">plaintext</code> من <code dir="ltr">ciphertext</code>.</li>
  <li><strong><code dir="ltr">Cryptography</code>:</strong> علم ومبادئ وطرق التشفير نفسها.</li>
  <li><strong><code dir="ltr">Cryptanalysis (codebreaking)</code>:</strong> علم كسر الشفرة واستخراج الرسالة أو المفتاح من غير معرفة المفتاح.</li>
  <li><strong><code dir="ltr">Cryptology</code>:</strong> المظلة الكبيرة اللي بتجمع الاتنين مع بعض: <strong>Cryptography + Cryptanalysis</strong>!</li>
</ul>
<div class="deep-box deep-warn"><strong>انتبه لخطأ مطبعي في السلايد (5):</strong> السلايد كتبت جملة معكوسة عند <code dir="ltr">decipher</code> (<em>"recovering ciphertext from plaintext"</em>). الصح علمياً واللي واضح في معادلات سلايد 8 إن فك التشفير هو <strong>استرجاع <code dir="ltr">plaintext</code> من <code dir="ltr">ciphertext</code></strong>: <code dir="ltr">X = D(K, Y)</code>!</div>

<h4>3. أمثلة كلاسيكية ونموذج التشفير المتماثل <button type="button" data-go="slide:2:6" class="sref">سلايد 6</button> <button type="button" data-go="slide:2:7" class="sref">سلايد 7</button> <button type="button" data-go="slide:2:8" class="sref">سلايد 8</button></h4>
<p>الأمثلة اللي بتبدأ بيها السلايد هي <code dir="ltr">Simple Substitution</code> و<code dir="ltr">Caesar's Cipher</code> و<code dir="ltr">Symmetric Block Cipher Algorithms</code>. وفي نموذج التشفير المتماثل، عندنا شرطين أساسيين للأمان:</p>
<div class="deep-box">
  <p>1. <strong>خوارزمية تشفير قوية (<code dir="ltr">strong encryption algorithm</code>)</strong> — وبنفترض إن <strong>الخوارزمية معروفة للعلن</strong> (يعني أماننا مش معتمد على إخفاء الخوارزمية!).</p>
  <p>2. <strong>مفتاح سري (<code dir="ltr">secret key</code>)</strong> ما يعرفهوش غير المرسل والمستلم — وده بيفرض وجود <strong>قناة آمنة (<code dir="ltr">secure channel</code>)</strong> لتوزيع المفتاح ده.</p>
  <p style="margin-top:8px" dir="ltr"><strong>Y = E(K, X)</strong> &nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp; <strong>X = D(K, Y)</strong></p>
</div>
<p>حيث <code>X</code> هو النص الأصلي، <code>Y</code> هو النص المشفّر، و<code>K</code> هو المفتاح المشترك.</p>
`,

7: `
<p>إزاي نصنّف أي نظام تشفير في الدنيا؟ وإزاي المهاجمين بيحاولوا يكسروه؟ دول السؤالين اللي بتجاوبهم السلايد 9 لحد 13 <button type="button" data-go="slide:2:9" class="sref">سلايد 9</button> <button type="button" data-go="slide:2:13" class="sref">سلايد 13</button>.</p>

<h4>1. الثلاث معايير لتصنيف أنظمة التشفير <button type="button" data-go="slide:2:9" class="sref">سلايد 9</button></h4>
<ol>
  <li><strong>نوع عملية التشفير:</strong>
    <br>– <code dir="ltr">Substitution</code> (استبدال): كل حرف/عنصر يتبدل بحرف أو رمز تاني.
    <br>– <code dir="ltr">Transposition</code> (تبديل المواضع): نفس الحروف لكن ترتيبها بيتغير.
    <br>– <code dir="ltr">Product</code> (منتج/مركّب): دمج استبدال وتبديل مواضع على مراحل عشان التشفير يبقى أقوى.</li>
  <li><strong>عدد المفاتيح المستخدمة:</strong> <code dir="ltr">Single-key / private</code> (متماثل) أو <code dir="ltr">Two-key / public</code> (غير متماثل).</li>
  <li><strong>طريقة معالجة النص الأصلي:</strong> <code dir="ltr">Block</code> (كتل بحجم ثابت مرة واحدة) أو <code dir="ltr">Stream</code> (عنصر/بت/بايت باستمرار ورا بعض).</li>
</ol>

<h4>2. هدف Cryptanalysis وأنواع الهجمات الخمسة <button type="button" data-go="slide:2:10" class="sref">سلايد 10</button> <button type="button" data-go="slide:2:11" class="sref">سلايد 11</button></h4>
<p>المهاجم هدفه الأساسي إنه <strong>يسترجع المفتاح (<code dir="ltr">recover key</code>) مش مجرد رسالة واحدة</strong>، لإنه لو جاب المفتاح كل الرسائل القديمة والجديدة اللي اتشفرت بيه هتتكشف! الطريقتين الكبار هم <strong>Cryptanalytic attack</strong> (استغلال رياضيات/ضعف الخوارزمية) و<strong>Brute-force attack</strong> (تجربة كل المفاتيح الممكنة).</p>
<div class="compare">
  <table>
    <thead><tr><th>نوع الهجوم (Cryptanalytic Attack)</th><th>المهاجم معاه إيه؟</th></tr></thead>
    <tbody>
      <tr><td><strong>Ciphertext only</strong></td><td>معاه الخوارزمية والنص المشفّر فقط (تحليل إحصائي وتخمين شكل النص الأصلي).</td></tr>
      <tr><td><strong>Known plaintext</strong></td><td>معاه أو شاكك في زوج (نص أصلي + النص المشفّر المقابل ليه).</td></tr>
      <tr><td><strong>Chosen plaintext</strong></td><td>بيقدر يختار نص أصلي بمزاجه ويحصل على تشفيره.</td></tr>
      <tr><td><strong>Chosen ciphertext</strong></td><td>بيقدر يختار نص مشفّر بمزاجه ويحصل على فك تشفيره.</td></tr>
      <tr><td><strong>Chosen text</strong></td><td>يقدر يختار أي نص أصلي <em>أو</em> مشفّر عشان يتشفّر أو يتفك!</td></tr>
    </tbody>
  </table>
</div>

<h4>3. يعني إيه Computationally Secure؟ وجدول Brute Force <button type="button" data-go="slide:2:12" class="sref">سلايد 12</button> <button type="button" data-go="slide:2:13" class="sref">سلايد 13</button></h4>
<p>مفيش نظام عملي مستحيل الكسر نظرياً للأبد، لكن بنقول إنه <strong>آمن حسابياً (<code dir="ltr">computationally secure</code>)</strong> لو اتحقق أي شرط من دول:</p>
<ul>
  <li><strong>تكلفة الكسر</strong> أكبر من <strong>قيمة المعلومة</strong>.</li>
  <li><strong>الوقت المطلوب للكسر</strong> أطول من <strong>عمر/صلاحية المعلومة</strong>.</li>
</ul>
<p>وبما إن الـ <strong>Brute Force</strong> بيجرّب في المتوسط <strong>نص المفاتيح الممكنة</strong> (يعني <code>2^(k-1)</code> مش <code>2^k</code>!)، شوف الجدول الرسمي من سلايد 13:</p>
<div class="compare">
  <table dir="ltr" lang="en">
    <thead><tr><th>Key Size</th><th>Alternative Keys</th><th>Time @ 1 decrypt/µs</th><th>Time @ 10⁶ decrypts/µs</th></tr></thead>
    <tbody>
      <tr><th>32 bits</th><td>2³² = 4.3 × 10⁹</td><td>35.8 minutes</td><td>2.15 milliseconds</td></tr>
      <tr><th>56 bits (DES)</th><td>2⁵⁶ = 7.2 × 10¹⁶</td><td>1142 years</td><td>10.01 hours</td></tr>
      <tr><th>128 bits (AES)</th><td>2¹²⁸ = 3.4 × 10³⁸</td><td>5.4 × 10²⁴ years</td><td>5.4 × 10¹⁸ years</td></tr>
      <tr><th>168 bits (3DES)</th><td>2¹⁶⁸ = 3.7 × 10⁵⁰</td><td>5.9 × 10³⁶ years</td><td>5.9 × 10³⁰ years</td></tr>
      <tr><th>26 chars (perm)</th><td>26! = 4 × 10²⁶</td><td>6.4 × 10¹² years</td><td>6.4 × 10⁶ years</td></tr>
    </tbody>
  </table>
</div>
<p class="muted">لاحظ إن <code>µs</code> معناها ميكروثانية (واحد على مليون من الثانية)، ومفتاح 56-بت زي DES بيتكسر في 10 ساعات بس بسرعة مليون محاولة في الميكروثانية — عشان كده اتنقلنا لـ 3DES و AES!</p>
`,

8: `
<p>بعد الأساسيات، بندخل جوه «مطبخ» خوارزميات الكتل الحديثة (<code dir="ltr">Block Ciphers</code>)، وأول فكرة عبقرية كانت <strong>بنية فايستل (<code dir="ltr">Feistel Cipher</code>)</strong> <button type="button" data-go="slide:2:14" class="sref">سلايد 14</button>.</p>

<h4>1. مين هو هورست فايستل؟ وإيه عبقريته؟ <button type="button" data-go="slide:2:14" class="sref">سلايد 14</button></h4>
<p>الاسم منسوب للفيزيائي وعالم التشفير الألماني المولد <strong>Horst Feistel</strong> اللي عمل أبحاث رائدة في شركة <strong>IBM</strong>. الفكرة إنك تبني خوارزمية تشفير بالكتل قوية جداً ويكون <strong>التشفير وفك التشفير بنفس التصميم الهيكلي تقريباً</strong> — بتوفر في الهاردوير والسوفتوير بشكل خرافي!</p>

<h4>2. إزاي بتشتغل جولة Feistel؟ <button type="button" data-go="slide:2:15" class="sref">سلايد 15</button> <button type="button" data-go="slide:2:16" class="sref">سلايد 16</button></h4>
<div class="deep-box deep-steps">
  <p>• بنقسم الكتلة الداخلة (<code dir="ltr">plaintext block</code>) إلى <strong>نصين متساويين</strong>: شمال (<code>L</code>) ويمين (<code>R</code>).</p>
  <p>• في كل جولة <code>i</code> ليها مفتاح فرعي <code>Kᵢ</code>:</p>
  <p dir="ltr" style="text-align:center"><strong>Lᵢ = Rᵢ₋₁</strong> &nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp; <strong>Rᵢ = Lᵢ₋₁ ⊕ F(Rᵢ₋₁, Kᵢ)</strong></p>
  <p>• يعني: النص الشمال الجديد بياخد اليمين القديم زي ما هو، واليمين الجديد بنعمل دالة <code>F</code> على اليمين القديم والمفتاح، وبعدين <code>XOR</code> مع الشمال القديم!</p>
  <p>• في الرسمة عندنا <strong>16 جولة</strong>. لما نيجي <strong>نفك التشفير</strong>، بنمشي بنفس الهيكل بالظبط بس بندخل مفاتيح الجولات <strong>بترتيب معكوس</strong> (من <code>K₁₆</code> لحد <code>K₁</code>)!</p>
</div>
<p>الجميل إن الدالة <code>F</code> مش لازم أصلاً تكون قابلة للعكس — الـ <code>XOR</code> لوحده هو اللي بيرجع كل حاجة لأصلها في فك التشفير.</p>

<h4>3. أشهر خوارزميات الكتل اليوم <button type="button" data-go="slide:2:17" class="sref">سلايد 17</button> <button type="button" data-go="slide:2:18" class="sref">سلايد 18</button></h4>
<ul>
  <li><strong>DES</strong> (<code dir="ltr">Data Encryption Standard</code>) — قديم (مفتاح 56-بت).</li>
  <li><strong>3DES</strong> (<code dir="ltr">Triple DES</code>) — معتمد لكنه أقل كفاءة وسرعة من AES.</li>
  <li><strong>AES</strong> (<code dir="ltr">Advanced Encryption Standard</code>) — <strong>الخوارزمية الأساسية المستخدمة النهاردة</strong> في تصفح الويب، الشبكات اللاسلكية (<strong>WPA2 و WPA3</strong>)، والـ VPN. السلايد بتذكر كمان <strong>SMS4</strong> كمثال تاني.</li>
</ul>
`,

9: `
<p>لما مفتاح DES الـ 56-بت بقى سهل الكسر بالـ Brute Force، كان الحل السريع قبل ظهور AES هو <strong><code dir="ltr">Triple DES (3DES)</code></strong>: بدل ما تشفّر مرة واحدة بـ DES، شفّر <strong>3 مرات</strong> <button type="button" data-go="slide:2:19" class="sref">سلايد 19</button> <button type="button" data-go="slide:2:20" class="sref">سلايد 20</button>.</p>

<h4>1. إزاي بتشتغل DES-EDE3؟ <button type="button" data-go="slide:2:20" class="sref">سلايد 20</button></h4>
<div class="deep-box">
  <p>أشهر وضع اسمه <strong><code dir="ltr">EDE3</code></strong> (اختصار <code dir="ltr">Encrypt – Decrypt – Encrypt</code>):</p>
  <p dir="ltr" style="text-align:center"><strong>C = E(K₃, D(K₂, E(K₁, P)))</strong></p>
  <p>1. نشفّر البيانات بـ <strong>K₁</strong>.<br>2. نفك التشفير (أيوه <em>decrypt</em>!) بـ <strong>K₂</strong>.<br>3. نشفّر الناتج تاني بـ <strong>K₃</strong>.</p>
  <p>طب ليه في النص عملنا <strong>Decrypt</strong> مش Encrypt؟ عشان <strong>التوافق مع الأجهزة القديمة (<code dir="ltr">backward compatibility</code>)</strong>! لو خلّينا <code>K₁ = K₂ = K₃</code>، التشفير الأول والتاني بيلغوا بعض ويتبقى تشفير واحد بـ DES العادي!</p>
</div>

<h4>2. إرشادات معيار FIPS 46-3 <button type="button" data-go="slide:2:21" class="sref">سلايد 21</button></h4>
<ul>
  <li>اعتبر 3DES هي الخوارزمية المعتمدة والمفضلة من FIPS في وقتها.</li>
  <li>الـ DES الأصلي (56-بت) مسموح بيه بس للأنظمة القديمة (<code dir="ltr">legacy systems only</code>)، وأي مشتريات جديدة لازم تدعم 3DES.</li>
  <li>المؤسسات الحكومية اللي لسه شغالة بـ DES اتشجعت تنتقل لـ 3DES.</li>
  <li>المعيار توقع إن 3DES و AES هيتعايشوا سوا كمعايير معتمدة لحد ما يتم الانتقال التدريجي لـ AES.</li>
</ul>

<h4>3. الثلاث خيارات لاختيار مفاتيح 3DES <button type="button" data-go="slide:2:22" class="sref">سلايد 22</button></h4>
<div class="compare">
  <table>
    <thead><tr><th>الخيار</th><th>المفاتيح</th><th>مساحة المفاتيح (Keyspace)</th><th>ملاحظة</th></tr></thead>
    <tbody>
      <tr><td><strong>Option 1</strong> (المفضّل)</td><td>K₁, K₂, K₃ مستقلين تماماً</td><td><strong>3 × 56 = 168 bits</strong></td><td>الأقوى، وهو اللي اتسأل في السلايد.</td></tr>
      <tr><td><strong>Option 2</strong></td><td>K₁, K₂ مستقلين، و K₃ = K₁</td><td>2 × 56 = 112 bits</td><td>أقصر لكن مستخدم في أنظمة كتير.</td></tr>
      <tr><td><strong>Option 3</strong></td><td>K₁ = K₂ = K₃ (متطابقين)</td><td>56 bits فقط</td><td>زي DES العادي (للتوافق مع القديم).</td></tr>
    </tbody>
  </table>
</div>
`,

10: `
<p>سنة <strong>1997</strong>، معهد <strong>NIST</strong> أطلق مسابقة عالمية لاختيار خوارزمية جديدة تكون بنفس قوة 3DES أو أقوى، بس <strong>أسرع وأكفأ بمراحل</strong>. دي قصة ولادة بطل التشفير الحديث: <strong><code dir="ltr">AES (Advanced Encryption Standard)</code></strong> <button type="button" data-go="slide:2:23" class="sref">سلايد 23</button>.</p>

<h4>1. شروط NIST واختيار Rijndael <button type="button" data-go="slide:2:23" class="sref">سلايد 23</button></h4>
<ul>
  <li><strong>نوع الخوارزمية:</strong> تشفير متماثل بالكتل (<code dir="ltr">symmetric block cipher</code>) — خلي بالك إنه <strong>مش</strong> بنية Feistel!</li>
  <li><strong>حجم الكتلة (<code dir="ltr">Block length</code>):</strong> ثابت دائماً <strong>128 بت</strong> (16 بايت).</li>
  <li><strong>أطوال المفاتيح المدعومة:</strong> <strong>128 أو 192 أو 256 بت</strong> (وعدد الجولات بيختلف: 10، 12، 14 على الترتيب).</li>
  <li><strong>معايير التقييم:</strong> الأمان، كفاءة الحسابات، متطلبات الذاكرة، الملاءمة للهاردوير والسوفتوير، والمرونة.</li>
  <li><strong>الفائز:</strong> خوارزمية <strong><code dir="ltr">Rijndael</code></strong> اللي صممها عالمان من <strong>بلجيكا</strong>: <strong>Dr. Joan Daemen</strong> و<strong>Dr. Vincent Rijmen</strong>. واتصدّق عليها رسمياً في المعيار <strong><code dir="ltr">FIPS PUB 197</code></strong>.</li>
</ul>

<h4>2. يعني إيه State في AES؟ والنظام الست عشري (Hex) <button type="button" data-go="slide:2:26" class="sref">سلايد 26</button> <button type="button" data-go="slide:2:27" class="sref">سلايد 27</button></h4>
<div class="deep-box">
  <p>في AES، الكتلة اللي حجمها 128 بت = <strong>16 بايت</strong>. عشان الخوارزمية تشتغل عليها بسهولة، بتترتب في مصفوفة <strong>4 × 4 بايت</strong> اسمها <strong><code dir="ltr">State</code></strong>. والمفتاح (128 بت) بيتحط برضه في مصفوفة 4 × 4 بايت (<code dir="ltr">Cipher Key</code>).</p>
  <p>كل خانة في المصفوفة بتتكتب كرقمين بالـ <strong>Hexadecimal</strong>: مثلاً <strong><code>(32)₁₆ = 0011 0010</code></strong> = 8 بت = <strong>1 بايت</strong>! (الرقم <code>3</code> = <code>0011</code> والرقم <code>2</code> = <code>0010</code>).</p>
</div>
<p>والتشفير في AES بيتكون من تكرار <strong>4 تحويلات (<code dir="ltr">Transformations</code>)</strong> هتتعرف عليهم بالتفصيل في الدرس الجاي <button type="button" data-go="slide:2:28" class="sref">سلايد 28</button>.</p>
`,

11: `
<p>الدرس ده هو القلب الهندسي لـ <strong>AES</strong>! لو فهمت الـ 4 تحويلات اللي جوه كل جولة وخطوة توليد المفاتيح (<code dir="ltr">Key Expansion</code>)، هتحل أي سؤال عليه في ثانية <button type="button" data-go="slide:2:29" class="sref">سلايد 29</button>.</p>

<h4>1. التحويلات الأربعة داخل الجولة العادية <button type="button" data-go="slide:2:29" class="sref">سلايد 29</button> <button type="button" data-go="slide:2:32" class="sref">سلايد 32</button> <button type="button" data-go="slide:2:33" class="sref">سلايد 33</button> <button type="button" data-go="slide:2:34" class="sref">سلايد 34</button></h4>
<div class="deep-box deep-steps">
  <p><strong>1️⃣ SubBytes</strong> <button type="button" data-go="slide:2:29" class="sref">سلايد 29</button> <button type="button" data-go="slide:2:30" class="sref">30</button> <button type="button" data-go="slide:2:31" class="sref">31</button>: استبدال غير خطي (<code dir="ltr">non-linear substitution</code>) باستخدام جدول ثابت اسمه <strong><code dir="ltr">S-Box</code></strong>. كل بايت في مصفوفة State بيتعامل معاه <strong>لوحده بشكل مستقل</strong> (النص الأول من الـ Hex بيحدد الصف والنص التاني بيحدد العمود).</p>
  <p><strong>2️⃣ ShiftRows</strong> <button type="button" data-go="slide:2:32" class="sref">سلايد 32</button>: تدوير صفوف المصفوفة <strong>ناحية الشمال (circular left shift)</strong>:
  <br>– الصف 0 (الأول): <strong>ثابت</strong> (0 بايت).
  <br>– الصف 1: يلف شمال <strong>1 بايت</strong>.
  <br>– الصف 2: يلف شمال <strong>2 بايت</strong>.
  <br>– الصف 3: يلف شمال <strong>3 بايت</strong>.</p>
  <p><strong>3️⃣ MixColumns</strong> <button type="button" data-go="slide:2:33" class="sref">سلايد 33</button>: ضرب كل <strong>عمود</strong> من الأعمدة الأربعة في مصفوفة ثابتة عشان البايتات تمتزج جوه العمود (تحقيق الانتشار <code dir="ltr">diffusion</code>).</p>
  <p><strong>4️⃣ AddRoundKey</strong> <button type="button" data-go="slide:2:34" class="sref">سلايد 34</button>: دمج مصفوفة State مع <strong>مفتاح الجولة (<code dir="ltr">Round Key</code>)</strong> بعملية <strong><code dir="ltr">XOR</code></strong> بين كل بايت واللي قصاده.</p>
</div>

<h4>2. تريكة الجولة الأخيرة (Final Round)! <button type="button" data-go="slide:2:35" class="sref">سلايد 35</button> <button type="button" data-go="slide:2:36" class="sref">سلايد 36</button></h4>
<div class="deep-box deep-warn"><strong>سؤال مضمون في الامتحان:</strong> التحويلات بتتطبق لـ 9 جولات كاملة، وفي <strong>الجولة الأخيرة (رقم 10 لـ AES-128)</strong> بنعمل <strong>SubBytes ثم ShiftRows ثم AddRoundKey فقط</strong> — يعني <strong>مفيش <code dir="ltr">MixColumns</code> في الجولة الأخيرة!</strong> (لإنها ما بتضيفش أمان بعد آخر AddRoundKey وموجودة لخلط الجولة التالية، وبتسهّل التماثل في فك التشفير).</div>

<h4>3. توليد مفاتيح الجولات (Key Expansion) <button type="button" data-go="slide:2:37" class="sref">سلايد 37</button> <button type="button" data-go="slide:2:45" class="sref">سلايد 45</button></h4>
<p>كل جولة في AES محتاجة مفتاح جديد (16 بايت = 4 كلمات/أعمدة). إزاي بنجيبهم من المفتاح الأصلي؟</p>
<ul>
  <li>بناخد <strong>آخر عمود</strong> من المفتاح الحالي، ندوّره (RotWord)، وندخله على <strong><code dir="ltr">SubBytes</code> (S-Box)</strong> <button type="button" data-go="slide:2:38" class="sref">سلايد 38</button> <button type="button" data-go="slide:2:42" class="sref">42</button>.</li>
  <li>بنعمل ليه <strong><code dir="ltr">XOR</code></strong> مع العمود الأول من المفتاح القديم <em>ومع</em> ثابت الجولة <strong><code dir="ltr">RCON</code></strong> <button type="button" data-go="slide:2:39" class="sref">سلايد 39</button> <button type="button" data-go="slide:2:43" class="sref">43</button> — ده بيطلّع العمود الأول الجديد!</li>
  <li>باقي التلات أعمدة (التاني والتالت والرابع) أسهل: كل عمود جديد = العمود اللي قبله <code>XOR</code> العمود المقابل له في المفتاح القديم، ونكرر نفس الفكرة لكل الجولات الجاية <button type="button" data-go="slide:2:41" class="sref">سلايد 41</button> <button type="button" data-go="slide:2:45" class="sref">سلايد 45</button>.</li>
</ul>
<p class="muted">ملحوظة: سلايد 46 بتعرض Table 2.2 (وقت كسر المفاتيح بالـ Brute Force اللي شفناه في درس 7)، وسلايد 47 فيها تكليف عملي (Lab) لتنفيذ 3DES و AES.</p>
`
});

/* ================= LECTURE 3 (Lessons 12–18) ================= */
Object.assign(DEEP_NOTES, {
12: `
<p>المحاضرة التالتة بتجمع <strong>Stream Ciphers</strong> مع <strong>Public-Key Cryptography</strong> و<strong>Message Authentication / Hash</strong> (من Chapter 3 في كتاب Stallings) <button type="button" data-go="slide:3:1" class="sref">سلايد 1</button>. وأول لبنة في أي نظام تشفير حديث هي: <strong>الأرقام العشوائية (<code dir="ltr">Random Numbers</code>)</strong> <button type="button" data-go="slide:3:3" class="sref">سلايد 3</button>.</p>

<h4>1. ليه بنحتاج أرقام عشوائية في أمن الشبكات؟ <button type="button" data-go="slide:3:3" class="sref">سلايد 3</button></h4>
<ul>
  <li>توليد مفاتيح <strong>RSA</strong> وغيره من خوارزميات المفتاح العام.</li>
  <li>توليد مفتاح جلسة مؤقت متماثل (<code dir="ltr">session key</code>) في <strong>TLS</strong>، و<strong>Wi-Fi</strong>، و<strong>الإيميل الآمن</strong>، و<strong>IPsec</strong>.</li>
  <li>توليد أرقام عشوائية (nonces) في الـ Handshake عشان نمنع <strong>هجمات إعادة الإرسال (<code dir="ltr">replay attacks</code>)</strong> زي في <strong>Kerberos</strong>.</li>
</ul>

<h4>2. المتطلبين المختلفين: Randomness vs Unpredictability <button type="button" data-go="slide:3:3" class="sref">سلايد 3</button> <button type="button" data-go="slide:3:4" class="sref">سلايد 4</button></h4>
<div class="deep-box">
  <p>السلايد بتقول إن في متطلبين <strong>مش بالضرورة متوافقين (<code dir="ltr">not necessarily compatible</code>)</strong>:</p>
  <p><strong>1. Randomness (العشوائية الإحصائية)</strong> ودي ليها شرطين في سلايد 4:
    <br>– <strong><code dir="ltr">Uniform distribution</code> (توزيع منتظم):</strong> عدد الأصفار يساوي تقريباً عدد الوحايد.
    <br>– <strong><code dir="ltr">Independence</code> (الاستقلالية):</strong> ما ينفعش نستنتج أي جزء من السلسلة من الأجزاء التانية. <em>ملاحظة امتحان:</em> مفيش اختبار واحد يقدر <strong>«يثبت» (<code dir="ltr">prove</code>)</strong> الاستقلالية! الاستراتيجية هي تطبيق <strong>عدد من الاختبارات</strong> لحد ما الثقة تبقى عالية كفاية.</p>
  <p><strong>2. Unpredictability (عدم القابلية للتنبؤ):</strong> حتى لو الأرقام طالعة موزعة كويس، لازم المهاجم ما يقدرش يتوقع الرقم <strong>الجاي</strong> بناءً على اللي شافه قبل كده (مهمة جداً في الأمن والمفاتيح!).</p>
</div>
`,

13: `
<p>بعد ما فهمنا العشوائية، بنستخدمها عشان نبني <strong>التشفير الانسيابي (<code dir="ltr">Stream Cipher</code>)</strong> — وأشهر وأقدم فكرة فيه هي الـ <strong><code dir="ltr">One-Time Pad</code></strong> <button type="button" data-go="slide:3:6" class="sref">سلايد 6</button>.</p>

<h4>1. الـ One-Time Pad (Vernam Cipher — 1918) <button type="button" data-go="slide:3:6" class="sref">سلايد 6</button></h4>
<p>اخترعه <strong>Gilbert Vernam</strong> سنة <strong>1918</strong> (وبيُعرف باسم <strong><code dir="ltr">Vernam Cipher</code></strong>). عشان يكون آمن، المفتاح لازم يحقق <strong>3 شروط صارمة</strong>:</p>
<ul>
  <li>يكون سلسلة <strong>عشوائية حقيقية (<code dir="ltr">truly random</code>)</strong> من الأصفار والوحايد.</li>
  <li>يكون <strong>بنفس طول الرسالة (<code dir="ltr">same length as message</code>)</strong>.</li>
  <li>يُستخدم <strong>مرة واحدة فقط (<code dir="ltr">use one time only</code>)</strong>!</li>
</ul>
<p>والتشفير نفسه بسيط بشكل مدهش: بتجمع كل بت من المفتاح على البت المقابل من الرسالة <strong>بجمع modulo 2 (يعني <code dir="ltr">XOR</code>!)</strong>: <code>cᵢ = mᵢ ⊕ kᵢ</code>. وفك التشفير بنفس العملية بالظبط.</p>

<h4>2. نموذج الـ Stream Cipher العملي <button type="button" data-go="slide:3:7" class="sref">سلايد 7</button></h4>
<p>بما إن توزيع مفتاح بطول كل رسالة صعب جداً عملياً، بنستخدم <strong>Stream Cipher</strong> بيولّد تيار مفتاح (<code dir="ltr">keystream</code>) شبه عشوائي من مفتاح صغير:</p>
<div class="deep-box">
  <p>• <strong><code dir="ltr">Sᵢ</code>:</strong> حالة المشفّر (<code dir="ltr">state</code>) عند الزمن <code>t = i</code>.</p>
  <p>• <strong><code dir="ltr">F</code>:</strong> دالة الحالة (<code dir="ltr">state function</code>) — بتحسب الحالة الجديدة <code>Sᵢ₊₁</code>.</p>
  <p>• <strong><code dir="ltr">G</code>:</strong> دالة الخرج (<code dir="ltr">output function</code>) — بتطلّع بت/بايت المفتاح <code>kᵢ</code> اللي شكله عشوائي عشان يتعمل له <code>XOR</code> مع الرسالة <code>mᵢ</code> فيطلع <code>cᵢ</code>.</p>
  <p>• الحالة الابتدائية ودوال <code>F</code> و <code>G</code> كلها محكومة بالمفتاح السري!</p>
</div>

<h4>3. الثلاث اعتبارات لتصميم Stream Cipher آمن <button type="button" data-go="slide:3:9" class="sref">سلايد 9</button></h4>
<ol>
  <li><strong>دورة تكرار طويلة جداً (<code dir="ltr">large period</code>):</strong> كل ما الفترة قبل ما تيار المفتاح يعيد نفسه تكون أطول، كل ما كسر الشفرة يكون أصعب.</li>
  <li><strong>تيار المفتاح يقرّب من العشوائية الحقيقية:</strong> عشان النص المشفّر يبقى عشوائي وما يكشفش أنماط إحصائية.</li>
  <li><strong>طول مفتاح كافي ضد Brute Force:</strong> المولّد شبه العشوائي معتمد على قيمة المفتاح، وحسب التقنية الحالية أقل طول مرغوب للمفتاح هو <strong>128 بت على الأقل (<code dir="ltr">at least 128 bits</code>)</strong>.</li>
</ol>
`,

14: `
<p>ده واحد من أهم أسئلة الفهم في الكورس: <strong>"طالما عندنا RSA ومفتاح عام، ليه لسه بنستخدم AES لتشفير الفيديوهات والملفات على الإنترنت؟"</strong> الإجابة: الاتنين <strong>مش منافسين، دول بيكمّلوا بعض (<code dir="ltr">Hybrid Cryptography</code>)</strong>! <button type="button" data-go="slide:3:11" class="sref">سلايد 11</button> <button type="button" data-go="slide:3:14" class="sref">سلايد 14</button></p>

<h4>1. ليه AES متفوق في تشفير بيانات الشبكة الفعلية؟ <button type="button" data-go="slide:3:12" class="sref">سلايد 12</button> <button type="button" data-go="slide:3:13" class="sref">سلايد 13</button></h4>
<div class="compare">
  <table>
    <thead><tr><th>وجه المقارنة</th><th>AES (Symmetric)</th><th>Public-Key (RSA / ECC)</th></tr></thead>
    <tbody>
      <tr><td><strong>السرعة (Speed)</strong></td><td>أسرع <strong>مئات أو آلاف المرات</strong> من المفتاح العام.</td><td>بطيء بسبب عمليات رياضية معقدة (رفع لأُسس ضخمة)، وبيعمل Latency عالية.</td></tr>
      <tr><td><strong>استهلاك الموارد</strong></td><td>خفيف على الـ CPU والذاكرة، ومعالجات النهاردة فيها دعم هاردوير مدمج زي <strong><code dir="ltr">AES-NI</code></strong>.</td><td>بيستهلك قدرة معالجة ضخمة؛ لو استخدمناه لكل حزمة السيرفر والموبايل هيهنجوا!</td></tr>
      <tr><td><strong>الزيادة في الحجم (Overhead)</strong></td><td>ما بيزودش حجم البيانات المشفرة بشكل ملحوظ.</td><td>بيطلع نصوص مشفرة أكبر بكتير وبيضيع Bandwidth الشبكة.</td></tr>
    </tbody>
  </table>
</div>

<h4>2. إزاي بيشتغلوا سوا في HTTPS؟ (Hybrid Cryptography) <button type="button" data-go="slide:3:14" class="sref">سلايد 14</button></h4>
<div class="deep-box deep-steps">
  <p><strong>الخطوة 1 — البداية فقط (<code dir="ltr">Handshake</code>):</strong> بنستخدم <strong>المفتاح العام (Public Key)</strong> عشان نتحقق من هوية الموقع ونتفق/نتبادل بأمان على <em>"مفتاح سري مشترك" (<code dir="ltr">shared secret key</code>)</em>.</p>
  <p><strong>الخطوة 2 — باقي الجلسة كلها:</strong> بمجرد ما المفتاح السري وصل بأمان، دور المفتاح العام <strong>بيقف تماماً</strong>، وبيمسك <strong>AES</strong> تشفير كل بيانات الجلسة لإن سرعته وكفاءته عالية جداً!</p>
</div>
`,

15: `
<p>سنة <strong>1976</strong>، <strong>Diffie</strong> و<strong>Hellman</strong> نشروا أول فكرة علنية للتشفير غير المتماثل (<code dir="ltr">Asymmetric / Public-Key Encryption</code>) — بدل ما يعتمد على خلط البتات، بيعتمد على <strong>دوال رياضية (<code dir="ltr">mathematical functions</code>)</strong> وبيستخدم <strong>مفتاحين منفصلين</strong>: واحد عام (<code dir="ltr">public</code>) وواحد خاص (<code dir="ltr">private</code>) <button type="button" data-go="slide:3:15" class="sref">سلايد 15</button>.</p>

<h4>1. المفاهيم المغلوطة الثلاثة (Misconceptions!) <button type="button" data-go="slide:3:15" class="sref">سلايد 15</button></h4>
<div class="deep-box deep-warn">
  <p><strong>سؤال امتحان كلاسيكي جداً!</strong> السلايد بتحذرك من 3 اعتقادات <strong>غلط</strong> عن المفتاح العام:</p>
  <ol>
    <li><strong>غلط:</strong> إن المفتاح العام أكثر أماناً من التقليدي ضد الـ cryptanalysis (الحقيقة: الأمان بيعتمد على طول المفتاح وحسابات الكسر، مش إن ده نوع أحدث!).</li>
    <li><strong>غلط:</strong> إنه تقنية شاملة خلت التشفير التقليدي ملوش لازمة (لأ، زي ما شفنا في الدرس اللي فات لسه AES هو الأساس للبيانات الضخمة).</li>
    <li><strong>غلط:</strong> إن توزيع المفاتيح بقى «سهل وتافه» (<code dir="ltr">trivial</code>) في المفتاح العام مقارنة بالتقليدي (لأ، محتاج شهادات وPKI وبروتوكولات عشان تتأكد إن المفتاح العام فعلاً بتاع صاحبه!).</li>
  </ol>
</div>

<h4>2. الثلاث تطبيقات الأساسية للمفتاح العام <button type="button" data-go="slide:3:17" class="sref">سلايد 17</button> <button type="button" data-go="slide:3:18" class="sref">سلايد 18</button></h4>
<div class="compare">
  <table>
    <thead><tr><th>التطبيق</th><th>المفتاح المستخدم</th><th>الفكرة</th></tr></thead>
    <tbody>
      <tr><td><strong>1. Encryption / Decryption</strong></td><td>تشفير بـ <strong>Public key للمستلم</strong></td><td>عشان السرية: أي حد يشفّر، والمستلم بس اللي معاه Private key يقدر يفك!</td></tr>
      <tr><td><strong>2. Digital Signature</strong></td><td>توقيع بـ <strong>Private key للمرسل</strong></td><td>عشان إثبات الهوية وعدم الإنكار: المرسل بس اللي يقدر يوقّع، وأي حد يتحقق بالـ Public key بتاعه!</td></tr>
      <tr><td><strong>3. Key Exchange</strong></td><td>الطرفين بيتعاونوا بمفاتيحهم</td><td>عشان يتفقوا على مفتاح جلسة سري مشترك (<code dir="ltr">session key</code>) يستخدموه بعدها في AES.</td></tr>
    </tbody>
  </table>
</div>
<p>سلايد 18 (Table 3.2) بتوضّح إن مش كل خوارزمية بتعمل التلات تطبيقات! مثلاً <strong>RSA</strong> بيعمل التلاتة، لكن <strong>Diffie-Hellman</strong> لتبادل المفاتيح فقط، و<strong>DSS</strong> للتوقيع الرقمي فقط!</p>
`,

16: `
<p>أهم مسألتين عملي في المادة كلها هما <strong>RSA</strong> و<strong>Diffie-Hellman</strong> — وتقدر تتدرب عليهم وتتحقق من أرقامك في تبويب <strong>«المسائل»</strong> في الموقع ده! هنا الشرح النظري الكامل من السلايدات <button type="button" data-go="slide:3:19" class="sref">سلايد 19</button> <button type="button" data-go="slide:3:21" class="sref">سلايد 21</button>.</p>

<h4>1. خوارزمية RSA <button type="button" data-go="slide:3:19" class="sref">سلايد 19</button> <button type="button" data-go="slide:3:20" class="sref">سلايد 20</button></h4>
<div class="deep-box deep-steps">
  <p>• المقياس <strong><code>n = p × q</code></strong> (حيث <code>p, q</code> عددان أوليان مختلفان) مشترك بين المفتاحين.</p>
  <p>• دالة أويلر: <strong><code>φ(n) = (p - 1)(q - 1)</code></strong>.</p>
  <p>• المفتاح العام <strong><code>PU = {e, n}</code></strong> حيث <code>gcd(e, φ(n)) = 1</code>.</p>
  <p>• المفتاح الخاص <strong><code>PR = {d, n}</code></strong> حيث <code>d × e ≡ 1 (mod φ(n))</code>.</p>
  <p>• شرط مهم: الرسالة الرقمية <code>M</code> لازم تكون أصغر من <code>n</code> (<code>0 ≤ M &lt; n</code>).</p>
  <p dir="ltr" style="text-align:center"><strong>التشفير: C = Mᵉ mod n</strong> &nbsp;&nbsp;|&nbsp;&nbsp; <strong>فك التشفير: M = Cᵈ mod n</strong></p>
</div>
<p>السر في أمان RSA إن ضرب <code>p × q</code> سهل جداً، لكن <strong>تحليل <code>n</code> لعوامله الأولية (factorization)</strong> لما يكون رقم ضخم صعب حسابياً جداً!</p>

<h4>2. تبادل مفاتيح Diffie-Hellman (DH) <button type="button" data-go="slide:3:21" class="sref">سلايد 21</button> <button type="button" data-go="slide:3:22" class="sref">سلايد 22</button></h4>
<p>محاضرتنا بتقول إن DH هي <strong>أول خوارزمية مفتاح عام منشورة (<code dir="ltr">first published public-key algorithm</code>)</strong>. انتبه جداً: وظيفتها <strong>مقصورة على تبادل المفاتيح فقط (<code dir="ltr">limited to the exchange of keys</code>)</strong> — ما بتشفّرش رسائل مباشرة!</p>
<div class="deep-box deep-steps">
  <p>1. الطرفين بيتفقوا علناً على عدد أولي <strong><code>p</code></strong> (المقياس) وجذر بدائي <strong><code>g</code></strong> (الأساس).</p>
  <p>2. <strong>Alice</strong> بتختار سر <code>a</code> وبتحسب وترسل علناً: <code>A = gᵃ mod p</code>.</p>
  <p>3. <strong>Bob</strong> بيختار سر <code>b</code> وبيحسب ويرسل علناً: <code>B = gᵇ mod p</code>.</p>
  <p>4. الاتنين بيوصلوا لنفس السر المشترك من غير ما يبعتوه على الشبكة:
  <br><code>K = Bᵃ mod p = Aᵇ mod p = gᵃᵇ mod p</code>.</p>
</div>

<h4>3. حل مثال السلايد خطوة بخطوة <button type="button" data-go="slide:3:23" class="sref">سلايد 23</button> <button type="button" data-go="slide:3:24" class="sref">سلايد 24</button></h4>
<p>المعطيات: <code>p = 7</code>، <code>g = 3</code>، سر الطرف الأول <code>a = 2</code>، سر الطرف التاني <code>b = 5</code>:</p>
<ul>
  <li>القيمة العامة لـ A: <code>3² mod 7 = 9 mod 7 = 2</code>.</li>
  <li>القيمة العامة لـ B: <code>3⁵ mod 7 = 243 mod 7 = 5</code>.</li>
  <li>المفتاح المشترك عند A: <code>5² mod 7 = 25 mod 7 = 4</code>.</li>
  <li>المفتاح المشترك عند B: <code>2⁵ mod 7 = 32 mod 7 = 4</code>. ← <strong>السر المشترك K = 4!</strong></li>
</ul>
`,

17: `
<p>قبل ما ندخل في دوال الهاش، السلايد بتكمّل خوارزميتين مشهورين في المفتاح العام وبعدها بتعمل مدخل مهم لـ <strong>مصادقة الرسالة (<code dir="ltr">Message Authentication</code>)</strong> <button type="button" data-go="slide:3:25" class="sref">سلايد 25</button> <button type="button" data-go="slide:3:27" class="sref">سلايد 27</button>.</p>

<h4>1. معيار التوقيع الرقمي DSS <button type="button" data-go="slide:3:25" class="sref">سلايد 25</button></h4>
<ul>
  <li>بيستخدم دالة هاش <strong><code dir="ltr">SHA-1</code></strong> وبيقدّم خوارزمية توقيع جديدة اسمها <strong><code dir="ltr">DSA (Digital Signature Algorithm)</code></strong>.</li>
  <li>اتقترح في <strong>1991</strong> واتعدّل في <strong>1993</strong> وتاني في <strong>1996</strong>.</li>
  <li><strong>مقارنة سريعة مع RSA:</strong> مصمم ليوفر <strong>وظيفة التوقيع الرقمي فقط</strong> — عكس RSA، ما ينفعش يستخدم للتشفير أو لتبادل المفاتيح!</li>
</ul>

<h4>2. تشفير المنحنيات الإهليلجية ECC <button type="button" data-go="slide:3:26" class="sref">سلايد 26</button></h4>
<ul>
  <li>قائم على تركيب رياضي اسمه <strong>المنحنى الإهليلجي (<code dir="ltr">elliptic curve</code>)</strong>.</li>
  <li><strong>الميزة الكبرى مقابل RSA:</strong> بيدّي <strong>نفس مستوى الأمان بحجم مفتاح أصغر بكتير (<code dir="ltr">far smaller bit size</code>)</strong>، وده بيقلل العبء الحسابي على المعالج والبطارية!</li>
  <li><strong>النقطة المذكورة في السلايد:</strong> مستوى الثقة التاريخي (<code dir="ltr">confidence level</code>) في ECC لسه مش عالي زي RSA (بسبب حداثتها مقارنة بعمر RSA الطويل في كتاب Stallings).</li>
</ul>

<h4>3. طرق تحقيق مصادقة الرسالة (Message Authentication) <button type="button" data-go="slide:3:27" class="sref">سلايد 27</button> <button type="button" data-go="slide:3:28" class="sref">سلايد 28</button> <button type="button" data-go="slide:3:29" class="sref">سلايد 29</button></h4>
<p>المقصود بمصادقة الرسالة (<code dir="ltr">data origin authentication</code>): إن الرسالة <strong>ما اتعدلتش في الطريق (<code dir="ltr">integrity</code>)</strong> وإن المستلم يقدر <strong>يتأكد من مصدرها (<code dir="ltr">source</code>)</strong>. بنحققها عادة بـ <strong>MACs</strong> أو <strong>Authenticated Encryption (AE)</strong> أو <strong>Digital Signatures</strong>.</p>
<div class="compare">
  <table>
    <thead><tr><th>الأسلوب</th><th>إزاي بيشتغل؟</th><th>هل فيه سرية (Confidentiality)؟</th></tr></thead>
    <tbody>
      <tr><td><strong>باستخدام التشفير المتماثل</strong></td><td>لوحده <strong>مش كافي</strong>! لكن لو ضفنا كود كشف أخطاء + رقم تسلسلي + <code dir="ltr">timestamp</code>، المستلم يطمن من عدم التعديل والترتيب وعدم التأخير.</td><td>نعم (لأن الرسالة مشفّرة).</td></tr>
      <tr><td><strong>بدون تشفير الرسالة</strong></td><td>بيتولد <code dir="ltr">authentication tag</code> ويتلحق بالرسالة؛ الرسالة نفسها بتتبعت واضحة وتتقري من غير فك تشفير.</td><td><strong>لا!</strong> (لأن الرسالة مش مشفّرة).</td></tr>
    </tbody>
  </table>
</div>
`,

18: `
<p>لو عايز تضمن إن ملف طوله 2 جيجا ما اتغيرش فيه حرف واحد، مش منطقي تقارن الـ 2 جيجا! بتطلّع له <strong>«بصمة» (<code dir="ltr">fingerprint</code>)</strong> صغيرة حجمها ثابت اسمها <strong><code dir="ltr">Message Digest</code></strong> باستخدام <strong>دالة هاش أحادية الاتجاه (<code dir="ltr">One-way Hash Function</code>)</strong> <button type="button" data-go="slide:3:30" class="sref">سلايد 30</button> <button type="button" data-go="slide:3:32" class="sref">سلايد 32</button>.</p>

<h4>1. تعريف دالة الهاش <button type="button" data-go="slide:3:30" class="sref">سلايد 30</button> <button type="button" data-go="slide:3:31" class="sref">سلايد 31</button></h4>
<p>بتاخد رسالة <code>M</code> <strong>بأي حجم متغير (<code dir="ltr">variable-size</code>)</strong> وتطلّع بصمة <code>H(M)</code> <strong>بحجم ثابت (<code dir="ltr">fixed-size</code>)</strong>. وفرق جوهري جداً في الامتحان: <strong>دالة الهاش العادية ما بتاخدش مفتاح سري (<code dir="ltr">does not take a secret key</code>)!</strong></p>

<h4>2. الخصائص الست لدالة الهاش الآمنة (مهمة جداً للامتحان!) <button type="button" data-go="slide:3:32" class="sref">سلايد 32</button></h4>
<div class="deep-box deep-steps">
  <p><strong>1.</strong> بتشتغل على بيانات بأي حجم (<code dir="ltr">any size</code>).</p>
  <p><strong>2.</strong> بتطلّع خرج بطول ثابت (<code dir="ltr">fixed-length output</code>).</p>
  <p><strong>3.</strong> سهلة الحساب نسبياً لأي <code>x</code> (عملياً في الهاردوير والسوفتوير).</p>
  <p><strong>4. <code dir="ltr">Preimage resistant (One-way)</code>:</strong> لو أديتك البصمة <code>h</code> بس، مستحيل حسابياً تلاقي رسالة <code>x</code> تحقق <code>H(x) = h</code>.</p>
  <p><strong>5. <code dir="ltr">Second preimage resistant (Weak collision resistant)</code>:</strong> لو أديتك رسالة <code>x</code> محددة، مستحيل حسابياً تلاقي رسالة تانية <code>y ≠ x</code> تطلّع نفس بصمتها <code>H(y) = H(x)</code>.</p>
  <p><strong>6. <code dir="ltr">Collision resistant (Strong collision resistant)</code>:</strong> مستحيل حسابياً تلاقي <strong>أي زوج رسالتين</strong> <code>(x, y)</code> (إنت اللي بتختار الاتنين براحتك!) يحققوا <code>H(x) = H(y)</code>.</p>
</div>
<div class="deep-box deep-warn"><strong>فرق ذهبي بين 5 و 6:</strong> في <strong>Weak (Second Preimage)</strong> الرسالة <code>x</code> <em>مفروضة عليك</em> وإنت بتدور على <code>y</code> شبها. في <strong>Strong (Collision)</strong> إنت <em>حر تختار الاتنين</em> <code>x</code> و<code>y</code> — وده أصعب في المقاومة وأسهل على المهاجم (بسبب مفارقة عيد الميلاد!).</div>

<h4>3. إزاي بتتهاجم دوال الهاش؟ <button type="button" data-go="slide:3:33" class="sref">سلايد 33</button></h4>
<ul>
  <li><strong><code dir="ltr">Cryptanalysis</code>:</strong> استغلال نقاط ضعف منطقية/رياضية جوه تصميم الخوارزمية نفسها.</li>
  <li><strong><code dir="ltr">Brute-force attack</code>:</strong> قوتها قصاد الهجوم ده بتعتمد <strong>فقط على طول كود الهاش (<code dir="ltr">length of the hash code</code>)</strong> اللي الخوارزمية بتطلّعه!</li>
</ul>
`
});

/* ================= LECTURE 4 (Lessons 19–25) ================= */
Object.assign(DEEP_NOTES, {
19: `
<p>بعد ما عرفنا يعني إيه دالة هاش وخصائصها الستة في المحاضرة التالتة، المحاضرة الرابعة بتاخدنا جوه أشهر عائلة هاش في التاريخ: <strong><code dir="ltr">SHA (Secure Hash Algorithm)</code></strong>، وبعدين <strong>MAC / HMAC</strong>، و<strong>Digital Signatures</strong>، و<strong>Key Distribution</strong> <button type="button" data-go="slide:4:1" class="sref">سلايد 1</button>.</p>

<h4>1. قصة تطور معيار Secure Hash Standard (SHS) <button type="button" data-go="slide:4:2" class="sref">سلايد 2</button> <button type="button" data-go="slide:4:3" class="sref">سلايد 3</button></h4>
<div class="compare">
  <table>
    <thead><tr><th>الإصدار</th><th>المعيار</th><th>السنة</th><th>أبرز معلومة في السلايد</th></tr></thead>
    <tbody>
      <tr><td><strong>SHA (الأصلي)</strong></td><td><code dir="ltr">FIPS 180</code></td><td>1993</td><td>صممه معهد <strong>NIST</strong> باسم <em>Secure Hash Standard</em>.</td></tr>
      <tr><td><strong>SHA-1</strong></td><td><code dir="ltr">FIPS 180-1</code></td><td>1995</td><td>مبني على <strong>MD4</strong>، بيطلّع بصمة طولها <strong>160 بت</strong>. في <strong>2005</strong> أعلن NIST نيته إيقافه تدريجياً والتحول لـ SHA-2 بحلول 2010.</td></tr>
      <tr><td><strong>SHA-2</strong></td><td><code dir="ltr">FIPS 180-2</code></td><td>2002</td><td>ضاف 3 نسخ أقوى: <strong>SHA-256، SHA-384، SHA-512</strong> عشان تواكب قوة تشفير <strong>AES</strong>. الهيكل شبه SHA-1 لكن مستويات الأمان أعلى بكتير.</td></tr>
    </tbody>
  </table>
</div>

<h4>2. بنية Merkle-Damgård Construction <button type="button" data-go="slide:4:4" class="sref">سلايد 4</button></h4>
<p>طب إزاي دالة هاش بتقدر تاخد رسالة طولها «أي حاجة» (ميجا، جيجا...) وتطلّع بصمة حجمها ثابت؟ بالطريقة العبقرية اللي اسمها <strong><code dir="ltr">Merkle-Damgård</code></strong>! بنقسم الرسالة لكتل بحجم ثابت، وكل كتلة بتدخل على <strong>دالة ضغط (<code dir="ltr">compression function f</code>)</strong> مع خرج الخطوة اللي قبلها (بنبدأ بقيمة ابتدائية ثابتة <code>IV</code>)، لحد ما نوصل لآخر كتلة وتطلع البصمة النهائية الثابتة.</p>
`,

20: `
<p>لو واحد بعت رسالة + هاش من غير أي مفتاح سري، إيه المشكلة؟ المهاجم يقدر يمسك الرسالة، يغيّر فيها، <strong>ويحسب هاش جديد للرسالة المعدّلة</strong>، والمستلم مش هياخد باله! عشان كده سلايد 5 لـ 8 بتشرح التدرج من هاش بدون مفتاح لـ <strong>MAC</strong> لـ <strong>HMAC</strong> <button type="button" data-go="slide:4:5" class="sref">سلايد 5</button> <button type="button" data-go="slide:4:8" class="sref">سلايد 8</button>.</p>

<h4>1. MAC without Key vs MAC with Key vs HMAC <button type="button" data-go="slide:4:5" class="sref">سلايد 5</button> <button type="button" data-go="slide:4:6" class="sref">سلايد 6</button> <button type="button" data-go="slide:4:7" class="sref">سلايد 7</button></h4>
<div class="deep-box">
  <p><strong>• بدون مفتاح (<code dir="ltr">Hash / MDC</code>):</strong> بيكشف الأخطاء غير المقصودة أو التعديل لو البصمة اتبعتت عبر قناة محمية، لكن لوحدها <strong>ما بتثبتش هوية المرسل</strong> لإن أي حد يقدر يحسب نفس الدالة!</p>
  <p><strong>• بمفتاح (<code dir="ltr">MAC — Message Authentication Code</code>):</strong> بندخل <strong>مفتاح سري مشترك</strong> بين المرسل والمستلم جوه حساب التاج (<code dir="ltr">tag = C(K, M)</code>). دلوقتي لو المهاجم غيّر الرسالة، مستحيل يحسب التاج الصح لإنه مش معاه المفتاح <code>K</code>.</p>
  <p><strong>• الـ <code dir="ltr">HMAC</code>:</strong> لما نحب نبني MAC سريع وموثوق باستخدام <strong>دالة هاش جاهزة</strong> (زي SHA-1 أو SHA-256) بدل ما نكتب خوارزمية تشفير جديدة من الصفر — تفاصيله الرياضية في درس 22!</p>
</div>
<p class="muted">السلايد 5–8 بتشير كمان لفيديو توضيحي يشرح الفرق عملياً بالرسومات.</p>
`,

21: `
<p>الجزء ده هو المفضل عند د. حسام في أسئلة الميد والفاينل (أرقام <strong>Digest / Block / Word / Steps</strong>)! ركّز جداً في خطوات <strong>SHA-512</strong> والمعادلات المنطقية بتاعة الـ 80 جولة <button type="button" data-go="slide:4:9" class="sref">سلايد 9</button> <button type="button" data-go="slide:4:14" class="sref">سلايد 14</button>.</p>

<h4>1. الخطوات الخمس لخوارزمية SHA-512 <button type="button" data-go="slide:4:9" class="sref">سلايد 9</button></h4>
<div class="deep-box deep-steps">
  <p><strong>Step 1 — Append padding bits:</strong> نكمل آخر الرسالة بأصفار (بعد بت 1) عشان طولها يوصل لصيغة معينة قبل إضافة الطول.</p>
  <p><strong>Step 2 — Append length:</strong> نضيف الطول الأصلي للرسالة (128 بت في SHA-512) بحيث الإجمالي يبقى من مضاعفات <strong>1024 بت</strong>.</p>
  <p><strong>Step 3 — Initialize hash buffer:</strong> تهيئة متغيرات الحالة/الهاش الثمانية (<code>a..h</code>، كل واحد 64 بت).</p>
  <p><strong>Step 4 — Process in 1024-bit (128-word) blocks:</strong> معالجة الرسالة كتلة بكتلة — ده <strong>«قلب الخوارزمية»</strong> (80 جولة لكل كتلة).</p>
  <p><strong>Step 5 — Output:</strong> خرج الحالة النهائية هو بصمة الهاش النهائية (512 بت).</p>
</div>
<p class="muted">لاحظ إن جدول مقارنة عائلة SHA كله (Table 3.1 من سلايد 10) معروض لك فوق بشكل تفاعلي ملوّن!</p>

<h4>2. تفاصيل دالة الجولة الواحدة (80 Rounds) <button type="button" data-go="slide:4:13" class="sref">سلايد 13</button> <button type="button" data-go="slide:4:14" class="sref">سلايد 14</button></h4>
<p>في كل جولة من الـ <strong>80 جولة</strong>، كل كلمة طولها <strong>64 بت</strong> بتتزحلق مكان وبتعدي على عمليات منطقية بسيطة (<code>AND, NOT, OR, XOR, ROTR</code>) عشان تحقق خاصيتي <strong><code dir="ltr">avalanche &amp; completeness</code></strong>:</p>
<div class="deep-box" dir="ltr" lang="en" style="font-family:Consolas,monospace;font-size:.9rem;line-height:1.9">
  Ch(e,f,g)  = (e AND f) XOR (NOT e AND g)<br>
  Maj(a,b,c) = (a AND b) XOR (a AND c) XOR (b AND c)<br>
  Σ(a) = ROTR(a,28) XOR ROTR(a,34) XOR ROTR(a,39)<br>
  Σ(e) = ROTR(e,14) XOR ROTR(e,18) XOR ROTR(e,41)<br>
  +    = addition modulo 2⁶⁴<br>
  Kt   = 64-bit additive constant<br>
  Wt   = 64-bit word derived from the current block
</div>
<p>ورمز <strong><code>ROTR(a, 28)</code></strong> معناه <strong>تدوير لليمين (<code dir="ltr">right rotation</code>)</strong> للمتغير <code>a</code> (ذو الـ 64 بت) بمقدار <strong>28 خانة</strong>.</p>
<div class="deep-box deep-warn"><strong>ملاحظة دقيقة على سلايد 14:</strong> السلايد كتبت في تعريف <code>Wt</code> إنه مشتق من <em>"current 512-bit input block"</em> (نقل من وصف SHA-1/256)، لكن في الحقيقة (زي ما سلايد 9 وجدول سلايد 10 بيقولوا) حجم الكتلة في <strong>SHA-512</strong> هو <strong>1024 بت</strong>!</div>
`,

22: `
<p>إزاي نحوّل دالة هاش سريعة زي <strong>SHA-1</strong> أو <strong>SHA-256</strong> إلى كود مصادقة رسائل <strong>MAC</strong> محكم؟ ده دور <strong><code dir="ltr">HMAC</code></strong> <button type="button" data-go="slide:4:15" class="sref">سلايد 15</button> <button type="button" data-go="slide:4:16" class="sref">سلايد 16</button>.</p>

<h4>1. ليه بنحتاج HMAC أصلاً؟ <button type="button" data-go="slide:4:15" class="sref">سلايد 15</button></h4>
<ul>
  <li>دوال الهاش التشفيرية بتشتغل <strong>أسرع في السوفتوير</strong> من خوارزميات التشفير التقليدية زي DES.</li>
  <li>لكن مينفعش نستخدم دالة هاش زي SHA-1 مباشرة كـ MAC لإنها <strong>مش بتعتمد على مفتاح سري (<code dir="ltr">does not rely on a secret key</code>)</strong>.</li>
  <li><strong>HMAC</strong> هو الحل اللي كسب أكبر دعم عالمي:
    <br>– صدر رسمياً كمعيار <strong><code dir="ltr">RFC 2104</code></strong>.
    <br>– اتختار كـ <strong>إلزامي التنفيذ (<code dir="ltr">mandatory-to-implement</code>)</strong> جوه <strong>IPsec</strong>.
    <br>– مستخدم كمان في <strong>TLS</strong> و<strong>SET (<code dir="ltr">Secure Electronic Transaction</code>)</strong>.</li>
</ul>

<h4>2. شكل HMAC من جوه (الطبقة الداخلية والخارجية) <button type="button" data-go="slide:4:16" class="sref">سلايد 16</button></h4>
<div class="deep-box">
  <p>بيشتغل بدالة هاش <strong>مرتين (Nested Hashing)</strong> بمفتاح <code>K</code> متظبط بطول الكتلة (<code>K⁺</code>) وثابتين <code>ipad</code> و<code>opad</code>:</p>
  <p dir="ltr" style="text-align:center;font-family:Consolas,monospace"><strong>HMAC(K, M) = H[ (K⁺ ⊕ opad) || H( (K⁺ ⊕ ipad) || M ) ]</strong></p>
  <p>1. <strong>الهاش الداخلي:</strong> <code>K⁺ ⊕ ipad</code> ثم نلزق فيه الرسالة <code>M</code> وندخلهم على <code>H</code>.<br>2. <strong>الهاش الخارجي:</strong> <code>K⁺ ⊕ opad</code> ثم نلزق فيه نتيجة الهاش الداخلي وندخلهم تاني على <code>H</code> فتطلع قيمة HMAC النهائية!</p>
</div>
`,

23: `
<p>نبدأ دلوقتي موضوع حيوي جداً في عالمنا: <strong>التوقيع الرقمي (<code dir="ltr">Digital Signature</code>)</strong> — النظير الإلكتروني للتوقيع على الورق! <button type="button" data-go="slide:4:17" class="sref">سلايد 17</button> <button type="button" data-go="slide:4:21" class="sref">سلايد 21</button></p>

<h4>1. فكرة التوقيع والتحقق <button type="button" data-go="slide:4:18" class="sref">سلايد 18</button> <button type="button" data-go="slide:4:19" class="sref">سلايد 19</button></h4>
<p>المرسل بيستخدم <strong>خوارزمية توقيع (<code dir="ltr">signing algorithm</code>)</strong> لتوقيع الرسالة، وبيبعت <strong>الرسالة + التوقيع</strong> للمستلم. المستلم بيطبق <strong>خوارزمية التحقق (<code dir="ltr">verifying algorithm</code>)</strong> على الاتنين مع بعض: لو النتيجة <code>true</code> تتقبل الرسالة، غير كده تترفض فوراً!</p>

<h4>2. أنـهي مفتاح بيتستخدم في التوقيع وأنهي في التحقق؟ <button type="button" data-go="slide:4:20" class="sref">سلايد 20</button></h4>
<div class="deep-box deep-warn">
  <p><strong>احفظ القاعدة الذهبية دي (بتلخبط ناس كتير مع التشفير!):</strong></p>
  <p>• <strong>في التوقيع الرقمي:</strong> الموقّع (<code dir="ltr">signer</code>) بيوقّع بـ <strong>مفتاحه الخاص (<code dir="ltr">his/her PRIVATE key</code>)</strong>، وأي حد بيتحقق بـ <strong>المفتاح العام للموقّع (<code dir="ltr">signer's PUBLIC key</code>)</strong>.</p>
  <p>• <em>السبب منطقي جداً:</em> الموقّع بس هو اللي معاه المفتاح الخاص فمحدش غيره يقدر يوقّع باسمه، وأي حد يقدر يشوف المفتاح العام ويتأكد إن التوقيع صح!</p>
</div>

<h4>3. ليه بنوقّع الـ Digest مش الرسالة كلها؟ <button type="button" data-go="slide:4:21" class="sref">سلايد 21</button></h4>
<p>توقيع ملف طوله 50 ميجا بمفتاح عام هيبقى بطيء جداً جداً! الحل هو <strong><code dir="ltr">Signing the Digest</code></strong>: بنمرر الرسالة الأول على دالة هاش فتطلع بصمة صغيرة ثابتة (<code dir="ltr">message digest</code>)، وبعدين نوقّع <strong>البصمة دي بس</strong>. وعند المستلم، بيفك توقيع البصمة ويحسب هاش الرسالة اللي وصلته ويقارن الاتنين!</p>
`,

24: `
<p>السلايدات دي بتجاوب سؤالين مهمين جداً في الامتحان: <strong>التوقيع الرقمي لوحده بيوفر إيه من الخدمات الأمنية؟</strong> و<strong>إزاي بننفذه باستخدام RSA؟</strong> <button type="button" data-go="slide:4:22" class="sref">سلايد 22</button> <button type="button" data-go="slide:4:26" class="sref">سلايد 26</button></p>

<h4>1. الخدمات الأمنية الأربع وعلاقتها بالتوقيع الرقمي <button type="button" data-go="slide:4:22" class="sref">سلايد 22</button> <button type="button" data-go="slide:4:23" class="sref">سلايد 23</button> <button type="button" data-go="slide:4:24" class="sref">سلايد 24</button></h4>
<div class="deep-box">
  <p>التوقيع الرقمي بيوفر <strong>بشكل مباشر 3 خدمات فقط</strong>:</p>
  <p>1. <strong><code dir="ltr">Message Authentication</code></strong> (إثبات مصدر الرسالة).<br>
     2. <strong><code dir="ltr">Message Integrity</code></strong> (ضمان عدم تعديل الرسالة).<br>
     3. <strong><code dir="ltr">Nonrepudiation</code></strong> (عدم الإنكار — وممكن يتم باستخدام <strong>طرف ثالث موثوق <code dir="ltr">trusted party</code></strong>).</p>
  <p style="margin-top:8px">أما الخدمة الرابعة — <strong>4. <code dir="ltr">Confidentiality</code> (السرية)</strong> — التوقيع الرقمي <strong>ما بيوفرهاش لوحده!</strong> لازم نعمل معاها <strong>تشفير وفك تشفير</strong> (مثلاً في سلايد 24: Alice <strong>بتوقّع</strong> بمفتاحها الخاص الأول، وبعدين <strong>بتشفّر</strong> الرسالة والتوقيع بمفتاح Bob العام; ولما توصل لـ Bob، بيفك التشفير الأول بمفتاحه الخاص ثم يتحقق من التوقيع بمفتاح Alice العام).</p>
</div>

<h4>2. مخطط RSA للتوقيع الرقمي <button type="button" data-go="slide:4:25" class="sref">سلايد 25</button> <button type="button" data-go="slide:4:26" class="sref">سلايد 26</button></h4>
<ul>
  <li><strong>توليد المفاتيح:</strong> نفسه بالظبط زي RSA للتشفير (<code>n = p×q</code>، <code>φ(n) = (p-1)(q-1)</code>). القيمة <strong><code>d</code> خاصة (<code dir="ltr">private</code>)</strong>، والقيمتين <strong><code>e</code> و<code>n</code> عامتين (<code dir="ltr">public</code>)</strong>.</li>
  <li><strong>التوقيع (بمفتاح المرسل الخاص):</strong> <code dir="ltr">S = Mᵈ mod n</code> (أو على البصمة <code>H(M)ᵈ mod n</code>).</li>
  <li><strong>التحقق (بمفتاح المرسل العام):</strong> المستلم يحسب <code dir="ltr">M' = Sᵉ mod n</code> ويقارنها بالرسالة (أو البصمة) قبل القبول!</li>
</ul>
`,

25: `
<p>عشان التشفير المتماثل يشتغل، الطرفين لازم يتشاركوا نفس المفتاح السري — ولازم كمان يغيّروه باستمرار عشان لو مفتاح اتسرب ما يكشفش كل البيانات! <strong>طب إزاي نوصل المفتاح للطرفين بأمان؟</strong> ده علم <strong>توزيع المفاتيح (<code dir="ltr">Key Distribution</code>)</strong> <button type="button" data-go="slide:4:28" class="sref">سلايد 28</button>.</p>

<h4>1. الأربع طرق لتوزيع مفتاح متماثل بين A و B <button type="button" data-go="slide:4:29" class="sref">سلايد 29</button></h4>
<ol>
  <li><strong>A</strong> يختار المفتاح ويسلّمه <strong>يدوياً/فيزيائياً</strong> لـ <strong>B</strong>.</li>
  <li><strong>طرف ثالث</strong> يختار المفتاح ويسلّمه <strong>يدوياً/فيزيائياً</strong> لـ A و B.</li>
  <li>لو A و B عندهم مفتاح قديم وحديث، واحد منهم يشفر المفتاح <strong>الجديد باستخدام القديم</strong> ويبعته للتاني.</li>
  <li>لو كل من A و B عنده قناة مشفرة مع <strong>طرف ثالث C</strong>، الطرف C يوصّل المفتاح عبر القنوات المشفرة دي لـ A و B (دي فكرة الـ KDC / Kerberos!).</li>
</ol>

<h4>2. بروتوكول Kerberos <button type="button" data-go="slide:4:30" class="sref">سلايد 30</button></h4>
<ul>
  <li>خدمة توزيع مفاتيح ومصادقة مستخدمين طُوّرت في جامعة <strong>MIT</strong>.</li>
  <li>بتوفر سيرفر مصادقة مركزي بيوثّق المستخدمين للسيرفرات والسيرفرات للمستخدمين.</li>
  <li><strong>تريكة امتحان مضمونة:</strong> Kerberos بيعتمد <strong>حصرياً على التشفير المتماثل (<code dir="ltr">exclusively on symmetric encryption</code>)</strong> وما بيستخدمش التشفير بالمفتاح العام خالص!</li>
  <li>نسختين: <strong>Version 4</strong> (لسه موجودة بس بتُستبدل) و<strong>Version 5</strong> (صلحت عيوب v4 وصدرت كـ <strong><code dir="ltr">RFC 4120</code></strong>).</li>
</ul>

<h4>3. الطرق الحالية: Classical vs Quantum Key Distribution (QKD) <button type="button" data-go="slide:4:31" class="sref">سلايد 31</button> <button type="button" data-go="slide:4:32" class="sref">سلايد 32</button></h4>
<div class="compare">
  <table>
    <thead><tr><th>الطريقة</th><th>أهم البروتوكولات والآلية</th><th>ملاحظات مهمة</th></tr></thead>
    <tbody>
      <tr><td><strong>Classical (المعيار السائد)</strong></td><td><strong>DH &amp; ECDH</strong> (اتفاق رياضي عبر قناة غير آمنة)، <strong>PKI &amp; RSA</strong> (مصادقة وتبادل مفتاح جلسة زي TLS)، و<strong>Kerberos</strong> (تذاكر وطرف موثوق في الشبكات الداخلية).</td><td>قائم على صعوبة المسائل الرياضية.</td></tr>
      <tr><td><strong>QKD (الكمّي الناشئ)</strong></td><td>زي بروتوكول <strong><code dir="ltr">BB84</code></strong>: Alice و Bob بيبعتوا <strong>فوتونات مفردة</strong> باستقطاب ضوئي عبر قناة بصرية.</td><td>لو Eve حاولت تتنصت، <strong>نظرية عدم الاستنساخ (<code dir="ltr">no-cloning</code>)</strong> و<strong>مبدأ عدم اليقين لهايزنبرغ</strong> بيخلّوا حالة الفوتونات تتلخبط فيظهر معدل خطأ مكشوف!</td></tr>
    </tbody>
  </table>
</div>
<div class="deep-box"><strong>وضع QKD حالياً (سلايد 32):</strong> رغم إن بعض الجهات الحكومية والمالية بتجربه، وكالة <strong>NSA</strong> <em>ما بتوصيش</em> بيه كمعيار وحيد لكل الأنظمة بسبب تكلفته العالية، وحدود المسافة، وغياب المصادقة المدمجة للمصدر. بدلاً من كده، الصناعة بتتحول حالياً نحو <strong><code dir="ltr">Post-Quantum Cryptography (PQC)</code></strong> — خوارزميات رياضية محصّنة ضد الكمبيوترات الكمّية!</div>
`
});

/* ================= LECTURE 5 (Lessons 26–31) ================= */
Object.assign(DEEP_NOTES, {
26: `
<p>من المحاضرة 5 بندخل في بروتوكولات الإنترنت الحقيقية (مقتبسة من كتاب <strong>Kurose &amp; Ross Chapter 8</strong>). وأول تطبيق عملي بنؤمّنه هو <strong>البريد الإلكتروني الآمن (<code dir="ltr">Secure E-mail</code>)</strong> <button type="button" data-go="slide:5:3" class="sref">سلايد 3</button> <button type="button" data-go="slide:5:6" class="sref">سلايد 6</button>.</p>

<h4>1. الحالة الأولى: السرية فقط (Confidentiality) <button type="button" data-go="slide:5:3" class="sref">سلايد 3</button> <button type="button" data-go="slide:5:4" class="sref">سلايد 4</button></h4>
<div class="deep-box deep-steps">
  <p><strong>عند Alice (المرسل):</strong> بتولّد مفتاح جلسة متماثل عشوائي <code>K_S</code> ← بتشفّر الرسالة بيه <code>K_S(m)</code> (عشان الكفاءة والسرعة) ← بتشفّر <code>K_S</code> نفسه بمفتاح Bob العام <code>K_B⁺(K_S)</code> ← بتبعت الاتنين لـ Bob.</p>
  <p><strong>عند Bob (المستلم):</strong> بيستخدم مفتاحه الخاص <code>K_B⁻</code> عشان يفك <code>K_B⁺(K_S)</code> ويجيب <code>K_S</code> ← وبعدين يستخدم <code>K_S</code> عشان يفك <code>K_S(m)</code> ويقرأ الرسالة <code>m</code>!</p>
</div>

<h4>2. الحالة الثانية: السلامة والمصادقة فقط (Integrity &amp; Authentication) <button type="button" data-go="slide:5:5" class="sref">سلايد 5</button></h4>
<p>Alice بتحسب هاش الرسالة <code>H(m)</code>، وبتوقّعه بمفتاحها الخاص <code>K_A⁻(H(m))</code>، وبتبعت <strong>الرسالة واضحة (في العلن <code dir="ltr">in the clear</code>) + التوقيع الرقمي</strong>. Bob بيحسب <code>H(m)</code> من الرسالة وبيفك التوقيع بمفتاح Alice العام <code>K_A⁺</code> ويقارن الاتنين!</p>

<h4>3. الحالة الثالثة: السرية + السلامة + المصادقة معاً! <button type="button" data-go="slide:5:6" class="sref">سلايد 6</button></h4>
<p>بندمج الاتنين مع بعض! Alice بتستخدم <strong>3 مفاتيح</strong>:</p>
<ol>
  <li><strong>مفتاحها الخاص <code>K_A⁻</code></strong> عشان توقّع <code>H(m)</code>.</li>
  <li><strong>مفتاح متماثل جديد <code>K_S</code></strong> عشان تشفّر (الرسالة + التوقيع معاً).</li>
  <li><strong>مفتاح Bob العام <code>K_B⁺</code></strong> عشان تشفّر <code>K_S</code>.</li>
</ol>
<div class="deep-box"><strong>سؤال السلايد 6 (ما هي خطوات Bob؟):</strong> Bob بيعمل العكس بالترتيب: يفك <code>K_S</code> بمفتاحه الخاص <code>K_B⁻</code> ← يفك تشفير (الرسالة + التوقيع) باستخدام <code>K_S</code> ← يفك التوقيع بمفتاح Alice العام <code>K_A⁺</code> ← يحسب <code>H(m)</code> ويقارنه بالتأكد من التطابق!</div>
`,

27: `
<p>دلوقتي بنطلع من الإيميل لتأمين اتصالات الويب والـ TCP نفسها: <strong><code dir="ltr">SSL vs TLS</code></strong> <button type="button" data-go="slide:5:8" class="sref">سلايد 8</button> <button type="button" data-go="slide:5:10" class="sref">سلايد 10</button>.</p>

<h4>1. المقارنة الكاملة بين SSL و TLS <button type="button" data-go="slide:5:9" class="sref">سلايد 9</button></h4>
<div class="compare">
  <table>
    <thead><tr><th>وجه المقارنة</th><th>SSL (Secure Sockets Layer)</th><th>TLS (Transport Layer Security)</th></tr></thead>
    <tbody>
      <tr><td><strong>الإصدارات</strong></td><td>1.0, 2.0, 3.0 — <strong>كلها متوقفة (deprecated)</strong>.</td><td>1.0, 1.1, 1.2, 1.3 — <strong>النشط حالياً 1.2 و 1.3</strong>.</td></tr>
      <tr><td><strong>الخوارزميات</strong></td><td>بيدعم خوارزميات قديمة فيها ثغرات معروفة.</td><td>بيستخدم خوارزميات متطورة، وحذف دعم خوارزمية <strong>Fortezza</strong>.</td></tr>
      <tr><td><strong>التحقق من السلامة</strong></td><td>بيستخدم بروتوكولات <strong>MAC</strong>.</td><td>بيستخدم بروتوكولات <strong>HMAC</strong>.</td></tr>
      <tr><td><strong>الـ Handshake والأداء</strong></td><td>أبطأ وأعقد وأقل موثوقية.</td><td>أبسط، أسرع، أعلى موثوقية وLatency أقل.</td></tr>
      <tr><td><strong>طريقة التأسيس</strong></td><td>حسب السلايد: <em>Establishes connection using a port</em>.</td><td>حسب السلايد: <em>Establishes connection using protocol</em>.</td></tr>
    </tbody>
  </table>
</div>

<h4>2. نظرة عامة على TLS وتاريخه <button type="button" data-go="slide:5:10" class="sref">سلايد 10</button></h4>
<ul>
  <li>مكانه <strong>فوق طبقة النقل (<code dir="ltr">above transport layer</code>)</strong> — يعني مع كل المتصفحات والسيرفرات في <strong>HTTPS على منفذ 443</strong>.</li>
  <li>بيجمع كل اللي اتعلمناه في الكورس: <strong>سرية</strong> (تشفير متماثل) + <strong>سلامة</strong> (هاش) + <strong>مصادقة</strong> (مفتاح عام).</li>
  <li>إلغاء دعم SSL تم رسمياً سنة <strong>2015</strong>، و<strong>TLS 1.3</strong> نزل سنة <strong>2018</strong>.</li>
</ul>
<div class="deep-box deep-warn"><strong>ملاحظة خطأ مطبعي في السلايد (10):</strong> السلايد كتبت رقم الـ RFC الخاص بـ TLS 1.3 على إنه <code dir="ltr">RFC 8846</code>، لكن الرقم الرسمي الصحيح عالمياً هو <strong><code dir="ltr">RFC 8446</code></strong>! (خليك عارف الاتنين احتياطي).</div>
`,

28: `
<p>عشان نفهم TLS الحقيقي من غير ما نتوه في التفاصيل، Kurose &amp; Ross بنوا لنا بروتوكول تعليمي مبسط اسمه <strong><code dir="ltr">Toy TLS (t-tls)</code></strong> بيوضح 4 حاجات لازم أي TLS يوفرها <button type="button" data-go="slide:5:11" class="sref">سلايد 11</button> <button type="button" data-go="slide:5:14" class="sref">سلايد 14</button>:</p>
<ol>
  <li><strong>Handshake:</strong> Alice و Bob يتحققوا من بعض ويتفقوا على سر مشترك.</li>
  <li><strong>Key Derivation:</strong> يطلعوا من السر المشترك مجموعة مفاتيح منفصلة.</li>
  <li><strong>Data Transfer:</strong> نقل مستمر على شكل سلسلة من الـ <strong>records</strong> (مش مجرد رسالة واحدة).</li>
  <li><strong>Connection Closure:</strong> رسائل خاصة لقفل الاتصال بأمان.</li>
</ol>

<h4>1. مراحل t-tls Handshake الأولية <button type="button" data-go="slide:5:13" class="sref">سلايد 13</button></h4>
<div class="deep-box deep-steps">
  <p>1. Bob بيفتح اتصال TCP الأول (<code>SYN → SYNACK → ACK</code>).</p>
  <p>2. بيبعت <code>t-tls hello</code> ← Alice بترد بـ <strong>شهادتها الرقمية ومفتاحها العام</strong> عشان Bob يتأكد إنها Alice فعلاً.</p>
  <p>3. Bob بيولّد <strong>مفتاح سري رئيسي (<code dir="ltr">Master Secret — MS</code>)</strong>، بيشفّره بمفتاح Alice العام (<code>EMS = K_B⁺(MS)</code> — في الرسمة) ويبعته لـ Alice.</p>
  <p><strong>العيب/التحدي:</strong> الموضوع خد <strong>3 RTT</strong> (شاملين TCP handshake) قبل ما العميل يبدأ يستقبل أول بايت بيانات!</p>
</div>

<h4>2. ليه بنشتق 4 مفاتيح منفصلة باستخدام KDF؟ <button type="button" data-go="slide:5:14" class="sref">سلايد 14</button></h4>
<p>قاعدة ذهبية في الأمن: <strong>غلط تستخدم نفس المفتاح لأكثر من وظيفة تشفيرية!</strong> عشان كده بندخّل الـ <code>Master Secret</code> (وممكن بيانات عشوائية إضافية) على <strong>دالة اشتقاق مفاتيح (<code dir="ltr">KDF — Key Derivation Function</code>)</strong> فتطلع لنا <strong>4 مفاتيح مختلفة</strong>:</p>
<ul>
  <li><strong><code>Kc</code>:</strong> مفتاح تشفير البيانات من العميل للسيرفر (<code dir="ltr">client → server</code>).</li>
  <li><strong><code>Mc</code>:</strong> مفتاح الـ MAC من العميل للسيرفر.</li>
  <li><strong><code>Ks</code>:</strong> مفتاح تشفير البيانات من السيرفر للعميل (<code dir="ltr">server → client</code>).</li>
  <li><strong><code>Ms</code>:</strong> مفتاح الـ MAC من السيرفر للعميل.</li>
</ul>
`,

29: `
<p>إزاي <strong>t-tls</strong> بيشفّر البيانات اللي رايحة على TCP؟ وبيمنع إزاي المهاجم إنه يبدّل ترتيبها أو يقطع الاتصال بدري؟ <button type="button" data-go="slide:5:15" class="sref">سلايد 15</button> <button type="button" data-go="slide:5:17" class="sref">سلايد 17</button></p>

<h4>1. ليه بنقسّم تيار TCP إلى Records؟ <button type="button" data-go="slide:5:15" class="sref">سلايد 15</button></h4>
<p>TCP بيشوف البيانات كـ <strong>تيار بايتات متصل (<code dir="ltr">byte stream</code>)</strong>. تخيل لو حطينا الـ MAC في آخر الاتصال كله — وقتها المستلم مش هيقدر يتحقق من سلامة أي حرف إلا بعد ما الاتصال يخلص! الحل: بنقطّع التيار إلى سلسلة من الـ <strong><code dir="ltr">records</code></strong>، وكل record فيه <strong>الطول + البيانات + MAC</strong> معمول بـ <code>Mc</code>، وبعدين يتشفّر كله بـ <code>Kc</code>: <code dir="ltr">Kc( length | data | MAC )</code> — كده المستلم يفحص ويتصرف في كل record أول ما يوصل!</p>

<h4>2. هجمات التلاعب بالترتيب وReplay والحل <button type="button" data-go="slide:5:16" class="sref">سلايد 16</button></h4>
<ul>
  <li><strong>هجوم إعادة الترتيب (<code dir="ltr">re-ordering</code>):</strong> مهاجم في النص يلعب في أرقام تسلسل TCP (اللي مش متشفّرة في الهيدر!) فيقلب ترتيب الـ segments.</li>
  <li><strong>هجوم إعادة الإرسال (<code dir="ltr">replay</code>):</strong> يعيد إرسال حزمة قديمة سليمة.</li>
  <li><strong>الحل في TLS:</strong> بنضيف <strong>أرقام تسلسل خاصة بـ TLS (<code dir="ltr">TLS sequence numbers</code>)</strong> وبندخلها جوه حساب الـ MAC نفسه، وكمان بنستخدم <strong><code dir="ltr">nonce</code></strong> (رقم عشوائي يُستخدم مرة واحدة فقط في الـ handshake) لمنع الـ replay!</li>
</ul>

<h4>3. هجوم القطع (Truncation Attack) وحقل type <button type="button" data-go="slide:5:17" class="sref">سلايد 17</button></h4>
<div class="deep-box">
  <p><strong>المشكلة:</strong> مهاجم يزوّر رسالة قفل اتصال TCP (<code dir="ltr">FIN</code>) بدري، فيفتكر أحد الطرفين (أو الاتنين) إن البيانات خلصت وإن اللي وصله أقل من الحقيقي!</p>
  <p><strong>الحل:</strong> إضافة حقل <strong><code dir="ltr">type</code></strong> جوه كل record: <strong><code>type = 0</code> للبيانات</strong> و<strong><code>type = 1</code> لقفل الاتصال (<code dir="ltr">close</code>)</strong>. وبيتعمل الـ MAC على: <strong>(data + type + sequence #)</strong>! والشكل النهائي: <code dir="ltr">Kc( length | type | data | MAC )</code>.</p>
</div>
`,

30: `
<p>سلايد 18 و 19 بيوضحوا التطور الحديث في الويب مع <strong>HTTP/3 + QUIC</strong> وطريقة تبسيط خيارات التشفير في <strong>TLS 1.3</strong> <button type="button" data-go="slide:5:18" class="sref">سلايد 18</button> <button type="button" data-go="slide:5:19" class="sref">سلايد 19</button>.</p>

<h4>1. مكان TLS مع HTTP/2 و HTTP/3 (QUIC) <button type="button" data-go="slide:5:18" class="sref">سلايد 18</button></h4>
<div class="compare">
  <table dir="ltr" lang="en">
    <thead><tr><th>Layer</th><th>HTTP 1.0 / 2 (plain)</th><th>HTTP/2 over TLS</th><th>HTTP/3 (Modern)</th></tr></thead>
    <tbody>
      <tr><th>Application</th><td>HTTP 1.0 / HTTP/2</td><td>HTTP/2</td><td>HTTP/2 (slimmed)</td></tr>
      <tr><th>Security</th><td>—</td><td>TLS</td><td rowspan="2" style="background:var(--brandwash);color:var(--brand);font-weight:700">QUIC (includes TLS)</td></tr>
      <tr><th>Transport</th><td>TCP</td><td>TCP</td></tr>
      <tr><th>Transport Base</th><td>—</td><td>—</td><td>UDP</td></tr>
      <tr><th>Network</th><td>IP</td><td>IP</td><td>IP</td></tr>
    </tbody>
  </table>
</div>
<p>الفرق الجميل: في <strong>HTTP/3</strong>، بروتوكول <strong>QUIC</strong> شغال فوق <strong>UDP</strong> ومُدمج جواه <strong>TLS</strong> مباشرة — يعني اتصال أسرع ومرونة أعلى!</p>

<h4>2. يعني إيه Cipher Suite؟ وإيه الجديد في TLS 1.3؟ <button type="button" data-go="slide:5:19" class="sref">سلايد 19</button></h4>
<p><strong><code dir="ltr">Cipher Suite</code></strong> هي «قائمة/حزمة» الخوارزميات المستخدمة في: توليد المفاتيح، التشفير، الـ MAC، والتوقيع الرقمي. قارن بين TLS 1.2 (2008) و TLS 1.3 (2018):</p>
<ul>
  <li><strong>عدد الاختيارات:</strong> اتقلّص من <strong>37 اختيار في TLS 1.2</strong> إلى <strong>5 اختيارات فقط في TLS 1.3</strong> (لإزالة الخوارزميات الضعيفة).</li>
  <li><strong>تبادل المفاتيح:</strong> TLS 1.3 <strong>بيشترط Diffie-Hellman (DH)</strong> فقط (مش DH أو RSA زي القديم).</li>
  <li><strong>التشفير والمصادقة:</strong> بقى بيستخدم <strong><code dir="ltr">Authenticated Encryption (AEAD)</code></strong> (دمج التشفير والمصادقة في خطوة واحدة) بدل ما يعملهم ورا بعض (<code dir="ltr">serial</code>).</li>
  <li><strong>4 من أصل 5 اختيارات مبنية على AES</strong>، والهاش في HMAC هو <strong>SHA-256 أو SHA-384</strong>.</li>
</ul>
<div class="deep-box deep-warn"><strong>ملاحظة خطأ مطبعي في السلايد (19):</strong> مكتوب في السلايد <em>"SHA (256 or 284)"</em> — المقصود الصحيح هو <strong><code dir="ltr">SHA-384</code></strong>!</div>
`,

31: `
<p>أجمل ميزة في <strong>TLS 1.3</strong> إنه خلّى المصافحة أسرع بكتير — وفرقت بين حالتين مشهورين جداً في الامتحان: <strong><code dir="ltr">1-RTT</code></strong> و<strong><code dir="ltr">0-RTT</code></strong> <button type="button" data-go="slide:5:20" class="sref">سلايد 20</button> <button type="button" data-go="slide:5:21" class="sref">سلايد 21</button>.</p>

<h4>1. مصافحة TLS 1.3 العادية: 1 RTT <button type="button" data-go="slide:5:20" class="sref">سلايد 20</button></h4>
<div class="deep-box deep-steps">
  <p><strong>1. Client Hello:</strong> العميل <em>بيخمّن</em> بروتوكول ومعاملات DH، وبيبعت قائمة الـ cipher suites اللي بيدعمها.</p>
  <p><strong>2. Server Hello:</strong> السيرفر بيختار الـ cipher suite ومعاملات DH، وبيبعت <strong>شهادته الموقعة (<code dir="ltr">server-signed certificate</code>)</strong>.</p>
  <p><strong>3. العميل:</strong> بيتحقق من شهادة السيرفر، بيولّد المفتاح المشترك، ويقدر <strong>فوراً</strong> يبعت طلب التطبيق (مثلاً <code>HTTPS GET</code>)!</p>
</div>

<h4>2. الاستئناف السريع: 0 RTT (Early Data) وخطره! <button type="button" data-go="slide:5:21" class="sref">سلايد 21</button></h4>
<ul>
  <li>لما العميل والسيرفر يكونوا اتكلموا قبل كده وبيعملوا <strong>استئناف (<code dir="ltr">resuming earlier connection</code>)</strong>، العميل بيبعت <strong>بيانات تطبيق مشفرة</strong> جوه أول رسالة <code>client hello</code> نفسها!</li>
  <li>التشفير بيتم باستخدام <strong><code dir="ltr">resumption master secret</code></strong> من الاتصال السابق، والسيرفر يقدر يرد ببيانات في الـ <code>server hello</code>.</li>
  <li><strong>الثغرة الخطيرة (سؤال امتحان!):</strong> بيانات الـ <strong>0-RTT عرضة لهجمات <code dir="ltr">replay attacks</code>!</strong> عشان كده مسموح بيها <strong>فقط</strong> للطلبات اللي مش بتغيّر حالة السيرفر (زي قراءة صفحة <strong>HTTP GET</strong>)، ومش مناسبة لعمليات التحويل المالي أو تعديل البيانات!</li>
</ul>
`
});

/* ================= LECTURE 6 (Lessons 32–38) ================= */
Object.assign(DEEP_NOTES, {
32: `
<p>ننزل دلوقتي لطبقة الشبكة (Network Layer)! المحاضرة السادسة بتتكلم عن <strong>VPN</strong> (مصدر King Saud University) وبعدين <strong>IPsec</strong> (مصدر Kurose &amp; Ross) <button type="button" data-go="slide:6:1" class="sref">سلايد 1</button> <button type="button" data-go="slide:6:3" class="sref">سلايد 3</button>.</p>

<h4>1. يعني إيه VPN؟ ومميزاته وعيوبه <button type="button" data-go="slide:6:3" class="sref">سلايد 3</button> <button type="button" data-go="slide:6:4" class="sref">سلايد 4</button> <button type="button" data-go="slide:6:5" class="sref">سلايد 5</button></h4>
<p>الـ <strong><code dir="ltr">Virtual Private Network (VPN)</code></strong> تقنية بتعمل اتصال آمن ومشفّر فوق شبكة أقل أماناً (زي الإنترنت)، عشان تسمح للمستخدمين عن بُعد والفروع إنهم يوصلوا لموارد الشركة بأمان.</p>
<ul>
  <li><strong>المميزات (Advantages):</strong> الوصول للـ Intranet من بعيد، <strong>توفير التكاليف (<code dir="ltr">cost savings</code>)</strong>، وتوفير مستوى الأمان المناسب لما البنية الأساسية للشبكة ما تقدرش توفره لوحدها.</li>
  <li><strong>العيوب (الأداء بيتأثر بـ):</strong> سرعة إنترنت المستخدم، نوع البروتوكولات اللي بيستخدمها مزود الخدمة (<code dir="ltr">ISP</code>)، نوع التشفير اللي الـ VPN بيستخدمه، وضعف جودة الخدمة (<code dir="ltr">QoS</code>) وظروف خارج سيطرة الـ IT.</li>
</ul>

<h4>2. مكونات الـ VPN الأربعة + فكرة الـ Tunneling <button type="button" data-go="slide:6:6" class="sref">سلايد 6</button> <button type="button" data-go="slide:6:7" class="sref">سلايد 7</button></h4>
<p>أي VPN بيقوم على 4 عناصر: <strong>اتصالين</strong> (واحد بالإنترنت وواحد بالـ VPN)، <strong>Datagrams</strong> (بيانات + مرسل + مستلم)، <strong>Firewalls</strong> (بتسمح للمصرّح لهم يعدوا)، و<strong>Protocols</strong> (بتبني الأنفاق).</p>
<div class="deep-box">
  <p><strong>يعني إيه Tunneling؟</strong> اتصال افتراضي نقطة لنقطة (<code dir="ltr">virtual point-to-point</code>) عبر شبكة عامة، بينقل <strong>حزم مغلفة (<code dir="ltr">encapsulated datagrams</code>)</strong>: الـ datagram الأصلية بتتشفّر وتتغلف <strong>جوه منطقة البيانات (<code dir="ltr">data area</code>)</strong> بتاعة datagram خارجية جديدة ليها هيدر جديد!</p>
</div>

<h4>3. التشفير وأشهر 5 بروتوكولات VPN <button type="button" data-go="slide:6:8" class="sref">سلايد 8</button> <button type="button" data-go="slide:6:9" class="sref">سلايد 9</button></h4>
<p>الـ VPN بيستخدم التشفير المتماثل + المفتاح العام + التوقيع الرقمي للمصادقة. والبروتوكولات الخمسة المذكورة في سلايد 9 هي: <strong><code dir="ltr">IPsec</code></strong>، و<strong><code dir="ltr">SSL/TLS</code></strong>، و<strong><code dir="ltr">PPTP</code></strong>، و<strong><code dir="ltr">L2TP</code></strong>، و<strong><code dir="ltr">OpenVPN</code></strong>.</p>
`,

33: `
<p>في عالم الشبكات بنفرّق بين نوعين أساسيين من الـ VPN حسب مين اللي بيتصل بمين <button type="button" data-go="slide:6:10" class="sref">سلايد 10</button> <button type="button" data-go="slide:6:16" class="sref">سلايد 16</button>:</p>

<div class="compare">
  <table>
    <thead><tr><th>وجه المقارنة</th><th>Remote-Access VPN</th><th>Site-to-Site VPN</th></tr></thead>
    <tbody>
      <tr><td><strong>مين بيتصل؟</strong></td><td><strong>مستخدم فردي</strong> (لابتوب أو موبايل) بيتصل بشبكة الشركة الخاصة.</td><td><strong>مكاتب وفروع ثابتة</strong> (<code dir="ltr">fixed locations</code>) بتتصل ببعض عبر الإنترنت.</td></tr>
      <tr><td><strong>إزاي بيشتغل؟</strong></td><td>برنامج <code dir="ltr">VPN client</code> على جهاز المستخدم يتصل بـ <code dir="ltr">VPN gateway</code>، يوثق هويته، ثم يوصل للسيرفرات والطابعات كأنه قاعد جوه الشركة!</td><td>بيوسّع شبكة الشركة وبيخلّي الإنترنت «قناة وصل» (<code dir="ltr">conduit</code>) بين الفروع والمقر الرئيسي.</td></tr>
      <tr><td><strong>البروتوكول الغالب</strong></td><td><strong>IPsec</strong> أو <strong>SSL</strong>.</td><td>أغلبها بيستخدم <strong>IPsec</strong>.</td></tr>
    </tbody>
  </table>
</div>

<h4>أمثلة القطاعات اللي بتستخدم VPN (سلايد 17) <button type="button" data-go="slide:6:17" class="sref">سلايد 17</button></h4>
<ul>
  <li><strong>Healthcare:</strong> نقل بيانات المرضى السرية بين المرافق الطبية.</li>
  <li><strong>Manufacturing:</strong> السماح للموردين يشوفوا المخزون والعملاء يشتروا بأمان.</li>
  <li><strong>Retail:</strong> نقل بيانات المبيعات والعملاء بين الفروع والمقر الرئيسي.</li>
  <li><strong>Banking / Financial:</strong> تبادل بيانات الحسابات بين الأقسام والفروع بأمان.</li>
  <li><strong>General Business:</strong> تواصل الموظفين عن بُعد بأمان.</li>
</ul>
`,

34: `
<p>ندخل في العمق التقني: <strong><code dir="ltr">IPsec (IP Security)</code></strong>! ده بروتوكول بيؤمّن الاتصال على مستوى الـ <strong>datagram</strong> (طبقة الشبكة) سواء لحركة المستخدم أو لحركة التحكم زي <strong>BGP و DNS</strong> <button type="button" data-go="slide:6:20" class="sref">سلايد 20</button>.</p>

<h4>1. وضعَا التشغيل: Transport Mode vs Tunnel Mode <button type="button" data-go="slide:6:20" class="sref">سلايد 20</button></h4>
<div class="compare">
  <table>
    <thead><tr><th>الوضع</th><th>إيه اللي بيتشفّر ويتوثّق؟</th><th>الهيدر الأصلي</th></tr></thead>
    <tbody>
      <tr><td><strong>Transport Mode</strong></td><td>الـ <strong>payload فقط</strong> من الـ datagram.</td><td><strong>بيفضل مكشوف وواضح</strong> (المهاجم يشوف IP المرسل والمستلم الأصليين).</td></tr>
      <tr><td><strong>Tunnel Mode</strong></td><td>الـ <strong>datagram بالكامل</strong> (الهيدر الأصلي + الـ payload).</td><td><strong>بيتخبّى ويتشفّر</strong>، ويتغلف جوه datagram جديدة بـ <strong>new IP header</strong> لحد نهاية النفق!</td></tr>
    </tbody>
  </table>
</div>

<h4>2. بروتوكولا IPsec: AH vs ESP <button type="button" data-go="slide:6:21" class="sref">سلايد 21</button></h4>
<div class="deep-box">
  <p><strong>• <code dir="ltr">AH — Authentication Header [RFC 4302]</code>:</strong> بيوفر <strong>مصادقة المصدر + سلامة البيانات</strong>، لكنه <strong>ما بيوفّرش السرية (NO encryption)!</strong></p>
  <p><strong>• <code dir="ltr">ESP — Encapsulating Security Payload [RFC 4303]</code>:</strong> بيوفر التلاتة مع بعض: <strong>مصادقة المصدر + سلامة البيانات + السرية (Confidentiality)</strong> — وعشان كده هو <strong>الأوسع استخداماً من AH!</strong></p>
</div>
`,

35: `
<p>معلومة امتحان خطيرة: بروتوكول IP العادي <strong>عديم الاتصال (<code dir="ltr">connectionless</code>)</strong>، لكن <strong>IPsec موجّه بالاتصال (<code dir="ltr">connection-oriented</code>)!</strong> يعني قبل ما يبعتوا بيانات، الطرفين لازم يأسسوا علاقة اسمها <strong><code dir="ltr">Security Association (SA)</code></strong> <button type="button" data-go="slide:6:22" class="sref">سلايد 22</button> <button type="button" data-go="slide:6:23" class="sref">سلايد 23</button>.</p>

<h4>1. خصائص الـ Security Association (SA) والـ SPI <button type="button" data-go="slide:6:22" class="sref">سلايد 22</button> <button type="button" data-go="slide:6:25" class="sref">سلايد 25</button></h4>
<ul>
  <li><strong>أحادية الاتجاه (<code dir="ltr">Unidirectional / one-way</code>):</strong> عشان تحمي اتصال رايح جاي بين A و B، محتاج <strong>2 SA</strong> (واحدة من A لـ B، وواحدة من B لـ A)!</li>
  <li><strong>الحاجات اللي الراوتر بيخزنها لكل SA:</strong> معرّف الـ <strong><code dir="ltr">SPI</code> (32-bit)</strong>، عنوان الـ origin، عنوان الـ destination، نوع التشفير ومفتاحه، ونوع فحص السلامة ومفتاحه.</li>
  <li><strong>فائدة الـ SPI (<code dir="ltr">Security Parameter Index</code>):</strong> رقم 32-بت بيميز الـ SA بسرعة، والمستلم بيستخدمه كفهرس في قاعدة بيانات <strong>SAD</strong> عشان يعرف أنهي مفاتيح وخوارزميات يفك بيها الحزمة — ومهم جداً خصوصاً مع الـ <strong>NAT</strong> للتمييز بين اتصالات IPsec المتعددة اللي طالعة من نفس الـ IP العام!</li>
</ul>

<h4>2. شكل حزمة ESP Tunnel Mode وخطوات بنائها عند R1 <button type="button" data-go="slide:6:24" class="sref">سلايد 24</button> <button type="button" data-go="slide:6:26" class="sref">سلايد 26</button></h4>
<div class="deep-box" dir="ltr" lang="en" style="text-align:center;font-size:.86rem">
  <strong>[ New IP Hdr ]</strong> [ <strong>ESP Hdr</strong>: SPI | Seq# ] [ <em>Orig IP Hdr | Orig Payload | ESP Trailer (padding, pad len, next hdr)</em> ] [ <strong>ESP Auth (MAC)</strong> ]
</div>
<ul>
  <li><strong>جزء التشفير (<code dir="ltr">encrypted</code>):</strong> الـ Original IP header + الـ payload + الـ ESP trailer (حشو لتشفير الكتل).</li>
  <li><strong>جزء المصادقة (<code dir="ltr">authenticated</code>):</strong> من أول الـ ESP header (الـ SPI و Seq#) لحد آخر الـ ESP trailer!</li>
  <li><strong>خطوات R1:</strong> يلحق الـ ESP trailer ← يشفّرهم ← يحط الـ ESP header قدامهم ← يحسب الـ MAC ويلحقه في الآخر ← يركّب New IP header موجهة للطرف الآخر للنفق.</li>
</ul>
`,

36: `
<p>سلايد 27 لـ 30 فيها أهم فكرتين لفهم IPsec عملياً: <strong>إزاي بنمنع إعادة الإرسال</strong> و<strong>الفرق بين SPD و SAD</strong>، ومعاهم <strong>سؤال Trudy الشهير جداً في الامتحانات!</strong> <button type="button" data-go="slide:6:27" class="sref">سلايد 27</button> <button type="button" data-go="slide:6:29" class="sref">سلايد 29</button></p>

<h4>1. حماية ضد إعادة الإرسال (Anti-replay Sequence Numbers) <button type="button" data-go="slide:6:27" class="sref">سلايد 27</button></h4>
<p>لكل SA جديدة، العداد بيبدأ من <strong><code>0</code></strong> وكل ما تتبعت حزمة العداد يزيد <code>+1</code> ويتحط في حقل <code>Seq #</code>. المستلم مش بيخزن أرقام كل الحزم القديمة، لكنه بيستخدم <strong>نافذة منزلقة (<code dir="ltr">window</code>)</strong> عشان يكتشف ويرفض أي حزمة مكررة (<code dir="ltr">duplicates</code>).</p>

<h4>2. الفرق الذهبي: SPD vs SAD <button type="button" data-go="slide:6:28" class="sref">سلايد 28</button></h4>
<div class="deep-box">
  <p><strong>• <code dir="ltr">SPD (Security Policy Database)</code> = "What to do":</strong> السياسة — بتقول <em>إيه اللي المفروض يتعمل</em> لحزمة معينة (تستخدم IPsec ولا لأ؟ وأنهي SA؟ بناءً على IP المرسل/المستلم والبروتوكول).</p>
  <p><strong>• <code dir="ltr">SAD (Security Association Database)</code> = "How to do it":</strong> تفاصيل التنفيذ — بتخزن حالة الـ SA والمفاتيح والخوارزميات. عند الاستقبال، الراوتر R2 بياخد الـ <strong>SPI</strong> من الحزمة ويدخل بيه كفهرس في الـ SAD عشان يعرف يعالجها إزاي!</p>
</div>

<h4>3. أسئلة Trudy الكلاسيكية (سلايد 29–30) <button type="button" data-go="slide:6:29" class="sref">سلايد 29</button> <button type="button" data-go="slide:6:30" class="sref">سلايد 30</button></h4>
<p>افرض <strong>Trudy</strong> قاعدة بين الراوترين R1 و R2 <strong>ومعهاش المفاتيح</strong>:</p>
<div class="compare">
  <table>
    <thead><tr><th>هل تقدر Trudy إنها...؟</th><th>الإجابة الرسمية من السلايد</th></tr></thead>
    <tbody>
      <tr><td>تشوف المحتوى الأصلي للـ datagram؟</td><td><strong>لا</strong> مع <strong>ESP</strong> (لإنه بيشفّر). <strong>آه ممكن</strong> مع <strong>AH فقط</strong> (مش بيشفّر).</td></tr>
      <tr><td>تشوف IP المرسل والمستلم والبروتوكول والـ Port؟</td><td>في <strong>Tunnel Mode: لا</strong> (بتشوف الهيدر الخارجي بس). في <strong>Transport Mode: آه</strong> (الهيدر الأصلي مكشوف).</td></tr>
      <tr><td>تقلب بتات (<code dir="ltr">flip bits</code>) بدون اكتشاف؟</td><td><strong>لا</strong> (سواء AH أو ESP مع حماية السلامة HMAC بتكتشف أي تعديل).</td></tr>
      <tr><td>تنتحل شخصية R1 (<code dir="ltr">masquerade</code>)؟</td><td><strong>لا</strong> (بسبب المصادقة المعتمدة على المفاتيح السرية).</td></tr>
      <tr><td>تعيد إرسال حزمة قديمة (<code dir="ltr">replay</code>)؟</td><td><strong>لا</strong> (بسبب آلية الـ sequence numbers ومكافحة الإعادة).</td></tr>
    </tbody>
  </table>
</div>
`,

37: `
<p>في الأمثلة اللي فاتت، كنا بنفترض إننا بنكتب الـ SPI والمفاتيح يدوي في الراوتر (<code dir="ltr">manual keying</code>). ده مستحيل عملياً في VPN فيه مئات الأجهزة! الحل هو <strong><code dir="ltr">IKE (Internet Key Exchange)</code></strong> <button type="button" data-go="slide:6:31" class="sref">سلايد 31</button>.</p>

<h4>1. طرق المصادقة في IKE: PSK vs PKI <button type="button" data-go="slide:6:32" class="sref">سلايد 32</button></h4>
<ul>
  <li><strong><code dir="ltr">PSK (Pre-Shared Secret)</code>:</strong> الطرفين بيبدأوا بسر مشترك متفق عليه مسبقاً، ويشغّلوا IKE عشان يوثقوا بعض ويولّدوا زوج IPsec SAs (واحدة لكل اتجاه).</li>
  <li><strong><code dir="ltr">PKI (Public/Private Keys &amp; Certificates)</code>:</strong> كل طرف معاه زوج مفاتيح وشهادة رقمية — شبه الـ SSL handshake.</li>
</ul>

<h4>2. مرحلتا IKE والفرق بين Main Mode و Aggressive Mode <button type="button" data-go="slide:6:33" class="sref">سلايد 33</button> <button type="button" data-go="slide:6:34" class="sref">سلايد 34</button> <button type="button" data-go="slide:6:35" class="sref">سلايد 35</button></h4>
<div class="deep-box">
  <p><strong>• Phase 1:</strong> بتبني قناة آمنة <strong>ثنائية الاتجاه (<code dir="ltr">bi-directional</code>)</strong> اسمها <strong><code dir="ltr">IKE SA</code></strong> (أو <strong><code dir="ltr">ISAKMP SA</code></strong>). <em>مهم جداً:</em> الـ IKE SA <strong>غير</strong> الـ IPsec SA! وليها وضعين:</p>
  <p>– <strong><code dir="ltr">Main Mode</code>:</strong> رسائل أكتر لكن <strong>بيحمي هوية الطرفين (<code dir="ltr">identity protection</code>)</strong> وأكثر مرونة.</p>
  <p>– <strong><code dir="ltr">Aggressive Mode</code>:</strong> رسائل أقل (أسرع) لكن <strong>هوية الطرفين مش محمية</strong>!</p>
  <p style="margin-top:8px"><strong>• Phase 2:</strong> بتستخدم الـ ISAKMP SA الآمنة دي للتفاوض على زوج الـ <strong>IPsec SAs</strong> (أحادية الاتجاه) اللي هتنقل بيانات المستخدم الفعلية.</p>
</div>
<p>و<strong><code dir="ltr">ISAKMP</code></strong> هي الإطار العام/البروتوكول الأساسي لتأسيس وتعديل وإدارة الـ SAs والمفاتيح على الإنترنت.</p>
`,

38: `
<p>آخر 5 سلايدات في المحاضرة السادسة بتلخّص مكونات التفاوض جوه <strong>Phase 1</strong> و<strong>Phase 2</strong> في IKE (مأخوذة من فيديو التوضيح) ومعاها ملخص IPsec الشامل <button type="button" data-go="slide:6:36" class="sref">سلايد 36</button> <button type="button" data-go="slide:6:40" class="sref">سلايد 40</button>.</p>

<h4>1. اختصار HAGLE في المرحلة الأولى (Phase 1) <button type="button" data-go="slide:6:36" class="sref">سلايد 36</button> <button type="button" data-go="slide:6:37" class="sref">سلايد 37</button></h4>
<div class="deep-box">
  <p>الطرفين في Phase 1 بيتفقوا على 5 إعدادات أمنية متجمعة في كلمة <strong><code dir="ltr">HAGLE</code></strong>:</p>
  <ul>
    <li><strong>H — Hash:</strong> دالة الهاش (مثل SHA / MD5).</li>
    <li><strong>A — Authentication:</strong> طريقة المصادقة (PSK أو شهادات PKI).</li>
    <li><strong>G — Group:</strong> مجموعة <strong>Diffie-Hellman</strong> لتبادل المفاتيح.</li>
    <li><strong>L — Lifetime:</strong> عمر اتفاقية <strong>ISAKMP SA</strong> قبل ما تتجدد.</li>
    <li><strong>E — Encryption:</strong> خوارزمية التشفير (مثل AES / 3DES).</li>
  </ul>
</div>

<h4>2. الـ Transform Set في المرحلة التانية (Phase 2) <button type="button" data-go="slide:6:38" class="sref">سلايد 38</button> <button type="button" data-go="slide:6:39" class="sref">سلايد 39</button></h4>
<p>في المرحلة التانية بيتحدد <strong><code dir="ltr">Transform Set</code></strong> — يعني حزمة إعدادات حماية البيانات الفعلية: بروتوكول الحماية (<strong>AH</strong> أو <strong>ESP</strong>)، خوارزمية التشفير، خوارزمية الهاش/السلامة، ووضع التشغيل (<strong>Transport</strong> أو <strong>Tunnel</strong>).</p>

<h4>3. ملخص IPsec الكامل (سلايد 40) <button type="button" data-go="slide:6:40" class="sref">سلايد 40</button></h4>
<ul>
  <li>تبادل رسائل <strong>IKE</strong> لتحديد الخوارزميات، المفاتيح السرية، وأرقام الـ <strong>SPI</strong>.</li>
  <li>استخدام <strong>AH</strong> (سلامة ومصادقة) أو <strong>ESP</strong> (بيضيف تشفير وسرية) أو الاتنين مع بعض.</li>
  <li><strong>أطراف IPsec (<code dir="ltr">peers</code>) ممكن تكون:</strong> جهازين طرفيين (<code dir="ltr">two end systems</code>)، راوترين/جدارين ناريين (<code dir="ltr">two routers/firewalls</code>)، أو راوتر/جدار ناري مع جهاز طرفي.</li>
</ul>
`
});

/* ================= LECTURE 7 (Lessons 39–44) ================= */
Object.assign(DEEP_NOTES, {
39: `
<p>المحاضرة السابعة بتنقلنا للاتصال اللاسلكي وشبكات الموبايل: <strong><code dir="ltr">802.11 (Wi-Fi)</code></strong> وبعدين <strong><code dir="ltr">4G LTE / 5G</code></strong> (من كتاب Kurose &amp; Ross Chapter 8) <button type="button" data-go="slide:7:1" class="sref">سلايد 1</button> <button type="button" data-go="slide:7:2" class="sref">سلايد 2</button>.</p>

<h4>1. أول ما موبايلك يدخل شبكة Wi-Fi بيعمل إيه؟ <button type="button" data-go="slide:7:3" class="sref">سلايد 3</button></h4>
<p>الموبايل الجديد (<code dir="ltr">arriving mobile</code>) لازم يعدي على حاجتين أساسيتين قدام <strong>Access Point (AP)</strong> و<strong>Authentication Server (AS)</strong>:</p>
<ol>
  <li><strong><code dir="ltr">Associate</code>:</strong> يرتبط بنقطة الوصول (<code dir="ltr">AP</code>) عشان يأسس اتصال على الرابط اللاسلكي.</li>
  <li><strong><code dir="ltr">Authenticate</code>:</strong> يثبت هويته للشبكة عبر سيرفر المصادقة (<code dir="ltr">AS</code>).</li>
</ol>

<h4>2. الخطوة 1: اكتشاف القدرات الأمنية (Discovery of Security Capabilities) <button type="button" data-go="slide:7:4" class="sref">سلايد 4</button></h4>
<div class="deep-box">
  <p>• الـ <strong>AP</strong> بتعلن عن وجودها وعن أنواع المصادقة والتشفير اللي بتدعمها.</p>
  <p>• الموبايل بيطلب نوع المصادقة والتشفير اللي هو عايزه من المتاح.</p>
  <p><strong>تريكة امتحان مهمة:</strong> في المرحلة دي، رغم إن الموبايل والـ AP بيتبادلوا رسائل فعلاً، الموبايل <strong>لسه ما اتعملوش مصادقة (<code dir="ltr">not yet authenticated</code>) ومش معاه أي مفاتيح تشفير!</strong></p>
</div>
`,

40: `
<p>الدرس ده بيمشي معاك خطوة بخطوة في <strong>مصافحة <code dir="ltr">WPA3</code></strong> وباقي خطوات تأمين Wi-Fi من 2 لـ 4 <button type="button" data-go="slide:7:5" class="sref">سلايد 5</button> <button type="button" data-go="slide:7:8" class="sref">سلايد 8</button>.</p>

<h4>1. الخطوة 2: المصادقة المتبادلة واشتقاق المفتاح <button type="button" data-go="slide:7:5" class="sref">سلايد 5</button></h4>
<p>الموبايل و<strong>AS</strong> عندهم أصلاً <strong>سر مشترك مسبقاً (<code dir="ltr">initial shared secret</code>)</strong> زي كلمة سر الشبكة. بيستخدموا معاه <strong><code dir="ltr">nonces</code></strong> (لمنع هجمات إعادة الإرسال!) و<strong><code dir="ltr">cryptographic hashing</code></strong> (لضمان سلامة الرسائل) عشان يوثقوا <strong>بعضهم البعض (<code dir="ltr">mutual authentication</code>)</strong> ويشتقوا مفتاح جلسة متماثل.</p>

<h4>2. نموذج مصافحة WPA3 بالرموز (سلايد 6) <button type="button" data-go="slide:7:6" class="sref">سلايد 6</button></h4>
<div class="deep-box deep-steps">
  <p><strong>a)</strong> سيرفر الـ <strong>AS</strong> بيولّد رقم عشوائي <code>Nonce_AS</code> ويبعته للموبايل.</p>
  <p><strong>b)</strong> الموبايل يستلم <code>Nonce_AS</code>، ويولّد رقمه العشوائي <code>Nonce_M</code> ← <strong>يشتق مفتاح الجلسة <code>K_M-AP</code></strong> من (السر المشترك + <code>Nonce_AS</code> + <code>Nonce_M</code>) ← ويبعت لـ AS كلاً من <code>Nonce_M</code> و<strong>قيمة موقّعة بـ HMAC</strong> باستخدام <code>Nonce_AS</code> والسر المشترك (<code dir="ltr">HMAC(f(K_AS-M, Nonce_AS))</code>).</p>
  <p><strong>c)</strong> سيرفر الـ <strong>AS</strong> بيتحقق ويشتق نفس مفتاح الجلسة <strong><code>K_M-AP</code></strong> باستخدام (السر المشترك + <code>Nonce_AS</code> + <code>Nonce_M</code>).</p>
</div>
<p class="muted">ملاحظة: في نص سلايد 5 مكتوب <em>"relay attacks"</em> والمقصود غالباً <em>replay attacks</em> بمنع تكرار الرسائل عبر الـ nonces.</p>

<h4>3. الخطوتين 3 و 4: التوزيع ثم التشفير الفعلي <button type="button" data-go="slide:7:7" class="sref">سلايد 7</button> <button type="button" data-go="slide:7:8" class="sref">سلايد 8</button></h4>
<ul>
  <li><strong>الخطوة 3 (<code dir="ltr">Key Distribution</code>):</strong> دلوقتي نفس المفتاح موجود عند الموبايل وعند الـ AS؛ فـ <strong>AS بيبلّغ الـ AP</strong> بالمفتاح المشترك ده (مثلاً لاستخدامه في <strong>AES</strong>).</li>
  <li><strong>الخطوة 4 (<code dir="ltr">Encrypted Communication</code>):</strong> كل البيانات بين الموبايل والطرف البعيد عبر الـ AP بقت مشفّرة على الرابط اللاسلكي!</li>
</ul>
`,

41: `
<p>الرسائل الأمنية دي بتمشي على أي بروتوكولات في الشبكات الحقيقية خصوصاً شبكات الشركات والجامعات؟ ده دور <strong><code dir="ltr">EAP</code></strong> و<strong><code dir="ltr">EAP-TLS</code></strong> و<strong><code dir="ltr">RADIUS</code></strong> <button type="button" data-go="slide:7:9" class="sref">سلايد 9</button> <button type="button" data-go="slide:7:12" class="sref">سلايد 12</button>.</p>

<h4>1. طبقات البروتوكولات في سلايد 9 (EAP / EAPoL / RADIUS) <button type="button" data-go="slide:7:9" class="sref">سلايد 9</button></h4>
<ul>
  <li><strong><code dir="ltr">EAP [RFC 3748]</code> (Extensible Authentication Protocol):</strong> بروتوكول طلب/رد (<code dir="ltr">request/response</code>) طرف لطرف (<code dir="ltr">end-to-end</code>) بين الموبايل و<strong>AS</strong>.</li>
  <li>بين <strong>الموبايل و الـ AP</strong>: الـ EAP بيتحمل جوه <strong><code dir="ltr">EAPoL (EAP over LAN)</code></strong> فوق <strong>IEEE 802.11</strong>.</li>
  <li>بين <strong>الـ AP و الـ AS</strong>: الـ EAP بيتحمل جوه <strong><code dir="ltr">RADIUS</code></strong> فوق <strong>UDP/IP</strong>.</li>
</ul>

<h4>2. بروتوكول EAP-TLS والشهادات الرقمية X.509 <button type="button" data-go="slide:7:10" class="sref">سلايد 10</button> <button type="button" data-go="slide:7:11" class="sref">سلايد 11</button></h4>
<div class="deep-box">
  <p><strong>• EAP-TLS:</strong> بروتوكول مصادقة قائم على <strong>الشهادات الرقمية (<code dir="ltr">certificate-based</code>)</strong> عبر <strong>802.1X</strong> يتحقق من <strong>العميل والسيرفر معاً من غير كلمات سر (<code dir="ltr">without passwords</code>)</strong>. عُرّف في <strong><code dir="ltr">RFC 5216</code></strong> واتحدث لـ TLS 1.3 في <strong><code dir="ltr">RFC 9190</code></strong>، وبيُعتبر <em>"المعيار الذهبي" (<code dir="ltr">gold standard</code>)</em> لأمن دخول الشبكات.</p>
  <p><strong>• الشهادة الرقمية <code dir="ltr">X.509</code>:</strong> زي <strong>«جواز سفر رقمي»</strong> بتصدره جهة موثوقة (<code dir="ltr">CA — Certificate Authority</code>)، بيربط المفتاح العام بهوية معينة (مستخدم/جهاز/سيرفر)، وبيحتوي على: <em>الاسم/المعرّف + المفتاح العام + تواريخ الصلاحية + التوقيع الرقمي للـ CA</em>، بينما <strong>المفتاح الخاص</strong> بيفضل سري مع صاحبه.</p>
</div>

<h4>3. خطوات عمل EAP-TLS الأربع <button type="button" data-go="slide:7:12" class="sref">سلايد 12</button></h4>
<ol>
  <li><strong>Initiation:</strong> الجهاز العميل (<code dir="ltr">supplicant</code>) بيتصل بالـ switch أو الـ AP (<code dir="ltr">authenticator</code>) ويطلب الدخول.</li>
  <li><strong>Server Verification:</strong> سيرفر الـ <strong>RADIUS</strong> بيبعت شهادته للعميل، والعميل بيتحقق منها عند الـ CA الموثوق.</li>
  <li><strong>Client Verification:</strong> العميل بيبعت شهادته هو كمان للـ RADIUS، والسيرفر بيفحص صلاحيتها وسلسلة الثقة وحالة الإلغاء (<code dir="ltr">revocation status</code>).</li>
  <li><strong>Encrypted Tunnel:</strong> بعد ما الاتنين يوثقوا بعض، بيكملوا TLS handshake لاشتقاق مفاتيح الجلسة، وRADIUS بيسمح بالدخول وكل الترافيك بعدها يتشفّر!</li>
</ol>
<p class="muted">تعريف RADIUS (سلايد 12): <em>Remote Authentication Dial-In User Service</em> — نظام أمني مركزي بيتحقق من المستخدمين والأجهزة قبل السماح ليهم بالاتصال.</p>
`,

42: `
<p>ننتقل من الـ Wi-Fi لشبكات الموبايل <strong><code dir="ltr">4G LTE</code></strong>! الفكرة الأساسية شبه Wi-Fi في وجود مصادقة متبادلة واشتقاق مفتاح جلسة، بس فيه فروق مهمة جداً <button type="button" data-go="slide:7:14" class="sref">سلايد 14</button> <button type="button" data-go="slide:7:17" class="sref">سلايد 17</button>.</p>

<h4>1. الفرق بين Wi-Fi و 4G LTE <button type="button" data-go="slide:7:14" class="sref">سلايد 14</button> <button type="button" data-go="slide:7:15" class="sref">سلايد 15</button></h4>
<ul>
  <li><strong>شريحة الـ <code dir="ltr">SIM card</code>:</strong> بتوفر هوية عالمية للمشترك وبتخزن جواها المفاتيح السرية المشتركة (<code>K_HSS-M</code>).</li>
  <li><strong>الشبكة الزائرة (<code dir="ltr">Visited Network</code>) مقابل الشبكة الأم (<code dir="ltr">Home Network</code>):</strong> لو إنت مسافر (Roaming)، خدمتك في الشبكة الزائرة معتمدة على اشتراكك المدفوع وعلاقة الثقة والعمل مع الشبكة الأم!</li>
  <li>مفتاح الجلسة بين الموبايل ومحطة القاعدة (<code dir="ltr">BS</code>) اسمه <strong><code>K_BS-M</code></strong> لتشفير رابط الـ 4G.</li>
  <li>دور الـ <strong>AS</strong> اللي كان في Wi-Fi بيتقسم هنا بين <strong>MME</strong> (في الشبكة الزائرة) و<strong>HSS</strong> (في الشبكة الأم)، لكن <strong>الـ HSS هو الموثّق النهائي (<code dir="ltr">ultimate authenticator</code>)</strong>!</li>
</ul>

<h4>2. أهم مكونين في البنية: MME و HSS <button type="button" data-go="slide:7:16" class="sref">سلايد 16</button> <button type="button" data-go="slide:7:17" class="sref">سلايد 17</button></h4>
<div class="compare">
  <table>
    <thead><tr><th>المكوّن</th><th>مكانه</th><th>وظيفته حسب السلايد</th></tr></thead>
    <tbody>
      <tr><td><strong>MME</strong> (<code dir="ltr">Mobility Management Entity</code>)</td><td>الشبكة الزائرة (<code dir="ltr">EPC</code>)</td><td>مكوّن تحكم (<code dir="ltr">control-plane</code>) مسؤول عن تتبع موقع الأجهزة (<code dir="ltr">UE</code>)، وإدارة التنقل (<code dir="ltr">mobility</code>) بين الأبراج وشبكات 2G/3G/LTE، وإدارة الجلسات.</td></tr>
      <tr><td><strong>HSS</strong> (<code dir="ltr">Home Subscriber Server/Service</code>)</td><td>الشبكة الأم</td><td>قاعدة بيانات مركزية في 4G/LTE/5G بتخزن معلومات المشتركين الحساسة والمفاتيح، وحمايتها حاسمة جداً مع الانتقال لـ 5G!</td></tr>
    </tbody>
  </table>
</div>
`,

43: `
<p>الدرس ده بيمشي معاك خطوة بخطوة (<strong>a → e</strong>) في سيناريو اتصال ومصادقة الموبايل على شبكة <strong>4G LTE</strong>، ومعاه مقارنة 3 أرقام هوية مهمة جداً: <strong>IMSI / IMEI / MSISDN</strong> <button type="button" data-go="slide:7:18" class="sref">سلايد 18</button> <button type="button" data-go="slide:7:24" class="sref">سلايد 24</button>.</p>

<h4>1. الفرق بين IMSI و IMEI و MSISDN (سلايد 19) <button type="button" data-go="slide:7:19" class="sref">سلايد 19</button></h4>
<ul>
  <li><strong><code dir="ltr">IMSI</code></strong> (<code dir="ltr">International Mobile Subscriber Identity</code>): رقم عالمي فريد مخزن على <strong>الـ SIM</strong> يحدد <strong>المشترك/الشبكة الأم</strong> للمصادقة والتجوال.</li>
  <li><strong><code dir="ltr">IMEI</code>:</strong> يحدد <strong>الجهاز الفيزيائي نفسه</strong> (<code dir="ltr">physical mobile device</code>).</li>
  <li><strong><code dir="ltr">MSISDN</code> (Phone Number):</strong> رقم تليفونك العلني اللي بتعمل بيه المكالمات والرسائل!</li>
</ul>

<h4>2. الخطوات الخمس لمصادقة 4G LTE (a → e) <button type="button" data-go="slide:7:18" class="sref">18</button> <button type="button" data-go="slide:7:20" class="sref">20</button> <button type="button" data-go="slide:7:22" class="sref">22</button> <button type="button" data-go="slide:7:23" class="sref">23</button> <button type="button" data-go="slide:7:24" class="sref">24</button></h4>
<div class="deep-box deep-steps">
  <p><strong>a) Attach / AUTH_REQ:</strong> الموبايل بيبعت رسالة <code dir="ltr">attach</code> فيها الـ <strong>IMSI</strong> ومعلومات الشبكة الزائرة، تتنقل من الـ <strong>BS → MME → HSS</strong> في الشبكة الأم.</p>
  <p><strong>b) AUTH_RESP (auth_token, xres_HSS, keys):</strong> الـ <strong>HSS</strong> بيستخدم المفتاح السري المشترك <code>K_HSS-M</code> لتوليد حاجتين: <strong><code dir="ltr">auth_token</code></strong> (يثبت للموبايل إن اللي حسبه معاه السر، فكده <em>الموبايل وثّق الشبكة</em>!) و<strong><code dir="ltr">xres_HSS</code></strong> (الرد المتوقع من الموبايل). وبيبعتهم للـ MME اللي بتبعت الـ <code>auth_token</code> للموبايل (وتحتفظ بـ <code>xres_HSS</code> للمقارنة).</p>
  <p><strong>c) رد الموبايل (<code>res_M</code>):</strong> الموبايل بيحسب <code>res_M</code> باستخدام مفتاحه السري (نفس العملية اللي عملها HSS) ويبعته للـ <strong>MME</strong>.</p>
  <p><strong>d) قرار المصادقة:</strong> الـ <strong>MME</strong> بتقارن <strong><code>res_M</code></strong> اللي جاي من الموبايل بـ <strong><code>xres_HSS</code></strong> اللي جاي من HSS! لو اتطابقوا، الموبايل كده اتوثّق — فبتبلّغ الـ <strong>BS</strong> (<code>OK, keys</code>) والموبايل.</p>
  <p><strong>e) اشتقاق المفاتيح:</strong> الموبايل والـ <strong>BS</strong> بيشتقوا المفاتيح لتشفير البيانات وإطارات التحكم على قناة الـ 4G اللاسلكية (وممكن استخدام <strong>AES</strong>).</p>
</div>
<p class="muted">معلومة إضافية: سلايد 21 بتعرّف مصطلح <code dir="ltr">auth_token</code> عموماً في الأنظمة والويب (إثبات الهوية بعد تسجيل الدخول من غير إعادة إدخال كلمة السر في كل طلب).</p>
`,

44: `
<p>سلايد واحدة لكن <strong>متلغّمة أسئلة امتحان مضمونة!</strong> مقارنة مباشرة في 3 نقاط بين <strong><code dir="ltr">4G</code></strong> و<strong><code dir="ltr">5G</code></strong> <button type="button" data-go="slide:7:25" class="sref">سلايد 25</button>:</p>

<div class="compare">
  <table>
    <thead><tr><th>النقطة</th><th>4G</th><th>5G</th></tr></thead>
    <tbody>
      <tr><td><strong>مين بياخد قرار المصادقة؟</strong></td><td>الـ <strong>MME في الشبكة الزائرة</strong> هي اللي بتتخذ القرار.</td><td><strong>الشبكة الأم (<code dir="ltr">Home network</code>)</strong> هي اللي بتاخد القرار؛ وMME الزائرة بتلعب دور <em>«وسيط» (<code dir="ltr">middleman</code>)</em> بس لسه تقدر ترفض!</td></tr>
      <tr><td><strong>المفاتيح المشتركة مسبقاً</strong></td><td>بتستخدم <strong>مفاتيح مشتركة مسبقاً</strong> (<code dir="ltr">shared-in-advance keys</code>).</td><td>مفيش مفاتيح مشتركة مسبقاً لأجهزة <strong>IoT</strong> (<code dir="ltr">not shared in advance for IoT</code>).</td></tr>
      <tr><td><strong>خصوصية رقم الـ IMSI</strong></td><td>بيتبعت <strong>واضح بدون تشفير (<code dir="ltr">cleartext</code>)</strong> لمحطة القاعدة BS!</td><td>بيُستخدم <strong>التشفير بالمفتاح العام (<code dir="ltr">public key crypto</code>)</strong> لتشفير الـ IMSI!</td></tr>
    </tbody>
  </table>
</div>
`
});

/* ================= LECTURE 8 (Lessons 45–50) ================= */
Object.assign(DEEP_NOTES, {
45: `
<p>وصلنا لآخر محاضرة في المنهج الأساسي (<strong>Lecture 8: Operational Security — Firewalls &amp; IDS</strong>) من Kurose &amp; Ross Chapter 8 <button type="button" data-go="slide:8:1" class="sref">سلايد 1</button> <button type="button" data-go="slide:8:3" class="sref">سلايد 3</button>.</p>

<h4>1. إيه هو الـ Firewall وليه بنحتاجه؟ <button type="button" data-go="slide:8:3" class="sref">سلايد 3</button> <button type="button" data-go="slide:8:4" class="sref">سلايد 4</button></h4>
<p>الجدار الناري (<code dir="ltr">Firewall</code>) بيعزل الشبكة الداخلية للمؤسسة (الموثوقة <code dir="ltr">"good guys"</code>) عن الإنترنت العام (غير الموثوق <code dir="ltr">"bad guys"</code>)، فيسمح لبعض الحزم تعدي ويمنع غيرها. الأهداف التلاتة:</p>
<ol>
  <li><strong>منع هجمات DoS:</strong> زي <strong><code dir="ltr">SYN flooding</code></strong> (المهاجم يفتح اتصالات TCP وهمية كتير فيخلص موارد السيرفر للعملاء الحقيقيين).</li>
  <li><strong>منع التعديل/الوصول غير القانوني للبيانات الداخلية:</strong> زي تغيير الصفحة الرئيسية لموقع حساس (السلايد بتدي مثال صفحة الـ CIA).</li>
  <li><strong>السماح فقط بالوصول المصرّح به</strong> للشبكة الداخلية لمجموعة المستخدمين/الأجهزة الموثقة.</li>
</ol>
<p>والتلات أنواع من الـ Firewalls هم: <strong><code dir="ltr">Stateless packet filters</code></strong>، و<strong><code dir="ltr">Stateful packet filters</code></strong>، و<strong><code dir="ltr">Application gateways</code></strong>.</p>

<h4>2. تذكرة سريعة بـ SYN packet ومصافحة TCP <button type="button" data-go="slide:8:5" class="sref">سلايد 5</button></h4>
<div class="deep-box">
  <p><strong><code dir="ltr">SYN packet</code></strong> هي أول رسالة في المصافحة الثلاثية لـ TCP (<code dir="ltr">three-way handshake</code>): العميل بيبعت <code>SYN=1</code> برقم تسلسل ابتدائي عشوائي → السيرفر يرد بـ <code>SYN-ACK</code> → العميل يقفل المصافحة بـ <code>ACK</code>. فهم الثلاثي ده أساسي جداً عشان تفهم قواعد الـ Firewall الجاية!</p>
</div>
`,

46: `
<p>أبسط نوع من الجدران النارية هو <strong>المرشّح عديم الحالة (<code dir="ltr">Stateless Packet Filter</code>)</strong>: راوتر firewall بيبص على <strong>كل حزمة لوحدها (<code dir="ltr">packet-by-packet</code>)</strong> من غير ما يفتكر الحزم اللي عدت قبلها! <button type="button" data-go="slide:8:6" class="sref">سلايد 6</button></p>

<h4>1. بيبني قراره (forward/drop) على إيه؟ <button type="button" data-go="slide:8:6" class="sref">سلايد 6</button> <button type="button" data-go="slide:8:7" class="sref">7</button> <button type="button" data-go="slide:8:8" class="sref">8</button> <button type="button" data-go="slide:8:10" class="sref">10</button></h4>
<ul>
  <li>عنوان <strong>Source IP</strong> و<strong>Destination IP</strong>.</li>
  <li>أرقام منافذ <strong>TCP/UDP Source &amp; Destination Ports</strong>.</li>
  <li>نوع رسالة <strong><code dir="ltr">ICMP</code></strong> (بروتوكول أخطاء وتحكم زي أمر <code>ping</code>، وبيتستغل أحياناً في هجمات DoS).</li>
  <li>خانات التحكم <strong>TCP <code dir="ltr">SYN</code> و <code dir="ltr">ACK</code></strong>.</li>
  <li>حقل <strong>IP Protocol field</strong> (8 بت في هيدر IPv4): رقم <strong><code>6</code> = TCP</strong>، ورقم <strong><code>17</code> = UDP</strong>!</li>
</ul>

<h4>2. المثالين الكلاسيكيين (سلايد 9) <button type="button" data-go="slide:8:9" class="sref">سلايد 9</button></h4>
<div class="deep-box">
  <p><strong>• مثال 1:</strong> امنع الحزم اللي رايحة أو جاية لو <code>IP protocol = 17</code> (UDP) <em>أو</em> منفذ المصدر/الوجهة = <code>23</code> (Telnet). النتيجة: <strong>حظر كل اتصالات UDP و Telnet!</strong></p>
  <p><strong>• مثال 2:</strong> امنع حزم TCP <strong>الواردة (<code dir="ltr">inbound</code>)</strong> اللي فيها <strong><code>ACK = 0</code></strong>.
  <br><em>ليه دي عبقرية؟</em> لإن أول رسالة لأي اتصال TCP جديد هي <code>SYN</code> وبيكون فيها <code>ACK=0</code>! فكده بتمنع أي عميل خارجي يبدأ اتصال بأجهزتك الداخلية، لكن لو جهازك الداخلي هو اللي بدأ الاتصال، رد السيرفر الخارجي هيجيلك <code>SYN-ACK</code> (يعني <code>ACK=1</code>) فهيتعدّى عادي!</p>
</div>
`,

47: `
<p>الجدول الرسمي في سلايد 11 من أكتر الجداول اللي بتتجاب في الامتحانات كـ MCQ أو سؤال تطبيقي! افهم كل سياسة وإعدادها بالظبط <button type="button" data-go="slide:8:11" class="sref">سلايد 11</button>:</p>

<div class="compare">
  <table>
    <thead><tr><th>السياسة المطلوبة (Policy)</th><th>إعداد الـ Firewall الصحيح</th></tr></thead>
    <tbody>
      <tr><td><strong>ممنوع تصفح مواقع خارجية</strong> (no outside Web access)</td><td>Drop all <strong>outgoing</strong> packets to any IP, <strong>port 80</strong>.</td></tr>
      <tr><td><strong>ممنوع اتصالات TCP واردة إلا لسيرفر الويب العام فقط</strong></td><td>Drop all <strong>incoming TCP SYN</strong> packets to any IP except <code>130.207.244.203</code>, <strong>port 80</strong>.</td></tr>
      <tr><td><strong>منع Web-radios من استهلاك الـ Bandwidth</strong></td><td>Drop all <strong>incoming UDP</strong> packets — except DNS and router broadcasts.</td></tr>
      <tr><td><strong>منع استخدام شبكتك في هجوم Smurf DoS</strong></td><td>Drop all <strong>ICMP</strong> packets going to a <strong>broadcast address</strong> (مثل <code>130.207.255.255</code>).</td></tr>
      <tr><td><strong>منع عمل Traceroute لشبكتك</strong></td><td>Drop all <strong>outgoing ICMP TTL expired</strong> traffic.</td></tr>
    </tbody>
  </table>
</div>

<h4>شرح سريع للمصطلحات الملحقة (سلايد 12–14) <button type="button" data-go="slide:8:12" class="sref">12</button> <button type="button" data-go="slide:8:13" class="sref">13</button> <button type="button" data-go="slide:8:14" class="sref">14</button></h4>
<ul>
  <li><strong>Web-radios:</strong> خدمات صوت رقمي متدفق عبر الإنترنت (غالباً UDP).</li>
  <li><strong><code dir="ltr">Smurf DoS Attack</code>:</strong> المهاجم بيبعت سيل من <code dir="ltr">ICMP echo request</code> لعنوان broadcast في الشبكة، بس بيحط <strong>IP الضحية مزوّراً كمرسل</strong>! فكل جهاز في الشبكة يرد بـ <code>echo reply</code> على الضحية فيحصل تضخيم وإغراق (<code dir="ltr">amplification</code>)!</li>
  <li><strong><code dir="ltr">Traceroute</code> (على ويندوز: <code>tracert</code>):</strong> أمر بيتتبع مسار الحزم راوتر براوتر (<code dir="ltr">hop by hop</code>) ووقت كل قفزة بالاعتماد على رسائل <code>ICMP TTL expired</code>.</li>
</ul>
`,

48: `
<p>الـ Stateless Firewall بيشتغل باستخدام جدول قواعد اسمه <strong><code dir="ltr">Access Control List (ACL)</code></strong> بيتنفذ من <strong>فوق لتحت (<code dir="ltr">top to bottom</code>)</strong> على الحزم (يشبه OpenFlow في Ch. 4) — لكن فيه عيب خطير بيحلّه الـ <strong><code dir="ltr">Stateful Packet Filter</code></strong>! <button type="button" data-go="slide:8:15" class="sref">سلايد 15</button> <button type="button" data-go="slide:8:16" class="sref">سلايد 16</button></p>

<h4>1. إيه هي نقطة ضعف Stateless ACL؟ <button type="button" data-go="slide:8:15" class="sref">سلايد 15</button> <button type="button" data-go="slide:8:16" class="sref">سلايد 16</button></h4>
<p>بص على القاعدة التانية في جدول سلايد 15: بتسمح بدخول أي حزمة TCP من بره شبكة <code>222.22/16</code> إلى داخلها طالما <code>src port = 80</code> و<code>dst port &gt; 1023</code> و<strong>بت الـ <code>ACK</code> مرفوعة</strong>! طب إيه المشكلة؟ المهاجم يقدر يبعت حزمة «ملهاش معنى» (<code dir="ltr">makes no sense</code>) عليها <code>ACK=1</code> ومنفذ 80 حتى لو <strong>مفيش أصلاً اتصال TCP مفتوح</strong> — والـ Stateless هيدخلها عادي لإنه ما عندوش ذاكرة!</p>

<h4>2. الحل: Stateful Packet Filtering (المرشّح ذو الحالة) <button type="button" data-go="slide:8:16" class="sref">سلايد 16</button> <button type="button" data-go="slide:8:17" class="sref">سلايد 17</button></h4>
<div class="deep-box">
  <p>• الـ <strong>Stateful firewall</strong> بيحتفظ بـ <strong>جدول حالة الاتصالات (<code dir="ltr">connection state table</code>)</strong> يتتبع فيه كل اتصال TCP من أول <strong><code>SYN</code> (الفتح)</strong> لحد <strong><code>FIN</code> (الإغلاق)</strong> عشان يعرف الحزمة «منطقية» ولا لأ.</p>
  <p>• كمان بيعمل <strong><code dir="ltr">timeout</code> للاتصالات الخاملة</strong> عشان ما تفضلش مفتوحة للأبد.</p>
  <p>• في جدول سلايد 17 اتضاف عمود أخير اسمه <strong><code dir="ltr">check connection</code></strong> (علامة <strong><code>x</code></strong> عند القواعد الواردة لـ TCP port 80 و UDP port 53) — معناه ما تدخلش الحزمة إلا بعد ما تتأكد من وجود اتصال فعلي في جدول الحالة!</p>
</div>
<p class="muted">لاحظ في نهاية الجدول دايماً فيه قاعدة افتراضية أخيرة: <code>deny all</code> (أي حاجة ما انطبقتش على القواعد اللي فوق تترفض!).</p>
`,

49: `
<p>النوع التالت من الجدران النارية أعمق من الهيدرز — بيبص كمان على <strong>بيانات التطبيق نفسها (<code dir="ltr">application data</code>)</strong>: ده هو الـ <strong><code dir="ltr">Application Gateway</code></strong> (اللي ناس بتسميه Proxy) <button type="button" data-go="slide:8:18" class="sref">سلايد 18</button>.</p>

<h4>1. إزاي بتشتغل Application Gateway؟ (مثال Telnet) <button type="button" data-go="slide:8:18" class="sref">سلايد 18</button></h4>
<ol>
  <li>بتجبر كل مستخدمي <code>telnet</code> إنهم يدخلوا الأول على الـ <strong>Gateway</strong> مش على السيرفر الخارجي مباشرة.</li>
  <li>للمستخدم المصرّح به بس، الـ Gateway بتفتح هي <strong>اتصال تاني</strong> بالوجهة البعيدة، وبتنقل البيانات بين الاتصالين (اتصال <em>host-to-gateway</em> ثم اتصال <em>gateway-to-remote host</em>).</li>
  <li>راوتر الفلترة بيقفل أي اتصال <code>telnet</code> خارجي مش طالع من الـ Gateway نفسها!</li>
</ol>

<h4>2. قيود ومحدودية الجدران النارية والـ Gateways <button type="button" data-go="slide:8:19" class="sref">سلايد 19</button></h4>
<div class="deep-box deep-warn">
  <ul>
    <li><strong><code dir="ltr">IP spoofing</code>:</strong> الراوتر ما يقدرش يتأكد لو البيانات <em>فعلاً</em> جاية من عنوان IP المرسل المذكور.</li>
    <li>كل تطبيق محتاج معاملة خاصة لازم يبقى ليه <strong>Application Gateway منفصلة</strong>.</li>
    <li>برامج العميل لازم تتظبط وتعرف عنوان الـ Gateway (مثلاً تحط IP الـ Proxy في المتصفح).</li>
    <li>المرشحات غالباً بتتعامل مع <strong>UDP</strong> بسياسة «يا كله يا بلاش» (<code dir="ltr">all or nothing</code>).</li>
    <li><strong>المقايضة الأبدية (<code dir="ltr">Tradeoff</code>):</strong> كل ما درجة الاتصال والانفتاح على العالم الخارجي تزيد، مستوى الأمان <strong>بيقل طبيعياً</strong>، والعكس! وحتى الأماكن عالية الحماية لسه بتتعرض لهجمات.</li>
  </ul>
</div>
`,

50: `
<p>بما إن الـ Firewalls بتبص بس على <strong>هيدرز TCP/IP</strong> ومش بتعمل ربط (<code dir="ltr">correlation</code>) بين الجلسات المختلفة، كنا محتاجين خط دفاع أذكى: <strong>نظام كشف التسلل (<code dir="ltr">IDS — Intrusion Detection System</code>)</strong> <button type="button" data-go="slide:8:20" class="sref">سلايد 20</button>!</p>

<h4>1. إيه اللي الـ IDS بيعمله ومش بيقدر عليه الـ Firewall؟ <button type="button" data-go="slide:8:20" class="sref">سلايد 20</button> <button type="button" data-go="slide:8:21" class="sref">21</button> <button type="button" data-go="slide:8:22" class="sref">22</button></h4>
<ul>
  <li><strong>الفحص العميق للحزم (<code dir="ltr">Deep Packet Inspection</code>):</strong> بيفتح <strong>محتوى الحزمة</strong> نفسه ويدور جواه على نصوص/بصمات فيروسات أو هجمات معروفة في قاعدة البيانات.</li>
  <li><strong>الربط بين عدة حزم وجلسات (<code dir="ltr">correlation among multiple packets</code>):</strong> عشان يكتشف هجمات بتتكون من كذا خطوة، زي:
    <br>– <strong><code dir="ltr">Port scanning</code> (مسح المنافذ):</strong> إرسال حزم لمنافذ الهدف لمعرفة حالتها: <strong>Open</strong> (مفتوح، غالباً يرد بـ <code>SYN/ACK</code>)، أو <strong>Closed</strong> (مغلق ويرد إنه غير متاح)، أو <strong>Filtered</strong> (محجوب بجدار ناري ومفيش رد!).
    <br>– <strong><code dir="ltr">Network mapping</code> (رسم خريطة الشبكة):</strong> تحديد الأجهزة والروابط وبنية الشبكة.
    <br>– <strong>هجمات DoS.</strong></li>
</ul>

<h4>2. أماكن وضع حساسات الـ IDS (DMZ والشبكة الداخلية) <button type="button" data-go="slide:8:23" class="sref">سلايد 23</button></h4>
<div class="deep-box">
  <p>في الشبكات الاحترافية بنستخدم <strong>أكتر من IDS sensor</strong> في أماكن مختلفة لأنواع فحص مختلفة: حساس في المنطقة منزوعة السلاح <strong><code dir="ltr">DMZ</code></strong> (اللي فيها السيرفرات العامة زي <strong>Web / FTP / DNS</strong>) وحساس تاني جوه <strong>الشبكة الداخلية (<code dir="ltr">internal network</code>)</strong> ورا الـ Firewall!</p>
</div>
`
});

/* ================= LECTURE 9 — EXTRA FROM 2025 (Lessons 51–55) ================= */
Object.assign(DEEP_NOTES, {
51: `
<p><span class="src-badge is-extra">محاضرة إضافية (دفعة 2025)</span> المحاضرة التاسعة عن <strong>أمن وخصوصية إنترنت الأشياء (<code dir="ltr">IoT Security and Privacy</code>)</strong> — الجزء الأول مأخوذ من محاضرات <strong>Dr. Jingjie Li</strong> (جامعة إدنبرة) <button type="button" data-go="slide:9:1" class="sref">سلايد 1</button> <button type="button" data-go="slide:9:5" class="sref">سلايد 5</button>.</p>

<h4>1. يعني إيه IoT وأمثلتها والتحديات الكبيرة؟ <button type="button" data-go="slide:9:3" class="sref">سلايد 3</button> <button type="button" data-go="slide:9:5" class="sref">سلايد 5</button></h4>
<p>كانت معروفة زمان بأسماء <strong><code dir="ltr">Ubiquitous computing</code></strong> (الحوسبة المنتشرة) أو <strong><code dir="ltr">Ambient computing</code></strong> (الحوسبة المحيطة): فكرتها دمج الحواسيب جوه البيئة حوالينا (زي الزراعة الذكية، أجهزة اللياقة، والمدن الذكية). بس ده جاب 5 تحديات ضخمة: <strong>الخصوصية (<code dir="ltr">Privacy</code>)، الأمان (<code dir="ltr">Security</code>)، الثقة (<code dir="ltr">Trust</code>)، البطارية (<code dir="ltr">Battery</code>)، وقدرة المعالجة المحدودة (<code dir="ltr">Computational power</code>)</strong>.</p>

<h4>2. قصص اختراق حقيقية من السلايدات <button type="button" data-go="slide:9:8" class="sref">سلايد 8</button> <button type="button" data-go="slide:9:9" class="sref">9</button> <button type="button" data-go="slide:9:10" class="sref">10</button></h4>
<div class="deep-box">
  <p><strong>• فندق Romantik Seehotel Jaegerwirt بالنمسا (يناير 2017):</strong> هجوم <strong>Ransomware</strong> شلّ نظام الفندق كله (الحجز + الكاشير + بطاقات الأبواب الإلكترونية) وكان فيه <strong>180 نزيل</strong>! الناس اتقفلت بره أوضها. الفندق اضطر يدفع فدية حوالي <strong>€1,500 بالبيتكوين</strong>! وبعد ما الهكرز سابوا <code dir="ltr">backdoor</code> وحاولوا تاني، الفندق قرر يرجع لـ <strong>المفاتيح المعدنية التقليدية</strong> وعلن القصة للتوعية.</p>
  <p><strong>• جرس الباب الذكي (<code dir="ltr">Smart Doorbell</code>):</strong> ثغرة في جهاز بيت بسيط ممكن تهدد خصوصية شبكة المنزل بالكامل.</p>
  <p><strong>• منظم ضربات القلب (<code dir="ltr">Pacemaker</code>):</strong> بيوضح إن تحديث الـ <strong>Firmware</strong> في الأجهزة الطبية مسألة حياة أو موت وسلامة جسدية مش مجرد بيانات!</p>
</div>
`,

52: `
<p><span class="src-badge is-extra">محاضرة إضافية (دفعة 2025)</span> ليه الناس رغم المخاطر الكتيرة لسه ما بتحميش أجهزتها الذكية؟ سلايد 12 لـ 17 بتستعرض سلوك المستخدم ومنهجية البحث في الخصوصية والأمان <button type="button" data-go="slide:9:12" class="sref">سلايد 12</button> <button type="button" data-go="slide:9:17" class="sref">سلايد 17</button>.</p>

<h4>1. الأسباب التلاتة لعدم حماية الناس لنفسهم <button type="button" data-go="slide:9:12" class="sref">سلايد 12</button> <button type="button" data-go="slide:9:13" class="sref">سلايد 13</button></h4>
<ol>
  <li><strong>الجهل/عدم الوعي:</strong> الناس مش عارفة المخاطر أو آليات الحماية أصلاً.</li>
  <li><strong>صعوبة الاستخدام:</strong> الناس مش قادرة تستخدم آليات الحماية المتاحة.</li>
  <li><strong>عدم الاكتراث:</strong> الناس مش مهتمة بالأمان والخصوصية.</li>
</ol>
<p>والسلايد بتطرح السؤال المهم: <em>هل وعي المستخدم (<code dir="ltr">awareness</code>) يساوي بالضرورة سلوك آمن (<code dir="ltr">secure behavior</code>)؟</em> (الإجابة العملية غالباً لأ!).</p>

<h4>2. رحلة المستخدم وتصميم الدراسة (Reddit + NLP + Qualitative) <button type="button" data-go="slide:9:14" class="sref">14</button> <button type="button" data-go="slide:9:15" class="sref">15</button> <button type="button" data-go="slide:9:17" class="sref">17</button></h4>
<ul>
  <li><strong>دورة تشكّل موقف المستخدم:</strong> بحث عن معلومة ← مقارنة منتجات ← شراء ← استخدام ← تخلّي/هجر (<code dir="ltr">abandonment</code>).</li>
  <li><strong>خطوات الدراسة:</strong> مناقشات <strong>Reddit</strong> ← اختيار عينات بمساعدة <strong>NLP</strong> (<code dir="ltr">NLP-assisted sampling</code>) ← تحليل محتوى نوعي (<code dir="ltr">Qualitative content analysis</code>).</li>
  <li><strong>الأسئلة البحثية التلاتة:</strong> إزاي المستخدمين <em>بيفكروا</em> في الأمان والخصوصية (considerations)؟ إزاي <em>بيردّوا فعل</em> (attitudes)؟ وإزاي <em>المناقشات أونلاين بتأثر عليهم</em>؟</li>
</ul>
`,

53: `
<p><span class="src-badge is-extra">محاضرة إضافية (دفعة 2025)</span> سلايد 18 لـ 22 بتشرح دور <strong>معالجة اللغة الطبيعية (<code dir="ltr">NLP</code>)</strong> مع بيانات إنترنت الأشياء (<code dir="ltr">IoT</code>) وتطبيقاتها وخوارزمياتها <button type="button" data-go="slide:9:18" class="sref">سلايد 18</button> <button type="button" data-go="slide:9:22" class="sref">سلايد 22</button>.</p>

<h4>1. التطبيقات الخمسة لـ NLP في IoT <button type="button" data-go="slide:9:19" class="sref">سلايد 19</button> <button type="button" data-go="slide:9:20" class="sref">سلايد 20</button></h4>
<ul>
  <li><strong>التفاعل والتحكم بالصوت:</strong> أوامر صوتية للأجهزة الذكية (مفيدة جداً لكبار السن وذوي الاحتياجات).</li>
  <li><strong>تحليل البيانات الضخمة:</strong> بيشمل <strong><code dir="ltr">Sentiment Analysis</code></strong> (تحليل مشاعر وآراء المستخدمين) و<strong><code dir="ltr">Anomaly Detection</code></strong> (اكتشاف التهديدات والأخطاء في سجلات النظام بوقت حسابي أقل).</li>
  <li><strong>الوسم الآلي وإدارة المعرفة:</strong> بناء <code dir="ltr">knowledge graphs</code> وربط الوثائق التقنية ببيانات الحساسات.</li>
  <li><strong>المساعدة البحثية:</strong> فلترة وتصنيف الأوراق العلمية في المراجعات المنهجية.</li>
  <li><strong>الأنظمة الواعية بالسياق (<code dir="ltr">Context-Aware</code>):</strong> زي مساعد ذكي في فصل متعدد اللغات يدمج الترجمة مع استشعار البيئة.</li>
</ul>

<h4>2. مراحل العملية والخوارزميات المستخدمة <button type="button" data-go="slide:9:21" class="sref">سلايد 21</button> <button type="button" data-go="slide:9:22" class="sref">سلايد 22</button></h4>
<div class="deep-box">
  <p><strong>المراحل:</strong> جمع بيانات متعددة الوسائط ← وحدة NLP (<code>tokenization</code>، <code>NER</code>، <code>sentiment analysis</code>) ← الدمج لتنفيذ قرارات وأفعال.</p>
  <p><strong>الخوارزميات (سلايد 22):</strong>
  <br>• <strong>RNNs &amp; CNNs:</strong> للبيانات المتسلسلة (صوت / سلاسل زمنية للحساسات والصيانة التنبؤية).
  <br>• <strong>LDA:</strong> لاكتشاف الموضوعات (<code dir="ltr">topic modeling</code>) في سجلات الصيانة والتقييمات.
  <br>• <strong>SVM &amp; Naive Bayes:</strong> لتصنيف النصوص وتحليل المشاعر.
  <br>• <strong>CRFs &amp; HMMs:</strong> لوسم التسلسلات (<code dir="ltr">sequence labeling</code>) وتحديد الكيانات والتعرف على الصوت.</p>
</div>
`,

54: `
<p><span class="src-badge is-extra">محاضرة إضافية (دفعة 2025)</span> رغم إن أجهزة IoT بتطلع أرقام ضخمة (<code dir="ltr">quantitative</code>)، بنحتاج <strong>التحليل النوعي (<code dir="ltr">Qualitative Data Analysis</code>)</strong> عشان نفهم <strong>«ليه»</strong> الأشياء بتحصل من كلام وتجارب وسياق المستخدمين <button type="button" data-go="slide:9:23" class="sref">سلايد 23</button> <button type="button" data-go="slide:9:24" class="sref">سلايد 24</button>!</p>

<h4>1. أمثلة الأسئلة ومصادر البيانات <button type="button" data-go="slide:9:23" class="sref">سلايد 23</button></h4>
<p>بيجاوب أسئلة زي: <em>ليه الناس بطّلت تستخدم الثرموستات الذكي؟ إيه شعورهم تجاه البيت الذكي؟</em> ومصادره: مقابلات المستخدمين، تقييمات التطبيقات، تذاكر الدعم الفني، وصف بيانات الحساسات، وملاحظات المراقبة.</p>

<h4>2. الخطوات الخمس للتحليل النوعي <button type="button" data-go="slide:9:24" class="sref">سلايد 24</button></h4>
<div class="deep-box deep-steps">
  <p><strong>1. Data Collection:</strong> جمع الآراء مع البيانات السياقية (كيف استُخدم الجهاز).</p>
  <p><strong>2. Data Preparation:</strong> تنظيف وتنظيم النصوص وتفريغ المقابلات (<code dir="ltr">transcribe</code>).</p>
  <p><strong>3. Coding:</strong> إعطاء «أكواد/وسوم» لمقاطع الكلام المهمة (مثل <code>"battery life"</code> أو <code>"frustration"</code>).</p>
  <p><strong>4. Theme Development:</strong> تجميع الأكواد المتشابهة في موضوعات أوسع (<code dir="ltr">themes</code>).</p>
  <p><strong>5. Interpretation:</strong> ربط الموضوعات برؤى شاملة عن تجربة المستخدم أو عيوب المنتج.</p>
</div>
`,

55: `
<p><span class="src-badge is-extra">محاضرة إضافية (دفعة 2025)</span> آخر درس في المحاضرة التاسعة بيستعرض أشهر <strong>تهديدات وأدوات وحلول أمن إنترنت الأشياء (IoT)</strong> (من قناة Ayoub Alsarhan) <button type="button" data-go="slide:9:25" class="sref">سلايد 25</button> <button type="button" data-go="slide:9:37" class="sref">سلايد 37</button>.</p>

<h4>1. قائمة التهديدات والهجمات المذكورة في السلايدات <button type="button" data-go="slide:9:26" class="sref">26</button> <button type="button" data-go="slide:9:27" class="sref">27</button> <button type="button" data-go="slide:9:30" class="sref">30</button> <button type="button" data-go="slide:9:31" class="sref">31</button></h4>
<ul>
  <li><strong><code dir="ltr">DDoS attack</code>:</strong> تحويل أجهزة IoT مخترقة إلى <strong>Botnet</strong> لإغراق خدمة وإسقاط إتاحتها.</li>
  <li><strong><code dir="ltr">Exploit HVAC</code>:</strong> استغلال أنظمة التكييف والتهوية والتدفئة المتصلة بالشبكة.</li>
  <li><strong><code dir="ltr">Rolling code attack</code>:</strong> مهاجمة آلية الأكواد المتجددة (المستخدمة مثلاً في ريموتات السيارات والبوابات).</li>
  <li><strong><code dir="ltr">BlueBorne attack</code>:</strong> هجوم يستهدف الأجهزة المزودة بتقنية <strong>Bluetooth</strong>!</li>
  <li><strong><code dir="ltr">Jamming attack</code>:</strong> التشويش اللاسلكي اللي بيمنع الإرسال/الاستقبال (يضرب <strong>Availability</strong> مباشرة!).</li>
  <li><strong><code dir="ltr">Remote access using backdoor</code> و <code dir="ltr">Smart/Grid industrial devices</code>:</strong> اختراق الأجهزة الصناعية وشبكات الطاقة عبر أبواب خلفية.</li>
  <li><strong><code dir="ltr">SDR-based attacks</code> و <code dir="ltr">Fault injection attacks</code>:</strong> هجمات باستخدام الراديو المعرّف برمجياً (<code dir="ltr">SDR</code>) أو حقن الأعطال الفيزيائية.</li>
</ul>

<h4>2. أدوات الحماية وإجراءات التصدّي (Countermeasures) <button type="button" data-go="slide:9:35" class="sref">35</button> <button type="button" data-go="slide:9:36" class="sref">36</button> <button type="button" data-go="slide:9:37" class="sref">37</button></h4>
<div class="deep-box">
  <p><strong>أمثلة أدوات الحماية (سلايد 36):</strong> <code dir="ltr">SeaCat.io</code>، و<code dir="ltr">DigiCert IoT Device Manager</code>، و<code dir="ltr">FortiNAC</code>.</p>
  <p><strong>أهم إجراءات التصدّي (سلايد 37):</strong> تعطيل حسابات الضيف والتجربة (<code dir="ltr">guest/demo accounts</code>)، تفعيل قفل الحساب بعد المحاولات الفاشلة المتكررة، المصادقة القوية، عزل شبكات التحكم عن الشبكة العامة، التشفير، وتحديث الـ <strong>Firmware</strong> باستمرار!</p>
</div>
`
});

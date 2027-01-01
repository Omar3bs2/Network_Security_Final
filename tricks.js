/* =====================================================================
   Dr. Hossam Mahmoud Moftah — Quick Tricks & Exam Comparison Tables
   ===================================================================== */

const NETSEC_TRICKS = [
  {
    badge: 'محاضرة 1', title: '🛡️ Passive vs Active Attacks (تريكة متكررة)',
    html: `<div class="compare"><table dir="ltr"><thead><tr><th>Passive (مراقبة فقط)</th><th>Active (تغيير/تأثير)</th></tr></thead><tbody>
      <tr><td>Release of message contents</td><td>Masquerade (انتحال)</td></tr>
      <tr><td>Traffic analysis (توقيت/حجم)</td><td>Replay (إعادة إرسال قديم!)</td></tr>
      <tr><td>Eavesdropping</td><td>Modification / DoS &amp; DDoS</td></tr>
    </tbody></table></div>
    <p><b>التريكة:</b> الـ <code>Replay attack</code> يعتبر <b>Active</b> حتى لو الحزمة متغيّرتش حرف واحد! و<code>Traffic analysis</code> يعتبر <b>Passive</b>!</p>`
  },
  {
    badge: 'محاضرة 1', title: '🎯 Security Goals & X.800 Services',
    html: `<ul>
      <li><b>Confidentiality:</b> منع كشف المحتوى | <b>Privacy:</b> تحكّم الشخص في بياناته.</li>
      <li><b>Integrity:</b> منع التعديل غير المصرّح | <b>Availability:</b> الخدمة متاحة وقت الحاجة.</li>
      <li><b>Authenticity:</b> التحقق من الهوية | <b>Accountability:</b> ربط كل فعل بفاعل فريد.</li>
      <li><b>Nonrepudiation:</b> منع إنكار المشاركة (يحتاج <b>Trusted Third Party</b>).</li>
      <li><b>Access Control:</b> صلاحياتك بعد ما تتعرف هويتك (تقرأ بس متعدلش).</li>
      <li><b>Data-origin auth</b> (connectionless) vs <b>Peer-entity auth</b> (connection-oriented).</li>
    </ul>`
  },
  {
    badge: 'محاضرة 2–3', title: '🔐 DES / 3DES / AES / RC4',
    html: `<div class="compare"><table dir="ltr"><thead><tr><th>Cipher</th><th>Type</th><th>Block</th><th>Key</th></tr></thead><tbody>
      <tr><th>DES</th><td>Block (Feistel, 16r)</td><td>64-bit</td><td>56-bit</td></tr>
      <tr><th>3DES</th><td>Block (EDE3)</td><td>64-bit</td><td>Opt1:168 / Opt2:112 / Opt3:56</td></tr>
      <tr><th>AES (FIPS 197)</th><td>Block (Rijndael)</td><td><b>128-bit</b></td><td>128 / 192 / 256-bit</td></tr>
      <tr><th>RC4</th><td>Stream (bytes)</td><td>—</td><td>KSA init + PRGA stream</td></tr>
    </tbody></table></div>
    <p><b>التريكة:</b> في <b>AES-256</b> حجم البلوك بيفضل <b>128 بت</b>! وجولة AES الأخيرة مفيهاش <b>MixColumns</b>! و<code>ShiftRows</code> بيدوّر الصفوف 0, 1, 2, 3 للشمال.</p>`
  },
  {
    badge: 'محاضرة 3–4', title: '🔑 مين بيستخدم أنهي مفتاح؟ (سؤال مضمون!)',
    html: `<div class="compare"><table dir="ltr"><thead><tr><th>العملية</th><th>المرسل / الموقّع</th><th>المستقبل / المتحقق</th></tr></thead><tbody>
      <tr><th>Encryption (السرية)</th><td>Receiver's <b>Public</b></td><td>Receiver's <b>Private</b></td></tr>
      <tr><th>Digital Signature</th><td>Signer's <b>Private</b></td><td>Signer's <b>Public</b></td></tr>
    </tbody></table></div>
    <p><b>تريكات سريعة:</b> <b>Diffie-Hellman</b> (1976) أول خوارزمية منشورة للمفتاح العام (لتبادل مفتاح فقط). <b>Kerberos</b> يعتمد على <b>Symmetric</b> مش Public-key! <b>ECC</b> أمان مكافئ لـ RSA بمفاتيح <b>أصغر بكتير</b>.</p>`
  },
  {
    badge: 'محاضرة 4', title: '🧬 خصائص الهاش و HMAC',
    html: `<ul>
      <li><b>Preimage resistance:</b> صعب تجيب الرسالة من البصمة (<code>One-way</code>).</li>
      <li><b>Second preimage:</b> عندك رسالة <code>m1</code>، صعب تلاقي <code>m2</code> بنفس بصمتها.</li>
      <li><b>Collision resistance:</b> صعب تلاقي <b>أي رسالتين</b> مختلفتين بنفس البصمة!</li>
      <li><b>HMAC:</b> يدخل <b>secret key</b> مع Hash لتوفير Authentication &amp; Integrity.</li>
      <li><b>DSS:</b> يستخدم <code>SHA-1 + DSA</code> (توقيع فقط، لا تشفير ولا تبادل مفاتيح!).</li>
    </ul>`
  },
  {
    badge: 'محاضرة 5', title: '📧 Secure Email & TLS 1.2 vs TLS 1.3',
    html: `<ul>
      <li><b>PGP / S/MIME:</b> يجمع Compression + Digital Signature + Symmetric (session key) + Asymmetric لتشفير الـ session key.</li>
      <li><b>TLS:</b> يعمل فوق TCP لحماية اتصال التطبيق (HTTPS).</li>
      <li><b>TLS 1.3</b> أسرع وأكثر أماناً: حذف الخوارزميات الضعيفة، <b>1-RTT handshake</b>، ويدعم <b>0-RTT</b> عند إعادة الاتصال (مع مخاطرة Replay!).</li>
    </ul>`
  },
  {
    badge: 'محاضرة 6', title: '🌐 IPsec: AH vs ESP × Transport vs Tunnel',
    html: `<div class="compare"><table dir="ltr"><thead><tr><th>Protocol</th><th>Confidentiality</th><th>Integrity &amp; Auth</th></tr></thead><tbody>
      <tr><th>AH</th><td>❌ لا تشفير</td><td>✅ (يشمل IP header!)</td></tr>
      <tr><th>ESP</th><td>✅ تشفير</td><td>✅ (اختياري، لا يشمل outer IP)</td></tr>
    </tbody></table></div>
    <ul>
      <li><b>Transport Mode:</b> يشفر الـ Payload فقط (Host-to-Host).</li>
      <li><b>Tunnel Mode:</b> يشفر الـ Packet بالكامل + New IP Header (Site-to-Site VPN).</li>
      <li><b>IKE:</b> يدير ويتفاوض على المفاتيح والـ SA (Security Associations).</li>
    </ul>`
  },
  {
    badge: 'محاضرة 7–8', title: '📶 Wi-Fi Security, Firewalls & IDS',
    html: `<ul>
      <li><b>WEP</b> (مكسور، RC4 + IV قصير) → <b>WPA</b> (TKIP) → <b>WPA2</b> (AES-CCMP) → <b>WPA3</b> (SAE / Dragonfly لمنع offline dictionary attacks).</li>
      <li><b>Firewall:</b> Stateless Packet Filter | Stateful Inspection (يتابع حالة الاتصال) | Application Proxy.</li>
      <li><b>IDS:</b> <code>Signature-based</code> (يكتشف المعروف فقط، Fast، قليل False Positives) vs <code>Anomaly-based</code> (يكتشف الهجمات الجديدة Zero-day، أكثر False Positives).</li>
      <li><b>NIDS</b> يراقب الشبكة | <b>HIDS</b> يراقب جهاز واحد (logs/files).</li>
    </ul>`
  }
];

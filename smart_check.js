'use strict';
/* =====================================================================
   Smart Written Answer Checker — Academically Strict & Typo-Aware
   Used by Completion Practice, 8-Q Challenge, Practice Finals A/B/C,
   and Generated 38-Q Mock Final Exams.
   ===================================================================== */

function nsNorm(s) {
  return String(s ?? '')
    .toLowerCase()
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '') // strip accents e.g. Damgård -> Damgard
    .replace(/[\u2018\u2019'`’]/g, "'")
    .replace(/[\u2013\u2014\-_/]+/g, ' ')
    .replace(/[.,;:!?()\[\]{}"]/g, ' ')
    .replace(/\b(the|a|an)\b/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function nsCompact(s) {
  return nsNorm(s).replace(/\s+/g, '');
}

function nsLevenshtein(a, b) {
  const m = a.length, n = b.length;
  if (!m) return n;
  if (!n) return m;
  const dp = new Array(n + 1);
  for (let j = 0; j <= n; j++) dp[j] = j;
  for (let i = 1; i <= m; i++) {
    let prev = dp[0];
    dp[0] = i;
    for (let j = 1; j <= n; j++) {
      const tmp = dp[j];
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[j] = Math.min(dp[j] + 1, dp[j - 1] + 1, prev + cost);
      prev = tmp;
    }
  }
  return dp[n];
}

// Technically distinct concept pairs that MUST NOT be treated as "minor typos"
const NS_CONFLICT_PAIRS = [
  ['stateless', 'stateful'],
  ['symmetric', 'asymmetric'],
  ['public', 'private'],
  ['encryption', 'decryption'],
  ['encipher', 'decipher'],
  ['plaintext', 'ciphertext'],
  ['passive', 'active'],
  ['confidentiality', 'integrity'],
  ['confidentiality', 'availability'],
  ['integrity', 'availability'],
  ['origin', 'destination'],
  ['connection', 'connectionless'],
  ['with recovery', 'without recovery'],
  ['data', 'system'],
  ['client', 'server'],
  ['inbound', 'outbound'],
  ['transport', 'tunnel'],
  ['main', 'aggressive'],
  ['ah', 'esp'],
  ['sa', 'spi'],
  ['spd', 'sad'],
  ['imsi', 'imei'],
  ['mme', 'hss'],
  ['supplicant', 'authenticator'],
  ['authentication', 'authorization'],
  ['qualitative', 'quantitative'],
  ['coding', 'theme'],
  ['sentiment', 'anomaly'],
  ['encryption', 'hashing'],
  ['vpn', 'ipsec'],
  ['tcp', 'udp'],
  ['dos', 'ddos'],
  ['firewall', 'ids'],
  ['ids', 'ips'],
  ['hmac', 'mac'],
  ['eap', 'eap tls'],
  ['clienthello', 'serverhello'],
  ['encryption key', 'mac key'],
  ['peer entity', 'data origin'],
  ['pptp', 'l2tp'],
  ['ch', 'maj'],
  ['sha 1', 'sha 2'],
  ['sha1', 'sha2'],
  ['sha 2', 'sha 512'],
  ['syn', 'ack'],
  ['syn', 'fin'],
  ['ack', 'fin'],
  ['open', 'closed'],
  ['closed', 'filtered'],
  ['open', 'filtered'],
  ['ipad', 'opad'],
  ['kc', 'ks'],
  ['mc', 'ms'],
  ['trng', 'prng'],
  ['prng', 'prf'],
  ['sha 1', 'sha 2'],
  ['sha1', 'sha2'],
  ['preimage', 'second preimage'],
  ['1 rtt', '0 rtt'],
  ['1rtt', '0rtt'],
  ['4g', '5g'],
  ['6', '17'],
  ['128', '256'],
  ['256', '512'],
  ['512', '1024'],
  ['128', '512'],
  ['alice', 'bob'],
  ['remote access', 'site to site']
];

const NS_EXTRA_ALTS = {
  'security association (sa)': ['sa', 'security association'],
  'internet of things (iot)': ['iot', 'internet of things'],
  'natural language processing (nlp)': ['nlp', 'natural language processing'],
  'virtual private network (vpn)': ['vpn', 'virtual private network'],
  'certificate authority (ca)': ['ca', 'certificate authority'],
  'access control list (acl)': ['acl', 'access control list'],
  'intrusion detection system (ids)': ['ids', 'intrusion detection system'],
  'deep packet inspection (dpi)': ['dpi', 'deep packet inspection'],
  'demilitarized zone (dmz)': ['dmz', 'demilitarized zone'],
  'transport layer security (tls)': ['tls', 'transport layer security'],
  'secure sockets layer (ssl)': ['ssl', 'secure sockets layer'],
  'key derivation function (kdf)': ['kdf', 'key derivation function'],
  'zero round trip time (0-rtt)': ['0-rtt', '0 rtt', '0rtt', 'zero rtt', 'zero round trip time'],
  'one round trip (1-rtt)': ['1-rtt', '1 rtt', '1rtt', 'one rtt', 'one round trip', 'one round trip time'],
  'toy tls (t-tls)': ['toy tls', 't-tls', 'ttls'],
  'master secret (ms)': ['master secret', 'ms'],
  'symmetric session key (ks)': ['symmetric session key', 'session key', 'ks'],
  'internet protocol security (ipsec)': ['ipsec', 'ip security', 'internet protocol security'],
  'authentication header (ah)': ['ah', 'authentication header'],
  'encapsulating security payload (esp)': ['esp', 'encapsulating security payload', 'encapsulation security protocol'],
  'spi (security parameters index)': ['spi', 'security parameters index', 'security parameter index'],
  'security policy database (spd)': ['spd', 'security policy database'],
  'security association database (sad)': ['sad', 'security association database'],
  'two ipsec sas': ['2', 'two', 'two sas', '2 sas', '2 ipsec sas', 'two ipsec sas'],
  'internet key exchange (ike)': ['ike', 'internet key exchange', 'ikev1'],
  'pre-shared key (psk)': ['psk', 'pre-shared key', 'pre-shared secret', 'preshared key'],
  'public key infrastructure (pki)': ['pki', 'public key infrastructure'],
  'ike security association (ike sa)': ['ike sa', 'isakmp sa', 'ike security association'],
  'extensible authentication protocol (eap)': ['eap', 'extensible authentication protocol'],
  'eap over lan (eapol)': ['eapol', 'eap over lan'],
  'mobility management entity (mme)': ['mme', 'mobility management entity'],
  'home subscriber server (hss)': ['hss', 'home subscriber server', 'home subscriber service'],
  'international mobile subscriber identity (imsi)': ['imsi', 'international mobile subscriber identity'],
  'access point (ap)': ['ap', 'access point'],
  'authentication server (as)': ['as', 'authentication server'],
  'base station (bs)': ['bs', 'base station'],
  'remote authentication dial-in user service': ['radius', 'remote authentication dial-in user service'],
  'latent dirichlet allocation (lda)': ['lda', 'latent dirichlet allocation'],
  'named entity recognition (ner)': ['ner', 'named entity recognition'],
  'recurrent neural networks (rnns)': ['rnns', 'rnn', 'recurrent neural network', 'recurrent neural networks'],
  'convolutional neural networks (cnns)': ['cnns', 'cnn', 'convolutional neural network', 'convolutional neural networks'],
  'support vector machines (svms)': ['svms', 'svm', 'support vector machine', 'support vector machines'],
  'distributed denial of service (ddos)': ['ddos', 'distributed denial of service'],
  'denial of service (dos)': ['dos', 'denial of service'],
  'man-in-the-middle attack (mitm)': ['mitm', 'man in the middle', 'man-in-the-middle', 'man-in-the-middle attack'],
  'software-defined radio (sdr)': ['sdr', 'software-defined radio', 'software defined radio'],
  'software as a service (saas)': ['saas', 'software as a service'],
  'one-time pad (otp)': ['otp', 'one-time pad', 'vernam cipher', 'vernam'],
  'diffie-hellman (dh)': ['dh', 'diffie-hellman', 'diffie hellman'],
  'elliptic-curve diffie-hellman (ecdh)': ['ecdh', 'elliptic-curve diffie-hellman', 'elliptic curve diffie hellman'],
  'elliptic-curve cryptography (ecc)': ['ecc', 'elliptic-curve cryptography', 'elliptic curve cryptography'],
  'digital signature algorithm (dsa)': ['dsa', 'digital signature algorithm'],
  'message authentication code (mac)': ['mac', 'message authentication code'],
  'quantum key distribution (qkd)': ['qkd', 'quantum key distribution'],
  'post-quantum cryptography (pqc)': ['pqc', 'post-quantum cryptography', 'post quantum cryptography'],
  'true random number generator (trng)': ['trng', 'true random number generator'],
  'pseudorandom number generator (prng)': ['prng', 'pseudorandom number generator'],
  'pseudorandom function (prf)': ['prf', 'pseudorandom function'],
  'data encryption standard (des)': ['des', 'data encryption standard'],
  'triple des (3des)': ['3des', 'triple des', 'tdes'],
  'advanced encryption standard (aes)': ['aes', 'advanced encryption standard', 'rijndael'],
  'encrypt-decrypt-encrypt (ede)': ['ede', 'encrypt-decrypt-encrypt', 'encrypt decrypt encrypt'],
  'encryption (enciphering)': ['encryption', 'enciphering', 'encipher', 'encrypt'],
  'decryption (deciphering)': ['decryption', 'deciphering', 'decipher', 'decrypt'],
  'internet control message protocol (icmp)': ['icmp', 'internet control message protocol'],
  'syn (synchronize)': ['syn', 'synchronize'],
  'ack (acknowledgment)': ['ack', 'acknowledgment', 'acknowledgement'],
  'fin (finish)': ['fin', 'finish'],
  'inner pad (ipad)': ['ipad', 'inner pad'],
  'outer pad (opad)': ['opad', 'outer pad'],
  'merkle-damgard construction': ['merkle-damgard', 'merkle damgard', 'merkle-damgard construction'],
  'ubiquitous or ambient computing': ['ubiquitous computing', 'ambient computing', 'ubiquitous or ambient computing'],
  'battery capacity and computing power': ['battery and computing power', 'battery capacity and computing power', 'battery and computational power'],
  'guest and demo accounts': ['guest and demo', 'guest and demo accounts', 'demo and guest accounts'],
  '6 and 17': ['6, 17', '6 and 17', '6 & 17', '6 17'],
  '0 and 1': ['0, 1', '0 and 1', '0 & 1', '0 1'],
  'kc and ks': ['kc, ks', 'kc and ks', 'kc & ks', 'kc ks'],
  'mc and ms': ['mc, ms', 'mc and ms', 'mc & ms', 'mc ms'],
  'nonceas and noncem': ['nonceas and noncem', 'nonceas, noncem', 'nonce as and nonce m'],
  'resm and xreshss': ['resm and xreshss', 'resm, xreshss', 'res m and xres hss'],
  '1024 bits and 512 bits': ['1024 and 512', '1024 bits and 512 bits', '1024, 512', '1024-bit and 512-bit'],
  '80 rounds': ['80', '80 rounds', '80 steps'],
  '1024': ['1024', '1024 bits', '1024-bit'],
  '8': ['8', '8 bits', '8-bit', 'eight'],
  '2': ['2', 'two', 'phase 2', 'phase two', '2 (phase two)'],
  'tunneling': ['tunneling', 'tunnelling'],
  'tls record': ['tls record', 'record', 't-tls record'],
  'clienthello': ['clienthello', 'client hello'],
  'serverhello': ['serverhello', 'server hello'],
  'km-ap': ['km-ap', 'kmap', 'km ap'],
  'nonrepudiation': ['nonrepudiation', 'non-repudiation', 'non repudiation'],
  'nonrepudiation of origin': ['nonrepudiation of origin', 'non-repudiation of origin'],
  'nonrepudiation of destination': ['nonrepudiation of destination', 'non-repudiation of destination'],
  'second-preimage resistance': ['second-preimage resistance', 'second preimage resistance', 'weak collision resistance', 'weak collision resistant'],
  'collision resistance': ['collision resistance', 'strong collision resistance', 'collision resistant'],
  'preimage resistance': ['preimage resistance', 'one-way property', 'one-way', 'one way'],
  'data-origin authentication': ['data-origin authentication', 'data origin authentication'],
  'brute-force attack': ['brute-force attack', 'brute force attack', 'brute force', 'exhaustive key search'],
  'ciphertext-only attack': ['ciphertext-only', 'ciphertext-only attack', 'ciphertext only'],
  'known-plaintext attack': ['known-plaintext', 'known-plaintext attack', 'known plaintext'],
  'chosen-plaintext attack': ['chosen-plaintext', 'chosen-plaintext attack', 'chosen plaintext'],
  'chosen-ciphertext attack': ['chosen-ciphertext', 'chosen-ciphertext attack', 'chosen ciphertext'],
  'chosen-text attack': ['chosen-text', 'chosen-text attack', 'chosen text'],
  'feistel structure': ['feistel', 'feistel structure', 'feistel cipher'],
  'remote-access vpn': ['remote-access vpn', 'remote access vpn', 'remote access'],
  'site-to-site vpn': ['site-to-site vpn', 'site to site vpn', 'site to site'],
  'anti-replay window': ['anti-replay window', 'sliding window', 'window'],
  'hmac': ['hmac', 'hashed message authentication code', 'keyed-hash message authentication code'],
  'traceroute': ['traceroute', 'trace route'],
  'tracert': ['tracert'],
  'jamming': ['jamming', 'jamming attack'],
  'blueborne': ['blueborne', 'blueborne attack'],
  'sybil attack': ['sybil', 'sybil attack'],
  'firewall': ['firewall', 'firewalls'],
  'eap-tls': ['eap-tls', 'eap tls'],
  'rsa': ['rsa'],
  'bb84': ['bb84'],
  'x.509': ['x.509', 'x509'],
  'https': ['https'],
  'quic': ['quic'],
  'hvac': ['hvac'],
  'imsi': ['imsi'],
  'imei': ['imei'],
  'msisdn': ['msisdn'],
  'isakmp': ['isakmp'],
  'kerberos': ['kerberos'],
  'dirichlet': ['dirichlet'],
  'subscriber': ['subscriber'],
  'uniform': ['uniform', 'uniform distribution']
};

function getAcceptedAnswers(item) {
  const ans = item.answer || item.ans || '';
  // Reviewed term-specific aliases take priority — NEVER blindly split arbitrary parentheses!
  if (Array.isArray(item.acceptedAliases) && item.acceptedAliases.length) {
    return [...new Set([ans, ...item.acceptedAliases])].filter(Boolean);
  }
  const rawSet = new Set([ans]);
  if (Array.isArray(item.alts)) item.alts.forEach(a => rawSet.add(a));
  const low = ans.toLowerCase().trim();
  if (NS_EXTRA_ALTS[low]) NS_EXTRA_ALTS[low].forEach(a => rawSet.add(a));
  // Legacy fallback for fill-in-the-blanks items that explicitly follow "Full Name (ACR)"
  const m = ans.match(/^(.+?)\s*\(([A-Za-z0-9\-/\.]{2,10})\)\s*$/);
  if (m) {
    const p1 = m[1].trim(), p2 = m[2].trim();
    if (p1.length >= 2) rawSet.add(p1);
    if (p2.length >= 2) rawSet.add(p2);
  }
  return [...rawSet].filter(Boolean);
}

function hasTechnicalConflict(uNorm, tNorm) {
  if (uNorm === tNorm) return false;
  // Exact numeric mismatch check
  const uNums = uNorm.match(/\b\d+\b/g) || [];
  const tNums = tNorm.match(/\b\d+\b/g) || [];
  if (uNums.length && tNums.length && uNums.join(',') !== tNums.join(',')) return true;

  for (const [a, b] of NS_CONFLICT_PAIRS) {
    const reA = new RegExp(`(^|\\s)${a.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(\\s|$)`);
    const reB = new RegExp(`(^|\\s)${b.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(\\s|$)`);
    if ((reA.test(uNorm) && reB.test(tNorm) && !reA.test(tNorm)) ||
        (reB.test(uNorm) && reA.test(tNorm) && !reB.test(tNorm))) {
      return true;
    }
  }
  return false;
}

function checkCompletionAnswer(userInput, item) {
  const modelAns = item.answer || item.ans || '';
  const raw = String(userInput ?? '').trim();
  if (!raw) {
    return { status: 'empty', score: 0, selfReview: false, suggestion: modelAns, message: 'اكتب إجابتك الأول أو اعرض الحل.' };
  }
  const uNorm = nsNorm(raw);
  const uComp = nsCompact(raw);
  const accepted = getAcceptedAnswers(item);

  // 1. Exact normalized match (handles case, whitespace, punctuation, accents, reviewed aliases)
  for (const alt of accepted) {
    const aNorm = nsNorm(alt);
    if (uNorm === aNorm || uComp === nsCompact(alt)) {
      return {
        status: 'exact', score: 1, selfReview: false, suggestion: modelAns,
        message: 'إجابة صحيحة تماماً! ✓'
      };
    }
  }

  // 2. Careful typo detection (strictly guarded against technical conflicts!)
  let bestDist = Infinity, bestAlt = null;
  for (const alt of accepted) {
    const aNorm = nsNorm(alt);
    // Do NOT fuzzy-match pure numbers or ultra-short 1–3 char acronyms (e.g., SA vs CA, AH vs DH)
    if (/^\d+$/.test(aNorm) || aNorm.length <= 3) continue;
    if (hasTechnicalConflict(uNorm, aNorm)) continue;
    const d = nsLevenshtein(uNorm, aNorm);
    const ratio = d / Math.max(uNorm.length, aNorm.length);
    if (d <= 2 && ratio <= 0.25 && d < bestDist) {
      bestDist = d;
      bestAlt = alt;
    }
  }
  if (bestAlt) {
    return {
      status: 'close', score: 0, selfReview: true, suggestion: modelAns,
      message: `قريبة جداً! قد تقصد "${modelAns}" — راجع الإملاء واختار لنفسك إذا كنت تقصد نفس المصطلح.`
    };
  }

  return {
    status: 'wrong', score: 0, selfReview: false, suggestion: modelAns,
    message: 'إجابة غير مطابقة — راجع المصطلح العلمي الصحيح والمعنى تحت.'
  };
}

const checkTermAnswer = checkCompletionAnswer;

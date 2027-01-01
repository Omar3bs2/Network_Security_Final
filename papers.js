const exams={};
{
const first=[
[3,30,"What is the main purpose of a hash function?",["Generate a unique fixed-size key for data","Generate a unique fixed-size digest for data","Generate a unique variable-size digest for data","Provide confidentiality"],1,"الكلمة الفاصلة هي digest (بصمة) بطول ثابت. كلمة unique هنا حسب صياغة الورقة، لكن ثبات الطول مش ضمان إن كل رسالتين مختلفتين مستحيل يكون ليهم نفس البصمة."],
[3,32,"Which property of a secure hash function ensures that it is computationally infeasible to find two inputs producing the same output?",["Preimage resistance","Second preimage resistance","Collision resistance","Digest resistance"],2,"السؤال قال أي مدخلين. لو كان محدد رسالة بعينها وبيدوّر على رسالة تانية بنفس البصمة، كان المقصود Second preimage."],
[1,29,'What does the term “nonrepudiation” mean in digital security?',["Ensuring users cannot deny their actions","Ensuring users can validate their actions","Ensuring data confidentiality","Ensuring random number generation"],0,"Nonrepudiation (عدم الإنكار) بتوفر دليل يمنع طرف من إنكار مشاركته. خلي بالك من كلمة deny."],
[1,22,"Which of the following is a type of active attack?",["Eavesdropping","Traffic analysis","Replay attack","Release of message contents"],2,"إعادة إرسال رسالة قديمة بتضيف حركة على الشبكة وده هجوم نشط. الاختيارات التانية مجرد مراقبة. راجع كمان سلايد 17 و20."],
[4,10,"SHA-1 produces a hash value of:",["64 bits","128 bits","160 bits","256 bits"],2,"بص على صف Message Digest Size في عمود SHA-1. البصمة 160 بت، إنما البلوك 512 بت."],
[4,10,"In SHA-512, the message is processed in blocks of:",["512 bits","128 bits","256 bits","1024 bits"],3,"السؤال عن Block Size. كل بلوك 1024 بت، وكل كلمة 64 بت، والبصمة في الآخر 512 بت. جدول 10 وخطوات سلايد 9 بيفرقوا بينهم."],
[4,20,"In a digital signature system, the verifier uses:",["The verifier’s public key","The verifier’s private key","The signer’s public key","The signer’s private key"],2,"اللي بيوقّع بيستخدم مفتاحه الخاص. اللي بيتحقق محتاج المفتاح العام لنفس الشخص اللي وقّع. ركز في صاحب المفتاح."]
];
const mid26=[
[2,18,"Which of the following is considered the primary block cipher used today?",["DES","3DES","AES","RC4"],2,"كلمة primary في سلايد 18 جاية مع AES. وجود 3DES في أمثلة السلايد أو في الإرشادات القديمة مش معناه إنه الاختيار الأساسي."],
[4,23,"Which entity can be used to provide nonrepudiation if needed?",["Hashing server","DNS server","Key repeater","Trusted third party"],3,"السلايد بتوضح إن طرف موثوق ممكن يثبت المشاركة في الاتصال. البصمة لوحدها ما بتثبتش هوية صاحب الرسالة."],
[3,21,"Which algorithm was the first publicly proposed public-key system?",["RSA","Diffie-Hellman","AES","ECC"],1,"سلايد 15 بتذكر Diffie وHellman وسنة 1976، وسلايد 21 بتسميه أول خوارزمية منشورة بالمفتاح العام. استخدامه هنا للاتفاق على مفتاح."],
[3,19,"Adam chooses p = 3, q = 13 and e = 23 for RSA. What is the deciphering key (n, d)?",["(39, 20)","(39, 32)","(39, 17)","None of the mentioned"],3,"في مثال الورقة n = 3 × 13 = 39 و φ = 2 × 12 = 24. القيمة d = 23 بتحقق 23 × 23 = 22 × 24 + 1. الزوج (39, 23) مش ضمن الاختيارات."],
[3,19,"Using Adam’s RSA values (n = 39, e = 23), encrypt the message M = 29. What is C?",["33","35","41","None of the mentioned"],1,"التشفير بالمفتاح العام. بالتعويض في قانون السلايد، C = 29²³ mod 39 = 35. خد باقي القسمة في الآخر."],
[3,19,"For the RSA example p = 3, q = 13, e = 23, the ciphertext is C = 37. What is the decrypted M?",["19","20","29","None of the mentioned"],0,"هنا الرسالة المشفرة اتغيّرت. باستخدام d = 23 في نفس المثال، M = 37²³ mod 39 = 19. ما تستخدمش ناتج السؤال السابق بدل 37."],
[3,22,"Ayman and Belal use Diffie-Hellman with p = 17, g = 3, a = 19 and b = 21. What is Ayman’s public value A?",["9","10","11","None of the mentioned"],1,"عشان تحسب القيمة العامة لأيمن استخدم a. بالتعويض A = 3¹⁹ mod 17 = 10."],
[3,22,"With p = 17, g = 3, a = 19 and b = 21, what is Belal’s public value B?",["3","4","5","None of the mentioned"],2,"بلال بيستخدم الأس بتاعه b = 21، فالقيمة العامة B = 3²¹ mod 17 = 5."],
[3,22,"With p = 17, g = 3, a = 19 and b = 21, what is the shared Diffie-Hellman key K?",["6","7","8","None of the mentioned"],0,"أيمن يستخدم قيمة بلال العامة مع الأس الخاص بأيمن. K = 5¹⁹ mod 17 = 6. هتطلع نفس النتيجة عند بلال من 10²¹ mod 17."]
];
const mid25=[
[3,7,"What does PRGA stand for in RC4?",["Pseudo Random Generation Algorithm","Public Random Generator Algorithm","Prime Random Generation Algorithm","Pseudo Real Generation Algorithm"],0,"في سكشن 3 صفحة 3، KSA بتجهّز الحالة وPRGA بتولّد تيار المفاتيح. سلايد المحاضرة بيعرض النموذج العام للتيار.","rc4"],
[3,9,"Which of the following is a requirement for stream cipher keystreams?",["Short period","Easily predictable","Large period","Deterministic repetition"],2,"المطلوب فترة طويلة قبل تكرار التتابع. افتكر كلمة large period في أول نقطة في السلايد."],
[3,7,"Which of the following best describes RC4?",["Block cipher with fixed block size","Stream cipher using Hash function","Block cipher using permutation of bytes","Stream cipher using permutation of bytes"],3,"RC4 تشفير انسيابي. سكشن 3 صفحتي 2 و3 بيوضحوا إن الحالة مبنية على إعادة ترتيب البايتات.","rc4"],
[3,19,"Adam chooses p = 29, q = 17 and e = 157 for RSA. What is the deciphering key (n, d)?",["(493, 116)","(493, 107)","(493, 118)","None of the mentioned"],3,"n = 493 و φ = 28 × 16 = 448. في المثال d = 117 لأن 157 × 117 = 41 × 448 + 1. ركز إن الاختيارات فيها 116 و118 فقط حوالين الإجابة."],
[3,19,"Using Adam’s RSA public key (n = 493, e = 157), encrypt M = 77. What is C?",["224","246","146","None of the mentioned"],1,"التعويض عن الرسالة في قانون التشفير بيدي C = 77¹⁵⁷ mod 493 = 246."],
[3,19,"For the RSA example p = 29, q = 17, e = 157, the ciphertext is C = 130. What is M?",["267","365","467","None of the mentioned"],3,"في المثال المفتاح الخاص بيستخدم d = 117. الناتج M = 130¹¹⁷ mod 493 = 367. خد بالك من الفرق بين 367 و365."],
[3,22,"Ayman and Belal use Diffie-Hellman with p = 997, g = 5, a = 123 and b = 456. What is Ayman’s public value A?",["150","155","160","None of the mentioned"],1,"القيمة العامة لأيمن بتستخدم الأس a. الناتج A = 5¹²³ mod 997 = 155."],
[3,22,"With p = 997, g = 5, a = 123 and b = 456, what is Belal’s public value B?",["575","670","775","None of the mentioned"],2,"استخدم الأس b بتاع بلال. الناتج B = 5⁴⁵⁶ mod 997 = 775."],
[3,22,"With p = 997, g = 5, a = 123 and b = 456, what is the shared key K?",["568","668","780","None of the mentioned"],1,"نستخدم قيمة بلال العامة مع أس أيمن، أو العكس. K = 775¹²³ mod 997 = 155⁴⁵⁶ mod 997 = 668."]
];
const tf=[
[1,17,"Traffic analysis is an example of an active attack.",1,"مراقبة توقيت الاتصال وحجمه من غير تغيير البيانات تعتبر Passive attack (هجوم سلبي)."],
[4,30,"Kerberos relies on public-key cryptography.",1,"نموذج Kerberos في المحاضرة معتمد على التشفير المتماثل ومركز موثوق للمصادقة."],
[4,15,"HMAC incorporates a secret key into a hash function for authentication.",0,"وجود مفتاح سري مع الهاش هو اللي بيسمح بالتحقق من الرسالة باستخدام HMAC."],
[3,11,"Public-key encryption is more secure from cryptanalysis than conventional encryption.",1,"العبارة بتفترض تفوّق مطلق لمجرد اختلاف نوع المفتاح. سلايد المقارنة بتشرح إن النظامين بيكمّلوا بعض وليهم أدوار مختلفة."],
[3,26,"The confidence level in ECC is not yet as high as that in RSA.",0,"الإجابة حسب نص آخر جملة في سلايد 26 ومفتاح الميد. ده وصف وارد في مادة المقرر في سياقها الزمني، ومش حكم عام على التقنيات دلوقتي."]
].map(([l,s,q,a,e])=>[l,s,q,["True","False"],a,e]);
exams[26]=[...first,...mid26,...tf]; exams[25]=[...first,...mid25,...tf];
}

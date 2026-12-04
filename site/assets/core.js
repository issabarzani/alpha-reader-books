/* Alphabooksreader — catalogue, covers, bag, accounts, card checkout, protected delivery */
(function () {
  const PHONE = '9647866119033', PHONE_TXT = '0786 611 9033';

  const S = {
    ku: { dir: "rtl", books: "کتێبەکان", research: "توێژینەوەکان", drawings: "نیگارەکان", all: "هەموو", sci: "زانستی", edu: "پەروەردەیی", cul: "ڕۆشنبیری", tag: "باشترین کتێب و توێژینەوە زانستییەکانی ڕۆژهەڵاتی ناوەڕاست", sub: "کتێبخانەیەکی سەرهێڵ: کتێب، توێژینەوە و نیگار، ڕاستەوخۆ بۆ تەلەفۆن و کۆمپیوتەرەکەت.", cur: "$", add: "بیخەرە سەبەتە", added: "لە سەبەتەدایە", buy: "ئێستا بیکڕە", bag: "سەبەتە", empty: "سەبەتەکەت بەتاڵە", total: "کۆی گشتی", order: "پارەدانی هەمووی پێکەوە", remove: "لابردن", pages: "لاپەڕە", format: "جۆری پەڕگە", close: "داخستن", search: "بگەڕێ بە ناوی کتێب یان بابەت…", none: "هیچ شتێک نەدۆزرایەوە", online: "تەنها لە سەرهێڵ", delivery: "دوای پارەدان، پەڕگەکە یەکسەر دادەگیرێت و هەمیشە لە کتێبخانەکەتدا دەمێنێتەوە.", how1: "هەڵبژاردن", how1t: "چەند کتێبێک بخەرە سەبەتە", how2: "پارەدان", how2t: "هەمووی پێکەوە بە کارتی Visa یان Mastercard", how3: "داگرتن", how3t: "PDF یەکسەر دادەگیرێت و لە کتێبخانەکەتدا دەمێنێتەوە", contact: "پەیوەندی", how: "چۆن دەکڕیت؟", sample: "ناونیشان و نرخەکان نموونەن و دواتر بە بەرهەمە ڕاستەقینەکان دەگۆڕدرێن.", field: "بوار", year: "ساڵ", art: "نیگاری ژمارەیی", artFile: "PNG بە ڕوونیی بەرز", sort: "ڕیزکردن", sNew: "نوێترین", sLow: "هەرزانترین", sHigh: "گرانترین", type: "جۆر", results: "دانە", descBook: "کتێبێکی ژمارەیی بە PDF، ئامادە بۆ خوێندنەوە لەسەر تەلەفۆن و کۆمپیوتەر.", descRes: "توێژینەوەیەکی زانستیی تەواو لەگەڵ پوختە و لیستی سەرچاوەکان، بە PDF.", descArt: "نیگارێکی ژمارەیی بە ڕوونیی بەرز، گونجاو بۆ چاپکردن و هەڵواسین بە دیوارەوە.", buyFor: "کڕین", payNow: "پارەدان", inBagN: "{n} دانە لە سەبەتەدا", featured: "کتێبە هەڵبژێردراوەکان", latest: "نوێترین توێژینەوەکان", browse: "بەشەکان", viewAll: "هەمووی ببینە", est: "دامەزراوە ٢٠٢٦ — کتێبخانەی ژمارەیی", securePdf: "داگرتنی پارێزراوی PDF", browseBooks: "کتێبەکان ببینە", browseRes: "توێژینەوەکان ببینە", gallery: "پێشانگای نیگار", libSel: "هەڵبژاردەی کتێبخانە", newIdx: "تازە زیادکراو", subIdx: "پێڕستی بابەتەکان", rights: "هەموو مافەکان پارێزراون.", privacy: "سیاسەتی تایبەتمەندی", terms: "مەرج و ڕێساکان", refund: "سیاسەتی گەڕاندنەوەی پارە", one: "یەک کرتە، یەک پارەدان", oneT: "هەرچییەک دەتەوێت بیخەرە سەبەتە و هەمووی پێکەوە بە کارت بکڕە. کتێبەکانت هەمیشە لە کتێبخانەکەتدا دەمێننەوە.", hi: "", samples: "گەڕانەوە بۆ نموونەکان", pay: "پارەدان", card: "کارتی بانک", secure: "پارەدانی پارێزراو", paying: "پارەدان دەکرێت…", paid: "پارەدان سەرکەوتوو بوو", back: "گەڕانەوە", checkout: "پارەدان", demo: "نموونەیە: لە ماڵپەڕی ڕاستەقینەدا پارەدان بە دەروازەیەکی پارەدان (وەک Stripe) دەبەسترێتەوە.", bad: "پۆستێکی ئەلیکترۆنیی دروست بنووسە", login: "چوونەژوورەوە", signup: "دروستکردنی هەژمار", logout: "چوونەدەرەوە", myLib: "کتێبخانەکەم", name: "ناو", password: "وشەی نهێنی (لانیکەم ٦ پیت)", emailL: "پۆستی ئەلیکترۆنی", authWhy: "بە هەژمارەکەت هەموو کاتێک دەتوانیت کتێبەکانت بخوێنیتەوە و دیسان دایانبگریت.", demoAcc: "نموونەیە: لە ماڵپەڕی ڕاستەقینەدا هەژمارەکان بە پارێزراوی لەسەر ڕاژەکار هەڵدەگیرێن.", pwShort: "وشەی نهێنی دەبێت لانیکەم ٦ پیت بێت", needName: "ناوەکەت بنووسە", exists: "ئەم پۆستە پێشتر هەژماری هەیە، بچۆ ژوورەوە", wrong: "پۆستی ئەلیکترۆنی یان وشەی نهێنی هەڵەیە", welcome: "بەخێربێیت", libEmpty: "هێشتا هیچت نەکڕیوە", read: "خوێندنەوە", view: "بینین", dlLeft: "{n} جار داگرتنت ماوە", dlNone: "داگرتنەکانت تەواو بوون، پەیوەندیمان پێوە بکە بۆ نوێکردنەوە", protect: "بۆ پاراستنی مافی نووسەر، ناو و پۆستەکەت و ژمارەی کڕینەکەت لەسەر هەموو لاپەڕەکانی PDF دەنووسرێن، و هەر بەرهەمێک ٥ جار دادەگیرێت.", licensed: "تایبەت بە", goLib: "بچۆ بۆ کتێبخانەکەم", owned: "ئەمە هی خۆتە", page: "لاپەڕە", acct: "هەژمار", rdTxt: "ئەمە لاپەڕەیەکی نموونەیە. کاتێک ماڵپەڕەکە دەست پێدەکات، دەقی ڕاستەقینەی کتێبەکە لێرەدا لاپەڕە بە لاپەڕە دەردەکەوێت، و ناوی خوێنەر لەسەر هەموو لاپەڕەیەک دەنووسرێت بۆ پاراستنی مافی نووسەر.", env: "ژینگە", eduF: "پەروەردە", eco: "ئابووری", health: "تەندروستی", her: "کەلەپوور", soc: "کۆمەڵناسی" },
    ar: { dir: 'rtl', books: 'الكتب', research: 'الأبحاث', drawings: 'الرسومات', all: 'الكل',
      sci: 'علمية', edu: 'تربوية', cul: 'ثقافية',
      tag: 'أفضل الكتب والأبحاث العلمية في الشرق الأوسط',
      sub: 'مكتبة إلكترونية: كتب وأبحاث ورسومات بصيغة رقمية، تصلك مباشرة على هاتفك.',
      cur: '$', add: 'أضف إلى السلة', added: 'في السلة', buy: 'اشترِ الآن', bag: 'السلة',
      empty: 'سلتك فارغة', total: 'المجموع', order: 'ادفع للكل مرة واحدة', remove: 'إزالة',
      pages: 'صفحة', format: 'الصيغة', close: 'إغلاق', search: 'ابحث باسم الكتاب أو الموضوع…',
      none: 'لا توجد نتائج', online: 'أونلاين فقط',
      delivery: 'بعد الدفع بالبطاقة يُحمَّل الملف مباشرة.',
      how1: 'اختر', how1t: 'أضف ما تريد إلى السلة', how2: 'ادفع', how2t: 'ادفع للكل مرة واحدة ببطاقة Visa أو Mastercard',
      how3: 'حمّل', how3t: 'يُحمَّل الملف فوراً ويبقى دائماً في مكتبتك', contact: 'تواصل معنا', how: 'كيف تشتري؟',
      sample: 'العناوين والأسعار للعرض فقط وستُستبدل بالمنتجات الحقيقية.',
      field: 'المجال', year: 'السنة', art: 'رسمة رقمية', artFile: 'PNG عالي الدقة', sort: 'الترتيب',
      sNew: 'الأحدث', sLow: 'الأقل سعراً', sHigh: 'الأعلى سعراً', type: 'النوع', results: 'نتيجة',
      descBook: 'كتاب إلكتروني بصيغة PDF، جاهز للقراءة على الهاتف والجهاز اللوحي والحاسوب.',
      descRes: 'بحث علمي كامل مع ملخص وقائمة مراجع، بصيغة PDF.',
      descArt: 'رسمة رقمية عالية الدقة، مناسبة للطباعة والتصميم ولوحات الجدران.',
      login: "تسجيل الدخول", signup: "إنشاء حساب", logout: "تسجيل الخروج", myLib: "مكتبتي", name: "الاسم", password: "كلمة المرور (٦ أحرف على الأقل)", emailL: "البريد الإلكتروني", authWhy: "بحسابك يمكنك قراءة كتبك وتحميلها مجدداً في أي وقت.", demoAcc: "نموذج: في الموقع الحقيقي تُحفظ الحسابات بأمان على الخادم.", pwShort: "يجب أن تكون كلمة المرور ٦ أحرف على الأقل", needName: "اكتب اسمك", exists: "هذا البريد لديه حساب، سجّل الدخول", wrong: "البريد أو كلمة المرور غير صحيحة", welcome: "أهلاً", libEmpty: "لم تشترِ شيئاً بعد", read: "اقرأ", view: "عرض", dlLeft: "متبقٍ {n} تحميلات", dlNone: "انتهت التحميلات، تواصل معنا لإعادة التعيين", protect: "لحماية حقوق المؤلف يُطبع اسمك وبريدك ورقم الطلب على كل صفحة من ملف PDF، ولكل منتج ٥ تحميلات.", licensed: "مرخّص لـ", goLib: "اذهب إلى مكتبتي", owned: "هذا لك", page: "صفحة", acct: "الحساب", rdTxt: "هذه صفحة نموذجية. عند إطلاق الموقع سيظهر هنا النص الحقيقي للكتاب صفحة بصفحة، مع اسم القارئ على كل صفحة لحماية حقوق المؤلف.", buyFor: "شراء", payNow: "ادفع", inBagN: "{n} في السلة", featured: "كتب مختارة", latest: "أحدث الأبحاث", browse: "تصفّح الأقسام", viewAll: "عرض الكل", est: "تأسست ٢٠٢٦ — مكتبة رقمية", securePdf: "تحميل PDF آمن", browseBooks: "تصفّح الكتب", browseRes: "تصفّح الأبحاث", gallery: "معرض الرسومات", libSel: "مختارات المكتبة", newIdx: "أضيفت حديثاً", subIdx: "فهرس المواضيع", rights: "جميع الحقوق محفوظة.", privacy: "سياسة الخصوصية", terms: "الشروط والأحكام", refund: "سياسة الاسترداد", one: "نقرة واحدة، دفعة واحدة", oneT: "أضف ما تريد إلى السلة وادفع للكل مرة واحدة بالبطاقة. تبقى كتبك دائماً في مكتبتك.", hi: '', samples: 'العودة إلى النماذج', pay: 'ادفع', email: 'البريد الإلكتروني (للإيصال ورابط التحميل)', card: 'بطاقة بنكية', secure: 'دفع آمن', paying: 'جارٍ الدفع…', paid: 'تم الدفع بنجاح', dl: 'تحميل PDF', dlArt: 'تحميل PNG', back: 'رجوع', checkout: 'الدفع', demo: 'نموذج: يُربط الدفع الحقيقي عند الإطلاق ببوابة دفع (مثل Stripe).', bad: 'اكتب بريداً إلكترونياً صحيحاً',
      env: 'البيئة', eduF: 'التربية', eco: 'الاقتصاد', health: 'الصحة', her: 'التراث', soc: 'علم الاجتماع' },
    en: { dir: 'ltr', books: 'Books', research: 'Research', drawings: 'Drawings', all: 'All',
      sci: 'Scientific', edu: 'Educational', cul: 'Cultural',
      tag: 'The best books and scientific research of the Middle East',
      sub: 'A digital library: books, research papers and drawings as digital files, delivered straight to your phone.',
      cur: '$', add: 'Add to bag', added: 'In your bag', buy: 'Buy now', bag: 'Bag',
      empty: 'Your bag is empty', total: 'Total', order: 'Pay for all at once', remove: 'Remove',
      pages: 'pages', format: 'Format', close: 'Close', search: 'Search by title or subject…',
      none: 'No results found', online: 'Online only',
      delivery: 'Pay by card and the file downloads right away.',
      how1: 'Choose', how1t: 'Add titles to your bag', how2: 'Pay', how2t: 'Pay for everything at once by Visa or Mastercard',
      how3: 'Download', how3t: 'Instant PDF that stays in your library', contact: 'Contact', how: 'How to buy',
      sample: 'Titles and prices are samples and will be replaced with the real catalogue.',
      field: 'Field', year: 'Year', art: 'Digital drawing', artFile: 'High-res PNG', sort: 'Sort',
      sNew: 'Newest', sLow: 'Lowest price', sHigh: 'Highest price', type: 'Type', results: 'results',
      descBook: 'An e-book in PDF format, ready to read on phone, tablet and computer.',
      descRes: 'A complete research paper with abstract and references, in PDF format.',
      descArt: 'A high-resolution digital drawing, ready for printing, design and wall art.',
      login: "Log in", signup: "Create account", logout: "Log out", myLib: "My library", name: "Full name", password: "Password (at least 6 characters)", emailL: "Email", authWhy: "Your account lets you read and re-download your books any time.", demoAcc: "Sample: on the live site, accounts are kept securely on the server.", pwShort: "Password must be at least 6 characters", needName: "Enter your name", exists: "This email already has an account — log in", wrong: "Wrong email or password", welcome: "Welcome", libEmpty: "You have not bought anything yet", read: "Read", view: "View", dlLeft: "{n} downloads left", dlNone: "No downloads left — contact us to reset", protect: "To protect the author’s rights, your name, email and order number are stamped on every PDF page, and each title can be downloaded 5 times.", licensed: "Licensed to", goLib: "Go to my library", owned: "This one is yours", page: "Page", acct: "Account", rdTxt: "This is a sample page. When the store goes live, the real text of the book appears here page by page, with the reader’s name on every page to protect the author’s rights.", buyFor: "Buy", payNow: "Pay", inBagN: "{n} in your bag", featured: "Featured Books", latest: "Latest Research", browse: "Browse Categories", viewAll: "View all", est: "Est. 2026 — Digital Library", securePdf: "Secure PDF downloads", browseBooks: "Browse Books", browseRes: "Browse Research", gallery: "Drawings Gallery", libSel: "Library selection", newIdx: "Newly indexed", subIdx: "Subject index", rights: "All rights reserved.", privacy: "Privacy Policy", terms: "Terms & Conditions", refund: "Refund & Cancellation Policy", one: "One tap, one payment", oneT: "Add what you want to your bag and pay for it all at once by card. Your books stay in your library for good.", hi: '', samples: 'Back to samples', pay: 'Pay', email: 'Email (for receipt and download link)', card: 'Bank card', secure: 'Secure payment', paying: 'Processing payment…', paid: 'Payment successful', dl: 'Download PDF', dlArt: 'Download PNG', back: 'Back', checkout: 'Checkout', demo: 'Sample: real card payments connect to a payment gateway (such as Stripe) at launch.', bad: 'Enter a valid email',
      env: 'Environment', eduF: 'Education', eco: 'Economics', health: 'Health', her: 'Heritage', soc: 'Sociology' }
  };

  const B = (id, cat, n, ku, ar, en, p, pg, y) => ({ id, type: 'book', cat, n, t: { ku, ar, en }, p, pg, y });
  const R = (id, f, n, ku, ar, en, p, pg, y) => ({ id, type: 'res', f, n, t: { ku, ar, en }, p, pg, y });
  const A = (id, k, n, ku, ar, en, p) => ({ id, type: 'art', k, n, t: { ku, ar, en }, p, y: 2026 });

  const ITEMS0 = [
    B('b1', 'sci', 0, 'بنەماکانی زیندەوەرزانیی خانە', 'أساسيات بيولوجيا الخلية', 'Foundations of Cell Biology', 12, 248, 2026),
    B('b2', 'sci', 1, 'کیمیای ئەندامی بە زمانێکی سادە', 'الكيمياء العضوية بلغة بسيطة', 'Organic Chemistry Made Simple', 10, 196, 2025),
    B('b3', 'sci', 2, 'فیزیای ژیانی ڕۆژانە', 'فيزياء الحياة اليومية', 'Everyday Physics', 8, 164, 2026),
    B('b4', 'sci', 3, 'ئامار بۆ توێژەران', 'الإحصاء للباحثين', 'Statistics for Researchers', 11, 220, 2024),
    B('b5', 'edu', 0, 'فێرکردنی چالاک لە پۆلدا', 'التعلم النشط في الصف', 'Active Learning in the Classroom', 7, 142, 2026),
    B('b6', 'edu', 1, 'دەروونناسی منداڵ بۆ مامۆستایان', 'علم نفس الطفل للمعلمين', 'Child Psychology for Teachers', 9, 188, 2025),
    B('b7', 'edu', 2, 'نووسینی زانکۆیی هەنگاو بە هەنگاو', 'الكتابة الأكاديمية خطوة بخطوة', 'Academic Writing Step by Step', 8, 150, 2026),
    B('b8', 'edu', 3, 'ڕێبەری دایک و باوک بۆ وانەی ماڵەوە', 'دليل الأهل للدراسة المنزلية', 'A Parent’s Guide to Home Study', 6, 120, 2024),
    B('b9', 'cul', 0, 'مێژووی کتێبخانەکانی ڕۆژهەڵاتی ناوەڕاست', 'تاريخ مكتبات الشرق الأوسط', 'A History of Middle Eastern Libraries', 10, 230, 2025),
    B('b10', 'cul', 1, 'شارەکانی سەر ڕێگای ئاوریشم', 'مدن طريق الحرير', 'Cities of the Silk Road', 9, 204, 2026),
    B('b11', 'cul', 2, 'زمان و ناسنامە', 'اللغة والهوية', 'Language and Identity', 7, 136, 2024),
    B('b12', 'cul', 3, 'هونەری خوێندنەوەی قووڵ', 'فن القراءة العميقة', 'The Art of Deep Reading', 6, 112, 2026),
    R('r1', 'env', 0, 'کاریگەری گۆڕانی کەشوهەوا لەسەر سەرچاوەکانی ئاو لە هەرێمی کوردستان', 'أثر تغيّر المناخ على الموارد المائية في إقليم كوردستان', 'Climate Change and Water Resources in the Kurdistan Region', 6, 48, 2026),
    R('r2', 'eduF', 1, 'خوێندنی سەرهێڵ لە زانکۆکانی عێراق دوای ٢٠٢٠', 'التعليم الإلكتروني في جامعات العراق بعد ٢٠٢٠', 'E-learning in Iraqi Universities after 2020', 5, 36, 2025),
    R('r3', 'eco', 2, 'کارە بچووکەکان و ئابووریی ژمارەیی لە هەولێر', 'المشاريع الصغيرة والاقتصاد الرقمي في أربيل', 'Small Businesses and the Digital Economy in Erbil', 7, 52, 2026),
    R('r4', 'health', 3, 'خۆراکی تەندروست و نەخۆشییە درێژخایەنەکان', 'التغذية الصحية والأمراض المزمنة', 'Healthy Nutrition and Chronic Disease', 6, 40, 2024),
    R('r5', 'her', 4, 'پاراستنی دەستنووسە کۆنەکان بە ڕێگەی ژمارەیی', 'رقمنة المخطوطات القديمة وحفظها', 'Digitising and Preserving Old Manuscripts', 8, 64, 2025),
    R('r6', 'soc', 5, 'کاریگەری تۆڕە کۆمەڵایەتییەکان لەسەر گەنجان', 'أثر وسائل التواصل الاجتماعي على الشباب', 'Social Media and Young People', 5, 32, 2026),
    A('a1', 'mount', 0, 'چیاکانی کوردستان', 'جبال كوردستان', 'Kurdistan Mountains', 5),
    A('a2', 'citadel', 1, 'قەڵا لە ئێوارەدا', 'القلعة عند الغروب', 'Citadel at Dusk', 5),
    A('a3', 'garden', 2, 'باخچەی بەهار', 'حديقة الربيع', 'Spring Garden', 4),
    A('a4', 'night', 3, 'ئاسمانی شەو', 'سماء الليل', 'Night Sky', 4),
    A('a5', 'rug', 4, 'نەخشی بەڕە', 'نقش السجّاد', 'Rug Pattern', 3),
    A('a6', 'lake', 5, 'دەریاچەی بێدەنگ', 'البحيرة الهادئة', 'The Quiet Lake', 4)
  ];
  const ITEMS = ITEMS0.map(i => i.type === 'book' ? { ...i, p: i.p + 2 } : i);

  let lang = 'ku';
  try { const s = localStorage.getItem('ab-lang'); if (S[s]) lang = s; } catch (e) {}
  let bag = [];
  try { bag = JSON.parse(localStorage.getItem('ab-bag') || '[]').filter(id => ITEMS.some(i => i.id === id)); } catch (e) { bag = []; }

  const t = k => S[lang][k] ?? k;
  const L = o => o[lang];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const digits = s => lang === 'en' ? s : String(s).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]).replace(/,/g, '٬');
  const num = n => digits(Number(n).toLocaleString('en-US'));
  const price = n => '$' + n;
  const get = id => ITEMS.find(i => i.id === id);
  const kind = it => it.type === 'book' ? t(it.cat) : it.type === 'res' ? t(it.f) : t('art');
  const typeName = it => t(it.type === 'book' ? 'books' : it.type === 'res' ? 'research' : 'drawings');

  function wrap(str, max) {
    const out = []; let line = '';
    for (const w of str.split(' ')) {
      if ((line + ' ' + w).trim().length > max && line) { out.push(line); line = w; } else line = (line + ' ' + w).trim();
    }
    if (line) out.push(line);
    return out;
  }
  function rnd(seed) { let a = seed >>> 0; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let x = Math.imul(a ^ a >>> 15, 1 | a); x = x + Math.imul(x ^ x >>> 7, 61 | x) ^ x; return ((x ^ x >>> 14) >>> 0) / 4294967296; }; }

  const PAL = {
    sci: [['#1F4A38', '#C9DCC8'], ['#2B3A4A', '#B9CDE0'], ['#24433F', '#E6D8B8'], ['#3A4B2C', '#D7E2B0']],
    edu: [['#8C4A32', '#F3DCC4'], ['#6E3B4A', '#F0CFD6'], ['#9A6A2F', '#F6E7C6'], ['#4D3F6B', '#DCD3EE']],
    cul: [['#2B2723', '#D9C39A'], ['#5A4632', '#EBD9B5'], ['#3B2F3A', '#E2C7A0'], ['#40362A', '#CDBE95']]
  };

  function cover(it) {
    const [bg, ac] = PAL[it.cat][it.n % 4];
    const title = L(it.t), lines = wrap(title, lang === 'en' ? 16 : 15);
    const longest = Math.max(...lines.map(l => l.length));
    const fs = Math.min(19, Math.max(12, 170 / (longest * (lang === 'en' ? 0.56 : 0.52))));
    const id = 'p' + it.id + lang;
    const motif = [
      `<circle cx="100" cy="92" r="62" fill="none" stroke="${ac}" stroke-width="2"/><circle cx="100" cy="92" r="44" fill="none" stroke="${ac}" stroke-width="2" opacity=".7"/><circle cx="100" cy="92" r="24" fill="${ac}"/>`,
      `<defs><pattern id="${id}" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="7" height="14" fill="${ac}" opacity=".85"/></pattern></defs><rect x="22" y="30" width="156" height="122" rx="4" fill="url(#${id})"/>`,
      `<path d="M44 152V92a56 56 0 0 1 112 0v60z" fill="${ac}"/><path d="M74 152v-52a26 26 0 0 1 52 0v52z" fill="${bg}"/>`,
      Array.from({ length: 30 }, (_, i) => `<circle cx="${40 + (i % 6) * 24}" cy="${40 + Math.floor(i / 6) * 24}" r="${3 + ((i * 7) % 5)}" fill="${ac}" opacity="${.45 + ((i * 3) % 5) / 9}"/>`).join('')
    ][it.n % 4];
    const ty = Math.max(180, 200 - (lines.length - 1) * fs * .62);
    return `<svg viewBox="0 0 200 300" role="img" aria-label="${esc(title)}"><rect width="200" height="300" fill="${bg}"/>${motif}` +
      lines.map((l, i) => `<text x="100" y="${ty + i * fs * 1.25}" text-anchor="middle" font-size="${fs.toFixed(1)}" font-weight="700" fill="#fff" direction="${S[lang].dir}">${esc(l)}</text>`).join('') +
      `<rect x="84" y="258" width="32" height="1.5" fill="${ac}"/><text x="100" y="279" text-anchor="middle" font-size="9" letter-spacing="1.2" fill="${ac}" direction="ltr" font-weight="600">ALPHABOOKSREADER</text>` +
      `<rect width="9" height="300" fill="#000" opacity=".2"/><rect x="9" width="1.5" height="300" fill="#fff" opacity=".18"/></svg>`;
  }

  const FC = ['#1E7F5C', '#3157D5', '#C2410C', '#B4235A', '#7A5A12', '#6D28D9'];
  function paper(it) {
    const c = FC[it.n % 6], title = L(it.t), lines = wrap(title, lang === 'en' ? 20 : 19).slice(0, 4);
    const rtl = S[lang].dir === 'rtl', x = rtl ? 186 : 24, anc = 'start';
    const r = rnd(it.n + 9);
    const bars = Array.from({ length: 9 }, (_, i) => { const w = 110 + r() * 52; return `<rect x="${rtl ? 186 - w : 24}" y="${170 + i * 11}" width="${w.toFixed(0)}" height="4" rx="2" fill="#d5d9e0"/>`; }).join('');
    return `<svg viewBox="0 0 210 297" role="img" aria-label="${esc(title)}"><rect width="210" height="297" fill="#fff"/><rect width="210" height="46" fill="${c}"/>` +
      `<text x="${x}" y="29" text-anchor="${anc}" font-size="13" font-weight="700" fill="#fff" direction="${S[lang].dir}">${esc(t(it.f))}</text>` +
      lines.map((l, i) => `<text x="${x}" y="${78 + i * 20}" text-anchor="${anc}" font-size="14.5" font-weight="700" fill="#14171f" direction="${S[lang].dir}">${esc(l)}</text>`).join('') +
      `<rect x="${rtl ? 146 : 24}" y="${84 + lines.length * 20 - 4}" width="40" height="3" fill="${c}"/>` + bars +
      `<rect x="${rtl ? 24 : 150}" y="262" width="36" height="18" rx="3" fill="${c}"/><text x="${rtl ? 42 : 168}" y="275" text-anchor="middle" font-size="10" font-weight="700" fill="#fff">PDF</text></svg>`;
  }

  function art(it) {
    const r = rnd(it.n * 31 + 5), k = it.k, W = 300;
    let s = '';
    if (k === 'mount') {
      s = `<defs><linearGradient id="gm" x2="0" y2="1"><stop offset="0" stop-color="#F7B267"/><stop offset="1" stop-color="#F4845F"/></linearGradient></defs><rect width="300" height="300" fill="url(#gm)"/><circle cx="210" cy="110" r="34" fill="#FFE8C2"/>` +
        ['#C0566B', '#8E3B5C', '#5A2A4F', '#2E1B3A'].map((c, i) => { let d = `M0 300V${170 + i * 26}`; for (let x = 0; x <= 300; x += 30) d += `L${x} ${150 + i * 30 - r() * 60}`; return `<path d="${d}L300 300Z" fill="${c}"/>`; }).join('');
    } else if (k === 'citadel') {
      s = `<defs><linearGradient id="gc" x2="0" y2="1"><stop offset="0" stop-color="#2B3A67"/><stop offset=".7" stop-color="#E07A5F"/><stop offset="1" stop-color="#F2CC8F"/></linearGradient></defs><rect width="300" height="300" fill="url(#gc)"/>` +
        `<ellipse cx="150" cy="300" rx="190" ry="80" fill="#7A4E2D"/><rect x="50" y="168" width="200" height="66" fill="#B9835A"/>` +
        Array.from({ length: 10 }, (_, i) => `<rect x="${50 + i * 20}" y="158" width="11" height="12" fill="#B9835A"/>`).join('') +
        `<path d="M132 234v-30a18 18 0 0 1 36 0v30z" fill="#4A2E1B"/><rect x="226" y="132" width="22" height="102" fill="#A87449"/><rect x="0" y="262" width="300" height="38" fill="#5B3A22"/>`;
    } else if (k === 'garden') {
      s = `<rect width="300" height="300" fill="#E9F5DB"/><rect y="230" width="300" height="70" fill="#87A96B"/>` +
        Array.from({ length: 11 }, (_, i) => { const x = 20 + i * 26 + r() * 8, h = 70 + r() * 90, c = ['#E63946', '#F4A261', '#9D4EDD', '#F72585', '#FFB703'][i % 5];
          return `<path d="M${x} 240V${240 - h}" stroke="#3A5A40" stroke-width="3"/><circle cx="${x}" cy="${240 - h}" r="${12 + r() * 6}" fill="${c}"/><circle cx="${x}" cy="${240 - h}" r="5" fill="#FFF3B0"/>`; }).join('');
    } else if (k === 'night') {
      s = `<defs><linearGradient id="gn" x2="0" y2="1"><stop offset="0" stop-color="#0B1026"/><stop offset="1" stop-color="#2C3E7A"/></linearGradient></defs><rect width="300" height="300" fill="url(#gn)"/>` +
        Array.from({ length: 70 }, () => `<circle cx="${(r() * 300).toFixed(0)}" cy="${(r() * 210).toFixed(0)}" r="${(r() * 1.6 + .4).toFixed(1)}" fill="#fff" opacity="${(r() * .7 + .3).toFixed(2)}"/>`).join('') +
        `<circle cx="80" cy="80" r="26" fill="#F8F4E3"/><circle cx="92" cy="72" r="24" fill="#0F173A"/><path d="M0 300V236Q75 200 150 228T300 214V300Z" fill="#0A0F22"/>`;
    } else if (k === 'rug') {
      const cs = ['#9E2A2B', '#E09F3E', '#335C67', '#FFF3B0'];
      s = `<rect width="300" height="300" fill="#540B0E"/><rect x="14" y="14" width="272" height="272" fill="none" stroke="#E09F3E" stroke-width="6"/>` +
        Array.from({ length: 16 }, (_, i) => { const cx = 60 + (i % 4) * 60, cy = 60 + Math.floor(i / 4) * 60, c = cs[(i + Math.floor(i / 4)) % 4];
          return `<path d="M${cx} ${cy - 26}L${cx + 26} ${cy}L${cx} ${cy + 26}L${cx - 26} ${cy}Z" fill="${c}"/><path d="M${cx} ${cy - 10}L${cx + 10} ${cy}L${cx} ${cy + 10}L${cx - 10} ${cy}Z" fill="#540B0E"/>`; }).join('');
    } else {
      s = `<defs><linearGradient id="gl" x2="0" y2="1"><stop offset="0" stop-color="#FFCDB2"/><stop offset="1" stop-color="#B5838D"/></linearGradient></defs><rect width="300" height="300" fill="url(#gl)"/><circle cx="150" cy="150" r="40" fill="#FFF1E6"/>` +
        `<path d="M0 170Q80 120 160 160T300 150V180H0Z" fill="#6D597A"/><rect y="178" width="300" height="122" fill="#355070"/>` +
        Array.from({ length: 9 }, (_, i) => `<rect x="${150 - (60 - i * 6)}" y="${190 + i * 11}" width="${(60 - i * 6) * 2}" height="3" rx="1.5" fill="#FFF1E6" opacity="${.7 - i * .07}"/>`).join('');
    }
    return `<svg viewBox="0 0 ${W} ${W}" role="img" aria-label="${esc(L(it.t))}">${s}</svg>`;
  }

  const thumb = it => it.type === 'book' ? cover(it) : it.type === 'res' ? paper(it) : art(it);
  const meta = it => it.type === 'art' ? t('artFile') : `PDF · ${num(it.pg)} ${t('pages')}`;
  const match = (it, q) => !q || [it.t.ku, it.t.ar, it.t.en, kind(it)].join(' ').toLowerCase().includes(q.toLowerCase().trim());
  const _wa = list => `https://wa.me/${PHONE}?text=${encodeURIComponent(t('hi') + '\n' + list.map(i => `• ${L(i.t)} — ${price(i.p)}`).join('\n') + (list.length > 1 ? `\n${t('total')}: ${price(list.reduce((a, b) => a + b.p, 0))}` : ''))}`;

  function save() { try { localStorage.setItem('ab-bag', JSON.stringify(bag)); } catch (e) {} }

  function shell() {
    const d = document.createElement('div');
    d.innerHTML = `<div class="ab-ov" id="abOv" hidden data-close></div>
<div class="ab-modal" id="abModal" role="dialog" aria-modal="true" aria-labelledby="abMt" hidden></div>
<aside class="ab-drawer" id="abDrawer" role="dialog" aria-modal="true" aria-labelledby="abDt" hidden></aside>
<div class="ab-toast" id="abToast" role="status" aria-live="polite"></div>
<div class="ab-bar" id="abBar" hidden><button class="ab-barb" data-bag><b id="abBarN"></b><span id="abBarT"></span></button><button class="ab-btn ab-pay" data-checkout id="abBarP"></button></div>`;
    document.body.append(...d.children);
  }

  function openItem(id) {
    const it = get(id); if (!it) return;
    const m = document.getElementById('abModal'), inBag = bag.includes(id);
    const desc = t(it.type === 'book' ? 'descBook' : it.type === 'res' ? 'descRes' : 'descArt');
    m.className = 'ab-modal'; redraw = () => openItem(id);
    m.innerHTML = `<button class="ab-x" data-close aria-label="${esc(t('close'))}">×</button>
<div class="ab-mimg ab-${it.type}">${thumb(it)}</div>
<div class="ab-mbody"><p class="ab-kind">${esc(typeName(it))} · ${esc(kind(it))}</p><h2 id="abMt">${esc(L(it.t))}</h2>
<p class="ab-desc">${esc(desc)}</p>
<dl class="ab-dl"><div><dt>${esc(t('format'))}</dt><dd>${esc(it.type === 'art' ? t('artFile') : 'PDF')}</dd></div>${it.pg ? `<div><dt>${esc(t('pages'))}</dt><dd>${num(it.pg)}</dd></div>` : ''}<div><dt>${esc(t('year'))}</dt><dd>${num(it.y).replace(/[٬,]/g, '')}</dd></div></dl>
<p class="ab-mprice">${esc(price(it.p))}</p>
${isOwned(it.id) ? `<div class="ab-acts"><span class="ab-own">✓ ${esc(t('owned'))}</span><button class="ab-btn ab-pay" data-read="${it.id}">${esc(t(it.type === 'art' ? 'view' : 'read'))}</button><button class="ab-btn" data-lib>${esc(t('myLib'))}</button></div>` : `<div class="ab-acts"><button class="ab-btn ab-add" data-add="${it.id}" ${inBag ? 'disabled' : ''}>${esc(t(inBag ? 'added' : 'add'))}</button><button class="ab-btn ab-pay" data-buy="${it.id}">${esc(t('buy'))}</button></div>`}
<p class="ab-note">🔒 ${esc(t('protect'))}</p></div>`;
    if (m.hidden) { document.getElementById('abDrawer').hidden = true; show('abModal'); }
  }

  function drawBag() {
    redraw = drawBag;
    const d = document.getElementById('abDrawer'), list = bag.map(get);
    const tot = list.reduce((a, b) => a + b.p, 0);
    d.innerHTML = `<div class="ab-dh"><h2 id="abDt">${esc(t('bag'))} <span>${num(list.length)}</span></h2><button class="ab-x" data-close aria-label="${esc(t('close'))}">×</button></div>
${list.length ? `<ul class="ab-list">${list.map(i => `<li><div class="ab-li ab-${i.type}">${thumb(i)}</div><div><b>${esc(L(i.t))}</b><small>${esc(kind(i))} · ${esc(price(i.p))}</small></div><button class="ab-rm" data-rm="${i.id}">${esc(t('remove'))}</button></li>`).join('')}</ul>
<div class="ab-tot"><span>${esc(t('total'))}</span><b>${esc(price(tot))}</b></div><button class="ab-btn ab-pay ab-full" data-checkout>${esc(t('order'))}</button><p class="ab-note">${esc(t('delivery'))}</p>`
        : `<p class="ab-empty">${esc(t('empty'))}</p>`}`;
  }


  /* ---------- accounts, library, protected delivery ----------
     Sample only: accounts and purchases live in this browser. On the live site they move to a server
     (accounts, orders, download counts, server-side PDF stamping, short-lived signed download links). */
  const LIMIT = 5, EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const $ = id => document.getElementById(id);
  const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } };
  const put = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  let users = load('ab-users', {}), me = load('ab-me', null);
  if (me && !users[me]) me = null;
  const user = () => (me && users[me]) || null;
  const saveUsers = () => { put('ab-users', users); put('ab-me', me); };
  const fmt = (k, n) => t(k).replace('{n}', num(n));
  async function hashPw(pw) {
    try { const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('alpha:' + pw)); return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join(''); }
    catch (e) { let h = 7; for (const c of pw) h = (h * 31 + c.charCodeAt(0)) | 0; return 'h' + h; }
  }
  function owned() {
    const u = user(); if (!u) return [];
    const m = new Map(); u.orders.forEach(o => o.items.forEach(id => { if (!m.has(id) && get(id)) m.set(id, o); }));
    return [...m].map(([id, o]) => ({ it: get(id), o }));
  }
  const isOwned = id => owned().some(x => x.it.id === id);
  const orderOf = id => owned().find(x => x.it.id === id)?.o;
  const left = id => LIMIT - ((user()?.dl || {})[id] || 0);
  function acctUI() {
    const u = user();
    document.querySelectorAll('[data-acct]').forEach(e => { const s = e.querySelector('span'); if (s) s.textContent = u ? t('myLib') : t('login'); e.dataset.on = u ? 1 : 0; e.title = u ? u.email : ''; });
  }
  const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };

  /* sign in / sign up */
  let after = null;
  function auth(mode, then) {
    if (then !== undefined) after = then;
    const m = $('abModal'), su = mode === 'up';
    m.className = 'ab-modal ab-one'; redraw = () => auth(mode);
    m.innerHTML = `<button class="ab-x" data-close aria-label="${esc(t('close'))}">×</button><div class="ab-auth">
<div class="ab-tabs"><button data-auth="in" aria-pressed="${!su}">${esc(t('login'))}</button><button data-auth="up" aria-pressed="${su}">${esc(t('signup'))}</button></div>
<h2 id="abMt">${esc(t(su ? 'signup' : 'login'))}</h2><p class="ab-desc">${esc(t('authWhy'))}</p>
<form id="abAuth" data-mode="${mode}" novalidate>
${su ? `<label class="ab-lbl" for="abNm">${esc(t('name'))}</label><input class="ab-in ab-tx" id="abNm" autocomplete="name">` : ''}
<label class="ab-lbl" for="abAE">${esc(t('emailL'))}</label><input class="ab-in" id="abAE" type="email" dir="ltr" autocomplete="email" inputmode="email" placeholder="name@email.com">
<label class="ab-lbl" for="abPw">${esc(t('password'))}</label><input class="ab-in" id="abPw" type="password" dir="ltr" autocomplete="${su ? 'new-password' : 'current-password'}">
<p class="ab-err" id="abAErr" role="alert" hidden></p>
<button class="ab-btn ab-pay ab-full" type="submit">${esc(t(su ? 'signup' : 'login'))}</button></form>
<p class="ab-note">${esc(t('demoAcc'))}</p></div>`;
    if (m.hidden) { $('abDrawer').hidden = true; show('abModal'); }
    m.querySelector('input').focus();
  }
  async function doAuth(f) {
    const su = f.dataset.mode === 'up', em = $('abAE').value.trim().toLowerCase(), pw = $('abPw').value, nm = su ? $('abNm').value.trim() : '';
    const err = k => { const e = $('abAErr'); e.textContent = t(k); e.hidden = false; };
    if (su && !nm) return err('needName');
    if (!EMAIL.test(em)) return err('bad');
    if (pw.length < 6) return err('pwShort');
    const h = await hashPw(pw);
    if (su) { if (users[em]) return err('exists'); users[em] = { name: nm, email: em, pw: h, orders: [], dl: {} }; }
    else if (!users[em] || users[em].pw !== h) return err('wrong');
    me = em; saveUsers(); acctUI(); toast(t('welcome') + ' ' + users[em].name);
    if (typeof window.render === 'function') window.render();
    const a = after; after = null; (a || library)();
  }

  /* my library */
  function row(it, o) {
    const n = left(it.id);
    return `<li><div class="ab-li ab-${it.type}">${thumb(it)}</div><div><b>${esc(L(it.t))}</b><small>#${esc(o.id)} · ${esc(o.date)}</small>
<div class="ab-libb"><button class="ab-btn ab-sm" data-read="${it.id}">${esc(t(it.type === 'art' ? 'view' : 'read'))}</button><button class="ab-btn ab-sm ab-pay" data-dl="${it.id}" ${n <= 0 ? 'disabled' : ''}>↓ ${it.type === 'art' ? 'PNG' : 'PDF'}</button></div>
<small class="ab-left">${esc(n > 0 ? fmt('dlLeft', n) : t('dlNone'))}</small></div></li>`;
  }
  function library() {
    const u = user(); if (!u) return auth('in', library);
    const d = $('abDrawer'), list = owned(); redraw = library;
    d.innerHTML = `<div class="ab-dh"><h2 id="abDt">${esc(t('myLib'))} <span>${num(list.length)}</span></h2><button class="ab-x" data-close aria-label="${esc(t('close'))}">×</button></div>
<div class="ab-who"><div><b>${esc(u.name)}</b><span dir="ltr">${esc(u.email)}</span></div><button class="ab-rm" data-logout>${esc(t('logout'))}</button></div>
${list.length ? `<ul class="ab-list ab-lib">${list.map(x => row(x.it, x.o)).join('')}</ul>` : `<p class="ab-empty">${esc(t('libEmpty'))}</p>`}
<p class="ab-note">🔒 ${esc(t('protect'))}</p>`;
    if (d.hidden) { $('abModal').hidden = true; show('abDrawer'); }
  }

  /* checkout: whole bag at once, or one title */
  let co = null;
  function checkout(ids, fromBag) {
    if (!user()) return auth('up', () => checkout(ids, fromBag));
    ids = ids.filter(id => !isOwned(id));
    if (!ids.length) { if (fromBag) { bag = []; save(); counts(); } return library(); }
    co = { ids, fromBag }; redraw = () => checkout(co.ids, co.fromBag);
    const u = user(), d = $('abDrawer'), list = ids.map(get), tot = list.reduce((a, b) => a + b.p, 0);
    d.innerHTML = `<div class="ab-dh"><h2 id="abDt">${esc(t('checkout'))} <span>${num(list.length)}</span></h2><button class="ab-x" data-close aria-label="${esc(t('close'))}">×</button></div>
<ul class="ab-list">${list.map(i => `<li><div class="ab-li ab-${i.type}">${thumb(i)}</div><div><b>${esc(L(i.t))}</b><small>${i.type === 'art' ? 'PNG' : 'PDF'} · ${esc(price(i.p))}</small></div><span></span></li>`).join('')}</ul>
<div class="ab-tot"><span>${esc(t('total'))}</span><b dir="ltr">${esc(price(tot))}</b></div>
<form class="ab-co" id="abCo" novalidate>
<div class="ab-who"><div><small>${esc(t('acct'))}</small><b>${esc(u.name)}</b><span dir="ltr">${esc(u.email)}</span></div></div>
<div class="ab-cards"><span>${esc(t('card'))}</span><i class="v">VISA</i><i class="mc"><b></b><b></b></i></div>
<button class="ab-btn ab-pay ab-full" id="abPayB" type="submit">🔒 ${esc(t('pay'))} <bdi dir="ltr">${esc(price(tot))}</bdi></button>
</form>
<p class="ab-note">${esc(t('secure'))} · ${esc(t('demo'))}</p>`;
    if (d.hidden) { $('abModal').hidden = true; show('abDrawer'); }
  }
  function done() {
    const u = user(), o = { id: 'AB-' + String(Date.now()).slice(-6), date: today(), items: co.ids.slice(), total: co.ids.reduce((a, id) => a + get(id).p, 0) };
    u.orders.push(o); saveUsers();
    if (co.fromBag) { bag = []; save(); counts(); }
    if (typeof window.render === 'function') window.render();
    const d = $('abDrawer'); redraw = () => { d.innerHTML = paidView(o); };
    d.innerHTML = paidView(o);
  }
  const paidView = o => `<div class="ab-dh"><h2 id="abDt">✓ ${esc(t('paid'))}</h2><button class="ab-x" data-close aria-label="${esc(t('close'))}">×</button></div>
<ul class="ab-list ab-lib">${o.items.map(id => row(get(id), o)).join('')}</ul>
<button class="ab-btn ab-full" data-lib>${esc(t('goLib'))}</button><p class="ab-note">🔒 ${esc(t('protect'))}</p>`;

  /* stamped PDF (buyer name, email, order and copy id on every page) */
  function pdfFor(it, u, o) {
    const tx = s => String(s).replace(/[^\x20-\x7e]/g, '').replace(/[\\()]/g, '\\$&').trim();
    const who = tx(u.name) ? `${tx(u.name)} <${tx(u.email)}>` : `<${tx(u.email)}>`;
    const stamp = `Licensed to ${who} - Order #${tx(o.id)} - ${o.date}`;
    const copy = `Copy ID ${tx(o.id)}-${it.id.toUpperCase()} - Personal use only. Sharing this file is prohibited.`;
    const body = [
      [`BT /F2 26 Tf 72 640 Td (${tx(it.t.en)}) Tj ET`, `BT /F1 13 Tf 72 610 Td (Alphabooksreader - digital edition${it.pg ? ', ' + it.pg + ' pages' : ''}) Tj ET`],
      [`BT /F2 18 Tf 72 740 Td (Chapter 1) Tj ET`, ...Array.from({ length: 22 }, (_, i) => `BT /F1 11 Tf 72 ${708 - i * 26} Td (Sample page. The full text of the book is delivered here after launch. Line ${i + 1}.) Tj ET`)],
      [`BT /F2 18 Tf 72 740 Td (Chapter 2) Tj ET`, ...Array.from({ length: 22 }, (_, i) => `BT /F1 11 Tf 72 ${708 - i * 26} Td (Every page of the real file carries the buyer's name and order number. Line ${i + 1}.) Tj ET`)]
    ];
    const pages = body.map(lines => [
      `q 0.92 g BT /F2 34 Tf 0.82 0.57 -0.57 0.82 110 230 Tm (${tx(u.email)}) Tj ET Q`,
      `q 0.93 0.95 1 rg 0 806 595 36 re f Q`,
      `BT /F1 9 Tf 0.1 0.15 0.5 rg 36 820 Td (${stamp}) Tj ET`,
      ...lines,
      `BT /F1 8 Tf 0.45 g 36 28 Td (${copy}) Tj ET`
    ].join('\n'));
    const objs = ['<< /Type /Catalog /Pages 2 0 R >>', '', '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>', '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>'];
    const kids = [];
    pages.forEach(c => {
      const pn = objs.length + 1; kids.push(pn + ' 0 R');
      objs.push(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Contents ${pn + 1} 0 R /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> >>`);
      objs.push(`<< /Length ${c.length} >>\nstream\n${c}\nendstream`);
    });
    objs[1] = `<< /Type /Pages /Kids [${kids.join(' ')}] /Count ${kids.length} >>`;
    objs.push(`<< /Title (${tx(it.t.en)}) /Author (Alphabooksreader) /Subject (${stamp}) /Keywords (${tx(o.id)}-${it.id}) >>`);
    let out = '%PDF-1.4\n'; const off = [];
    objs.forEach((ob, i) => { off.push(out.length); out += `${i + 1} 0 obj\n${ob}\nendobj\n`; });
    const x = out.length;
    out += `xref\n0 ${objs.length + 1}\n0000000000 65535 f \n` + off.map(v => String(v).padStart(10, '0') + ' 00000 n \n').join('') +
      `trailer\n<< /Size ${objs.length + 1} /Root 1 0 R /Info ${objs.length} 0 R >>\nstartxref\n${x}\n%%EOF`;
    return new Blob([out], { type: 'application/pdf' });
  }
  function save2(blob, name) { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); }
  function download(id) {
    const u = user(), it = get(id), o = orderOf(id);
    if (!u || !o) return auth('in');
    if (left(id) <= 0) return toast(t('dlNone'));
    u.dl[id] = (u.dl[id] || 0) + 1; saveUsers();
    const name = 'Alpha-Books-' + it.t.en.replace(/[^\w]+/g, '-');
    try {
      if (it.type !== 'art') save2(pdfFor(it, u, o), name + '.pdf');
      else {
        const img = new Image(), c = document.createElement('canvas'); c.width = 1800; c.height = 1880;
        img.onload = () => { const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, 1800, 1880); g.drawImage(img, 0, 0, 1800, 1800);
          g.fillStyle = '#333'; g.font = '28px Arial'; g.fillText(`Licensed to ${u.email} · Order #${o.id} · Alphabooksreader`, 30, 1852); c.toBlob(b => b && save2(b, name + '.png'), 'image/png'); };
        img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(art(it).replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" width="1800" height="1800" '));
      }
    } catch (e) { toast(e.message); }
    redraw && redraw();
  }

  /* online reader with the buyer watermarked over every page */
  let rd = { id: null, p: 0 };
  function reader(id, p = 0) {
    const u = user(), it = get(id), o = orderOf(id);
    if (!u || !o) return auth('in');
    const n = it.type === 'art' ? 1 : 3; p = Math.max(0, Math.min(n - 1, p)); rd = { id, p }; redraw = () => reader(rd.id, rd.p);
    const xe = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' }[c]));
    const wm = 'url("data:image/svg+xml,' + encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='320' height='200'><text x='20' y='110' transform='rotate(-24 160 100)' font-family='Arial' font-size='15' fill='rgba(40,40,60,0.10)'>${xe(u.email)} · #${xe(o.id)}</text></svg>`) + '")';
    const page = p === 0 ? `<div class="ab-pthumb ab-${it.type}">${thumb(it)}</div>`
      : `<h3>${esc(L(it.t))}</h3><h4>${esc(t('page'))} ${num(p + 1)}</h4>${Array.from({ length: 4 }, () => `<p>${esc(t('rdTxt'))}</p>`).join('')}`;
    const m = $('abModal'); m.className = 'ab-modal ab-wide';
    m.innerHTML = `<button class="ab-x" data-close aria-label="${esc(t('close'))}">×</button>
<div class="ab-rd"><div class="ab-rdh"><b id="abMt">${esc(L(it.t))}</b><small>${esc(t('licensed'))} ${esc(u.name)} · <span dir="ltr">${esc(u.email)}</span></small></div>
<div class="ab-page" style="--wm:${wm.replace(/"/g, '&quot;')}">${page}<div class="ab-stamp" dir="ltr">Licensed to ${esc(u.email)} · #${esc(o.id)}</div></div>
<div class="ab-rdnav"><button class="ab-btn ab-sm" data-pg="-1" ${p === 0 ? 'disabled' : ''} aria-label="Previous">‹</button><span>${esc(t('page'))} ${num(p + 1)} / ${num(n)}</span><button class="ab-btn ab-sm" data-pg="1" ${p === n - 1 ? 'disabled' : ''} aria-label="Next">›</button></div></div>`;
    if (m.hidden) { $('abDrawer').hidden = true; show('abModal'); }
  }

  let redraw = null;
  let last = null;
  function show(id) { last = document.activeElement; $('abOv').hidden = false; const el = $(id); el.hidden = false; document.documentElement.classList.add('ab-lock'); el.querySelector('.ab-x')?.focus(); }
  function hide() { ['abOv', 'abModal', 'abDrawer'].forEach(i => $(i).hidden = true); document.documentElement.classList.remove('ab-lock'); redraw = null; last?.focus?.(); }
  function toast(msg) { const el = $('abToast'); el.textContent = msg; el.classList.add('on'); clearTimeout(toast.h); toast.h = setTimeout(() => el.classList.remove('on'), 2200); }

  function counts() {
    document.querySelectorAll('[data-count]').forEach(e => { e.textContent = num(bag.length); e.dataset.n = bag.length; });
    const b = $('abBar'); if (!b) return; b.hidden = !bag.length; document.body.classList.toggle('ab-hasbar', !!bag.length);
    if (bag.length) { const tot = bag.reduce((a, id) => a + get(id).p, 0); $('abBarN').textContent = num(bag.length); $('abBarT').textContent = fmt('inBagN', bag.length); $('abBarP').innerHTML = `${esc(t('payNow'))} <bdi dir="ltr">${esc(price(tot))}</bdi>`; }
  }
  function buyBox(it) {
    if (isOwned(it.id)) return `<div class="ab-buy"><button class="ab-bb ab-own2" data-read="${it.id}">✓ ${esc(t(it.type === 'art' ? 'view' : 'read'))}</button></div>`;
    const inB = bag.includes(it.id);
    return `<div class="ab-buy"><button class="ab-bb" data-buy="${it.id}">${esc(t('buyFor'))} <bdi dir="ltr">${esc(price(it.p))}</bdi></button><button class="ab-plus" data-add="${it.id}" ${inB ? 'disabled' : ''} aria-label="${esc(t(inB ? 'added' : 'add'))}" title="${esc(t(inB ? 'added' : 'add'))}">${inB ? '✓' : '+'}</button></div>`;
  }

  function apply() {
    const h = document.documentElement; h.lang = lang === 'ku' ? 'ckb' : lang; h.dir = S[lang].dir;
    document.querySelectorAll('[data-t]').forEach(e => e.textContent = t(e.dataset.t));
    document.querySelectorAll('[data-ph]').forEach(e => e.placeholder = t(e.dataset.ph));
    document.querySelectorAll('[data-lang]').forEach(e => e.setAttribute('aria-pressed', e.dataset.lang === lang));
    document.querySelectorAll('[data-phone]').forEach(e => e.textContent = PHONE_TXT);
    counts(); acctUI();
    if (typeof window.render === 'function') window.render();
  }

  function setLang(l) { if (!S[l]) return; lang = l; try { localStorage.setItem('ab-lang', l); } catch (e) {} apply(); redraw && redraw(); }

  document.addEventListener('click', e => {
    const q = s => e.target.closest(s);
    let el;
    if ((el = q('[data-lang]'))) return setLang(el.dataset.lang);
    if ((el = q('[data-add]'))) { const id = el.dataset.add; if (!bag.includes(id)) { bag.push(id); save(); counts(); toast(t('added') + ' ✓'); } el.disabled = true; el.textContent = t('added'); if (typeof window.render === 'function') window.render(); return; }
    if ((el = q('[data-rm]'))) { bag = bag.filter(i => i !== el.dataset.rm); save(); counts(); drawBag(); if (typeof window.render === 'function') window.render(); return; }
    if ((el = q('[data-buy]'))) return checkout([el.dataset.buy], false);
    if ((el = q('[data-checkout]'))) return checkout(bag.slice(), true);
    if ((el = q('[data-dl]'))) return download(el.dataset.dl);
    if ((el = q('[data-read]'))) return reader(el.dataset.read, 0);
    if ((el = q('[data-pg]'))) return reader(rd.id, rd.p + Number(el.dataset.pg));
    if ((el = q('[data-auth]'))) return auth(el.dataset.auth);
    if ((el = q('[data-lib]'))) return library();
    if ((el = q('[data-logout]'))) { me = null; saveUsers(); acctUI(); if (typeof window.render === 'function') window.render(); return auth('in', null); }
    if ((el = q('[data-acct]'))) return user() ? library() : auth('in', null);
    if ((el = q('[data-bag]'))) { drawBag(); $('abModal').hidden = true; return show('abDrawer'); }
    if ((el = q('[data-close]'))) return hide();
    if ((el = q('[data-open]'))) { e.preventDefault(); return openItem(el.dataset.open); }
  });
  document.addEventListener('submit', e => {
    if (e.target.id === 'abAuth') { e.preventDefault(); return doAuth(e.target); }
    if (e.target.id !== 'abCo') return; e.preventDefault();
    const b = $('abPayB'); b.disabled = true; b.textContent = t('paying'); setTimeout(done, 1300);
  });
  ['contextmenu', 'copy', 'dragstart'].forEach(ev => document.addEventListener(ev, e => { if (e.target.closest?.('.ab-rd')) e.preventDefault(); }));
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') hide();
    if (!$('abModal').hidden && document.querySelector('.ab-rd') && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) { const fwd = (e.key === 'ArrowLeft') === (document.dir === 'rtl'); reader(rd.id, rd.p + (fwd ? 1 : -1)); }
    if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('[data-open]:not(button):not(a)')) { e.preventDefault(); openItem(e.target.dataset.open); }
  });

  window.AB = { S, ITEMS, t, L, esc, num, price, thumb, cover, paper, art, kind, typeName, meta, match, get,
    inBag: id => bag.includes(id), buyBox, fmt: (k, n) => fmt(k, n), owns: id => isOwned(id), user: () => user(), lang: () => lang, setLang, PHONE, PHONE_TXT,
    color: it => it.type === 'book' ? PAL[it.cat][it.n % 4] : [FC[it.n % 6], '#fff'] };

  const start = () => { shell(); apply(); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();

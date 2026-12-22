/* TIK — site behaviour: i18n, theme, motion, tracking, quote form */
(function () {
  'use strict';

  var DICT = {
    en: {
      'a11y.skip': 'Skip to content',
      'brand.ar': 'تِك',
      'nav.services': 'Services', 'nav.network': 'Network', 'nav.tracking': 'Tracking',
      'nav.solutions': 'Solutions', 'nav.quote': 'Request a quote',

      'hero.tag': 'FREIGHT FORWARDING · EGYPT · GLOBAL',
      'hero.h1a': 'Cargo that moves', 'hero.h1b': 'like clockwork.',
      'hero.p': 'Ocean, air and land freight across 142 countries, with one control tower for every container, pallet and deadline.',
      'hero.cta1': 'Track a shipment', 'hero.cta2': 'Request a quote',
      'hero.f1': 'countries served', 'hero.f2': 'hubs and terminals',
      'hero.f3': 'trucks on the road', 'hero.f4': 'on-time delivery',
      'hero.chipLabel': 'NOW IN TRANSIT', 'hero.chipMeta': '1,284 containers · 11 days',

      'track.eyebrow': '01 — SHIPMENT TRACKING',
      'track.h2': 'Where is my cargo, right now?',
      'track.p': 'Enter a TIK reference to see position, status and the next milestone. Try one of the sample references below.',
      'track.demo': 'SAMPLE REFERENCES', 'track.label': 'Shipment reference', 'track.btn': 'Track',
      'track.hint': 'Results are demo data. Nothing is looked up and no real shipment is attached.',
      'track.nfTitle': 'No shipment with that reference',
      'track.nfBody': 'Check the reference and try again, or use one of the sample references above. This demo site only knows three references.',
      'ship.reference': 'Reference', 'ship.status': 'Status', 'ship.route': 'Route',
      'ship.mode': 'Mode', 'ship.cargo': 'Cargo', 'ship.weight': 'Gross weight',
      'ship.eta': 'ETA', 'ship.position': 'Current position', 'ship.timeline': 'Milestones',
      'ship.demoNote': 'Demo data, not a live tracking feed.',

      'svc.eyebrow': '02 — SERVICES',
      'svc.h2': 'Six ways we move it.',
      'svc.p': 'One operator for the whole journey: booking, documentation, customs and the last kilometre.',
      'svc.ocean.t': 'Ocean freight', 'svc.ocean.d': 'FCL and LCL on 40 weekly services out of Alexandria, Port Said and Damietta.',
      'svc.ocean.c1': "FCL 20'/40'", 'svc.ocean.c2': 'LCL groupage', 'svc.ocean.c3': 'Reefer',
      'svc.air.t': 'Air freight', 'svc.air.d': 'Next-flight-out and consolidated capacity through CAI, FRA and DXB.',
      'svc.air.c1': 'Express', 'svc.air.c2': 'Consolidated', 'svc.air.c3': 'Charter',
      'svc.land.t': 'Land transport', 'svc.land.d': 'Cross-border trucking and last-mile distribution across MENA and Europe.',
      'svc.land.c1': 'FTL', 'svc.land.c2': 'LTL', 'svc.land.c3': 'Last mile',
      'svc.wh.t': 'Warehousing', 'svc.wh.d': 'Bonded and ambient storage in 12 warehouses, with pick-and-pack and labelling.',
      'svc.wh.c1': 'Bonded', 'svc.wh.c2': 'Pick & pack', 'svc.wh.c3': 'Inventory API',
      'svc.cold.t': 'Cold chain', 'svc.cold.d': 'Validated reefer containers and cold rooms with continuous temperature logging.',
      'svc.cold.c1': '2–8 °C', 'svc.cold.c2': '−20 °C', 'svc.cold.c3': 'GDP ready',
      'svc.cus.t': 'Customs clearance', 'svc.cus.d': 'Brokerage, HS classification and duty planning in 22 jurisdictions.',
      'svc.cus.c1': 'Brokerage', 'svc.cus.c2': 'HS codes', 'svc.cus.c3': 'Duty planning',

      'sol.eyebrow': '03 — SOLUTIONS',
      'sol.h2': 'Built around the freight, not the schedule.',
      'sol.ecom.t': 'E-commerce fulfilment',
      'sol.ecom.d': 'Stock stored in Alexandria and Rotterdam, orders picked the same day, returns processed locally.',
      'sol.ecom.l1': 'Same-day dispatch before 14:00', 'sol.ecom.l2': 'Returns and relabelling', 'sol.ecom.l3': 'Stock feed into your store',
      'sol.project.t': 'Project & heavy cargo',
      'sol.project.d': 'Out-of-gauge machinery, route surveys and permits handled end to end.',
      'sol.project.l1': 'Route and bridge surveys', 'sol.project.l2': 'Escorts and permits', 'sol.project.l3': 'On-site lifting plans',
      'sol.pharma.t': 'Pharma cold chain',
      'sol.pharma.d': 'GDP-compliant lanes from Cairo to Frankfurt and Nairobi, with data loggers in every box.',
      'sol.pharma.l1': 'Validated packaging', 'sol.pharma.l2': 'Temperature data on delivery', 'sol.pharma.l3': 'Excursion playbook',

      'net.eyebrow': '04 — NETWORK',
      'net.h2': 'Five regions. One control tower.',
      'net.p': 'Lanes we operate on our own contracts, with fixed cut-offs and published transit times.',
      'net.hub': 'Hub', 'net.lane': 'Active lane', 'net.note': 'Illustrative lane map, not a sailing schedule.',
      'net.lanes': 'lanes', 'net.days': 'days',
      'net.mena': 'MENA', 'net.menaH': 'Middle East & North Africa',
      'net.eu': 'EUROPE', 'net.euH': 'Europe',
      'net.apac': 'ASIA PACIFIC', 'net.apacH': 'Asia Pacific',
      'net.af': 'AFRICA', 'net.afH': 'Africa',
      'net.am': 'AMERICAS', 'net.amH': 'Americas',

      'lane.origin': 'Origin', 'lane.dest': 'Destination', 'lane.mode': 'Mode',
      'lane.transit': 'Transit', 'lane.cutoff': 'Cut-off', 'lane.d': 'days',
      'lane.tue': 'Tue 16:00', 'lane.daily': 'Daily 21:00', 'lane.sun': 'Sun 12:00',
      'lane.wed': 'Wed 10:00', 'lane.monThu': 'Mon / Thu', 'lane.sat': 'Sat 08:00',
      'mode.ocean': 'Ocean', 'mode.air': 'Air', 'mode.land': 'Land',

      'num.teu': 'TEU moved in 2026', 'num.hubs': 'hubs and terminals',
      'num.people': 'people on the ground', 'num.tower': 'control tower',

      'q.eyebrow': '05 — QUOTE',
      'q.h2': 'Tell us what is moving.',
      'q.p': 'Send the lane and the cargo, and a freight desk replies with a rate and a transit time within one working day.',
      'q.n1': 'Rates quoted all-in: origin charges, freight, destination.',
      'q.n2': 'Dangerous goods and out-of-gauge handled by a specialist desk.',
      'q.n3': 'Weekly volume contracts available.',
      'q.deskTag': 'FREIGHT DESK', 'q.hours': 'Alexandria · Sun–Thu, 08:00–18:00 EET',
      'q.company': 'Company', 'q.name': 'Name', 'q.email': 'Email', 'q.mode': 'Mode',
      'q.modeCold': 'Cold chain', 'q.origin': 'Origin', 'q.dest': 'Destination',
      'q.weight': 'Weight (kg)', 'q.ready': 'Cargo ready', 'q.notes': 'Cargo details',
      'q.notesPh': 'Pallets, dimensions, temperature range, HS code…',
      'q.submit': 'Send request',
      'q.note': 'Demonstration site: the form validates and confirms locally. Nothing is sent and no rate is reserved.',
      'q.okT': 'Request logged',
      'q.okD': 'This is a design demonstration, so nothing was sent. On a live site a freight desk would reply within one working day.',
      'err.name': 'Please add your name.',
      'err.email': 'Please add a valid email address.',
      'err.route': 'Please add both the origin and the destination.',

      'foot.addr': 'Alexandria · Port Said · Cairo · Rotterdam · Jebel Ali',
      'foot.fiction': 'TIK is a fictional logistics company built for a design demonstration. Lanes, transit times and rates are illustrative, and nothing here is a real service offer.',
      'foot.rights': '© 2026 TIK Logistics. All rights reserved.',
      'foot.made': 'Design demonstration · Alexandria'
    },

    ar: {
      'a11y.skip': 'تجاوز إلى المحتوى',
      'brand.ar': 'تِك',
      'nav.services': 'الخدمات', 'nav.network': 'الشبكة', 'nav.tracking': 'التتبع',
      'nav.solutions': 'الحلول', 'nav.quote': 'اطلب عرض سعر',

      'hero.tag': 'وكيل شحن · مصر · العالم',
      'hero.h1a': 'شحن يتحرك', 'hero.h1b': 'بدقة الساعة.',
      'hero.p': 'شحن بحري وجوي وبري إلى 142 دولة، مع برج تحكم واحد لكل حاوية وطبلية وموعد تسليم.',
      'hero.cta1': 'تتبّع شحنة', 'hero.cta2': 'اطلب عرض سعر',
      'hero.f1': 'دولة نخدمها', 'hero.f2': 'مركز ومحطة',
      'hero.f3': 'شاحنة على الطريق', 'hero.f4': 'تسليم في الموعد',
      'hero.chipLabel': 'في الطريق الآن', 'hero.chipMeta': '1,284 حاوية · 11 يومًا',

      'track.eyebrow': '01 — تتبع الشحنة',
      'track.h2': 'أين شحنتي الآن؟',
      'track.p': 'أدخل رقم شحنة تِك لترى الموقع والحالة والمحطة القادمة. جرّب أحد الأرقام التجريبية أدناه.',
      'track.demo': 'أرقام تجريبية', 'track.label': 'رقم الشحنة', 'track.btn': 'تتبّع',
      'track.hint': 'النتائج بيانات تجريبية. لا يتم البحث عن شيء ولا ترتبط بأي شحنة حقيقية.',
      'track.nfTitle': 'لا توجد شحنة بهذا الرقم',
      'track.nfBody': 'تحقق من الرقم وحاول مرة أخرى، أو استخدم أحد الأرقام التجريبية أعلاه. هذا الموقع التجريبي يعرف ثلاثة أرقام فقط.',
      'ship.reference': 'الرقم', 'ship.status': 'الحالة', 'ship.route': 'المسار',
      'ship.mode': 'الوسيلة', 'ship.cargo': 'البضاعة', 'ship.weight': 'الوزن الإجمالي',
      'ship.eta': 'الوصول المتوقع', 'ship.position': 'الموقع الحالي', 'ship.timeline': 'المحطات',
      'ship.demoNote': 'بيانات تجريبية وليست تغذية تتبع حقيقية.',

      'svc.eyebrow': '02 — الخدمات',
      'svc.h2': 'ست طرق لنقل ما لديك.',
      'svc.p': 'مشغّل واحد للرحلة كاملة: الحجز والمستندات والتخليص والكيلومتر الأخير.',
      'svc.ocean.t': 'الشحن البحري', 'svc.ocean.d': 'حاويات كاملة وجزئية على 40 خدمة أسبوعية من الإسكندرية وبورسعيد ودمياط.',
      'svc.ocean.c1': "حاوية 20'/40'", 'svc.ocean.c2': 'شحن مجمّع', 'svc.ocean.c3': 'مبريد',
      'svc.air.t': 'الشحن الجوي', 'svc.air.d': 'شحن عاجل وسعات مجمّعة عبر القاهرة وفرانكفورت ودبي.',
      'svc.air.c1': 'عاجل', 'svc.air.c2': 'مجمّع', 'svc.air.c3': 'رحلة مخصصة',
      'svc.land.t': 'النقل البري', 'svc.land.d': 'نقل عبر الحدود وتوزيع للميل الأخير في الشرق الأوسط وأوروبا.',
      'svc.land.c1': 'شاحنة كاملة', 'svc.land.c2': 'شحنة جزئية', 'svc.land.c3': 'الميل الأخير',
      'svc.wh.t': 'التخزين', 'svc.wh.d': 'مخازن جمركية وعادية في 12 مستودعًا، مع تجهيز وتغليف وملصقات.',
      'svc.wh.c1': 'مخزن جمركي', 'svc.wh.c2': 'تجهيز الطلبات', 'svc.wh.c3': 'ربط المخزون',
      'svc.cold.t': 'سلسلة التبريد', 'svc.cold.d': 'حاويات مبردة وغرف تبريد مع تسجيل حرارة مستمر.',
      'svc.cold.c1': '2–8 °م', 'svc.cold.c2': '−20 °م', 'svc.cold.c3': 'معايير GDP',
      'svc.cus.t': 'التخليص الجمركي', 'svc.cus.d': 'تخليص وتصنيف جمركي وتخطيط رسوم في 22 ولاية قضائية.',
      'svc.cus.c1': 'تخليص', 'svc.cus.c2': 'أكواد HS', 'svc.cus.c3': 'تخطيط الرسوم',

      'sol.eyebrow': '03 — الحلول',
      'sol.h2': 'مصمّمة حول البضاعة، لا حول الجدول.',
      'sol.ecom.t': 'تنفيذ طلبات التجارة الإلكترونية',
      'sol.ecom.d': 'مخزون في الإسكندرية وروتردام، تُجهَّز الطلبات في اليوم نفسه، وتُعالَج المرتجعات محليًا.',
      'sol.ecom.l1': 'شحن في نفس اليوم قبل 14:00', 'sol.ecom.l2': 'مرتجعات وإعادة ملصقات', 'sol.ecom.l3': 'ربط المخزون بمتجرك',
      'sol.project.t': 'الشحنات الثقيلة والمشاريع',
      'sol.project.d': 'معدات خارجة عن المقاسات، ودراسات مسار وتصاريح من البداية للنهاية.',
      'sol.project.l1': 'دراسات الطريق والكباري', 'sol.project.l2': 'مرافقة وتصاريح', 'sol.project.l3': 'خطط رفع في الموقع',
      'sol.pharma.t': 'سلسلة تبريد الأدوية',
      'sol.pharma.d': 'مسارات مطابقة لمعايير GDP من القاهرة إلى فرانكفورت ونيروبي، مع مسجّل حرارة في كل صندوق.',
      'sol.pharma.l1': 'تغليف معتمد', 'sol.pharma.l2': 'بيانات حرارة عند التسليم', 'sol.pharma.l3': 'خطة التعامل مع الانحراف',

      'net.eyebrow': '04 — الشبكة',
      'net.h2': 'خمس مناطق. برج تحكم واحد.',
      'net.p': 'مسارات نعمل عليها بعقودنا، بمواعيد قطع ثابتة وأزمنة عبور معلنة.',
      'net.hub': 'مركز', 'net.lane': 'مسار نشط', 'net.note': 'خريطة توضيحية للمسارات، وليست جدول إبحار.',
      'net.lanes': 'مسار', 'net.days': 'يوم',
      'net.mena': 'الشرق الأوسط وشمال أفريقيا', 'net.menaH': 'الشرق الأوسط وشمال أفريقيا',
      'net.eu': 'أوروبا', 'net.euH': 'أوروبا',
      'net.apac': 'آسيا والمحيط الهادئ', 'net.apacH': 'آسيا والمحيط الهادئ',
      'net.af': 'أفريقيا', 'net.afH': 'أفريقيا',
      'net.am': 'الأمريكتان', 'net.amH': 'الأمريكتان',

      'lane.origin': 'من', 'lane.dest': 'إلى', 'lane.mode': 'الوسيلة',
      'lane.transit': 'مدة العبور', 'lane.cutoff': 'آخر موعد', 'lane.d': 'يوم',
      'lane.tue': 'الثلاثاء 16:00', 'lane.daily': 'يوميًا 21:00', 'lane.sun': 'الأحد 12:00',
      'lane.wed': 'الأربعاء 10:00', 'lane.monThu': 'الاثنين / الخميس', 'lane.sat': 'السبت 08:00',
      'mode.ocean': 'بحري', 'mode.air': 'جوي', 'mode.land': 'بري',

      'num.teu': 'حاوية قياسية في 2026', 'num.hubs': 'مركز ومحطة',
      'num.people': 'عامل في الميدان', 'num.tower': 'برج تحكم',

      'q.eyebrow': '05 — عرض السعر',
      'q.h2': 'أخبرنا بما تريد نقله.',
      'q.p': 'أرسل المسار والبضاعة، ويرد مكتب الشحن بسعر وزمن عبور خلال يوم عمل واحد.',
      'q.n1': 'الأسعار شاملة: مصاريف المنشأ والشحن والوصول.',
      'q.n2': 'البضائع الخطرة والخارجة عن المقاسات يتولاها مكتب متخصص.',
      'q.n3': 'عقود كميات أسبوعية متاحة.',
      'q.deskTag': 'مكتب الشحن', 'q.hours': 'الإسكندرية · الأحد–الخميس، 08:00–18:00',
      'q.company': 'الشركة', 'q.name': 'الاسم', 'q.email': 'البريد الإلكتروني', 'q.mode': 'الوسيلة',
      'q.modeCold': 'سلسلة تبريد', 'q.origin': 'من', 'q.dest': 'إلى',
      'q.weight': 'الوزن (كجم)', 'q.ready': 'جاهزة للشحن', 'q.notes': 'تفاصيل البضاعة',
      'q.notesPh': 'طبليات، مقاسات، نطاق حرارة، كود HS…',
      'q.submit': 'أرسل الطلب',
      'q.note': 'موقع عرض: النموذج يتحقق ويعرض تأكيدًا محليًا. لا يُرسل شيء ولا يُحجز سعر.',
      'q.okT': 'تم تسجيل الطلب',
      'q.okD': 'هذا موقع عرض تصميم، لذلك لم يُرسل شيء. في موقع حقيقي كان مكتب الشحن سيرد خلال يوم عمل.',
      'err.name': 'أضف اسمك من فضلك.',
      'err.email': 'أضف بريدًا إلكترونيًا صحيحًا.',
      'err.route': 'أضف نقطة الانطلاق والوجهة.',

      'foot.addr': 'الإسكندرية · بورسعيد · القاهرة · روتردام · جبل علي',
      'foot.fiction': 'تِك شركة لوجستيات خيالية صُمّمت لعرض تصميم. المسارات وأزمنة العبور والأسعار توضيحية، ولا شيء هنا عرض خدمة حقيقي.',
      'foot.rights': '© 2026 تِك للخدمات اللوجستية. جميع الحقوق محفوظة.',
      'foot.made': 'عرض تصميم · الإسكندرية'
    }
  };

  var SHIPMENTS = {
    'TIK-4471-8820': {
      ref: 'TIK-4471-8820',
      statusEn: 'In transit', statusAr: 'في الطريق', open: true,
      route: 'Alexandria (EGALX) → Rotterdam (NLRTM)',
      modeEn: 'Ocean · FCL 40\'HC', modeAr: 'بحري · حاوية 40 قدمًا',
      cargoEn: '2 containers · household appliances', cargoAr: 'حاويتان · أجهزة منزلية',
      weight: '18,400 kg', eta: '2026-12-31', posEn: 'Alboran Sea, off Málaga', posAr: 'بحر البوران، قبالة مالقة',
      steps: [['Booked', 'حجز الشحنة', '2026-12-14', true], ['Loaded', 'تحميل الحاوية', '2026-12-16', true], ['Departed', 'الإبحار', '2026-12-17', true], ['In transit', 'في الطريق', '2026-12-22', true], ['Arrival', 'الوصول', '2026-12-31', false]]
    },
    'TIK-2210-9931': {
      ref: 'TIK-2210-9931',
      statusEn: 'Customs clearance', statusAr: 'تخليص جمركي', open: true,
      route: 'Cairo (EGCAI) → Frankfurt (DEFRA)',
      modeEn: 'Air · consolidated', modeAr: 'جوي · مجمّع',
      cargoEn: '6 pallets · medical devices', cargoAr: '6 طبليات · أجهزة طبية',
      weight: '1,240 kg', eta: '2026-12-23', posEn: 'Frankfurt Cargo City', posAr: 'مدينة الشحن، فرانكفورت',
      steps: [['Booked', 'حجز الشحنة', '2026-12-20', true], ['Departed', 'الإقلاع', '2026-12-21', true], ['Arrived', 'الوصول', '2026-12-22', true], ['Customs clearance', 'التخليص الجمركي', '2026-12-22', true], ['Delivered', 'التسليم', '2026-12-23', false]]
    },
    'TIK-8890-1145': {
      ref: 'TIK-8890-1145',
      statusEn: 'Delivered', statusAr: 'تم التسليم', open: false,
      route: 'Port Said (EGPSD) → Jebel Ali (AEJEA)',
      modeEn: 'Ocean · FCL 20\'', modeAr: 'بحري · حاوية 20 قدمًا',
      cargoEn: '1 container · textiles', cargoAr: 'حاوية واحدة · منسوجات',
      weight: '9,800 kg', eta: '2026-12-20', posEn: 'Jebel Ali, Dubai', posAr: 'جبل علي، دبي',
      steps: [['Booked', 'حجز الشحنة', '2026-12-06', true], ['Departed', 'الإبحار', '2026-12-08', true], ['In transit', 'في الطريق', '2026-12-12', true], ['Arrived', 'الوصول', '2026-12-19', true], ['Delivered', 'التسليم', '2026-12-20', true]]
    }
  };

  var lang = 'en';
  function t(k) { return (DICT[lang] && DICT[lang][k]) || DICT.en[k] || ''; }

  function applyLang(next) {
    lang = next === 'ar' ? 'ar' : 'en';
    var root = document.documentElement;
    root.lang = lang;
    root.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var v = t(el.getAttribute('data-i18n'));
      if (v) el.textContent = v;
    });
    document.querySelectorAll('[data-i18n-ph]').forEach(function (el) {
      var v = t(el.getAttribute('data-i18n-ph'));
      if (v) el.setAttribute('placeholder', v);
    });
    var cur = document.querySelector('.lang-cur');
    var alt = document.querySelector('.lang-alt');
    if (cur) cur.textContent = lang === 'ar' ? 'ع' : 'EN';
    if (alt) alt.textContent = lang === 'ar' ? 'EN' : 'ع';
    try { localStorage.setItem('tik-lang', lang); } catch (e) {}
    if (lastRef) renderShipment(lastRef);
    if (quoteError && !quoteError.hidden) quoteError.textContent = t(quoteError.dataset.key || 'err.name');
  }

  function initTheme() {
    var saved = null;
    try { saved = localStorage.getItem('tik-theme'); } catch (e) {}
    if (saved) document.documentElement.setAttribute('data-theme', saved);
    var btn = document.getElementById('themeBtn');
    if (btn) btn.addEventListener('click', function () {
      var now = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', now);
      try { localStorage.setItem('tik-theme', now); } catch (e) {}
    });
  }

  function initNav() {
    var bar = document.getElementById('topbar');
    var onScroll = function () { if (bar) bar.classList.toggle('scrolled', window.scrollY > 20); };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    var burger = document.getElementById('burger');
    var menu = document.getElementById('menu');
    if (burger && menu) {
      burger.addEventListener('click', function () {
        var open = menu.classList.toggle('open');
        burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
      menu.addEventListener('click', function (e) {
        if (e.target.tagName === 'A') { menu.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); }
      });
    }
  }

  function initReveal() {
    var els = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) { els.forEach(function (el) { el.classList.add('in'); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.1 });
    els.forEach(function (el) { io.observe(el); });
  }

  function initCounters() {
    var nodes = document.querySelectorAll('[data-num]');
    if (!nodes.length || !('IntersectionObserver' in window)) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target;
        io.unobserve(el);
        var target = parseFloat(el.getAttribute('data-num'));
        var suffix = el.getAttribute('data-suffix') || '';
        var decimals = target % 1 !== 0 ? 1 : 0;
        var start = performance.now(), dur = 1300;
        function tick(now) {
          var p = Math.min(1, (now - start) / dur);
          var eased = 1 - Math.pow(1 - p, 3);
          var val = target * eased;
          el.textContent = (decimals ? val.toFixed(1) : Math.round(val).toLocaleString('en-US')) + suffix;
          if (p < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
      });
    }, { threshold: 0.35 });
    nodes.forEach(function (n) { io.observe(n); });
  }

  /* ---------- tracking ---------- */
  var lastRef = null;

  function renderShipment(ref) {
    var box = document.getElementById('trackResult');
    if (!box) return;
    var s = SHIPMENTS[ref];
    if (!s) {
      box.innerHTML = '<div class="track-miss"><b>' + esc(t('track.nfTitle')) + '</b>' + esc(t('track.nfBody')) + '</div>';
      return;
    }
    var status = lang === 'ar' ? s.statusAr : s.statusEn;
    var mode = lang === 'ar' ? s.modeAr : s.modeEn;
    var cargo = lang === 'ar' ? s.cargoAr : s.cargoEn;
    var pos = lang === 'ar' ? s.posAr : s.posEn;
    var rows = [
      [t('ship.reference'), s.ref],
      [t('ship.mode'), mode],
      [t('ship.route'), s.route],
      [t('ship.cargo'), cargo],
      [t('ship.weight'), s.weight],
      [t('ship.eta'), s.eta]
    ].map(function (r) {
      return '<div><dt>' + esc(r[0]) + '</dt><dd>' + esc(r[1]) + '</dd></div>';
    }).join('');
    var steps = s.steps.map(function (st) {
      var label = lang === 'ar' ? st[1] : st[0];
      return '<li class="' + (st[3] ? 'on' : '') + '"><span class="mk"></span><span>' + esc(label) + '</span><span class="when">' + esc(st[2]) + '</span></li>';
    }).join('');
    box.innerHTML =
      '<div class="ship">' +
        '<div class="ship-top"><p class="ship-ref">' + esc(s.ref) + '</p>' +
        '<span class="ship-status' + (s.open ? '' : ' done') + '">' + esc(status) + '</span></div>' +
        '<dl class="ship-grid">' + rows + '</dl>' +
        '<p class="tag" style="margin:0 0 6px">' + esc(t('ship.position')) + '</p>' +
        '<p style="margin:0 0 14px;font-size:.9rem">' + esc(pos) + '</p>' +
        '<p class="tag" style="margin:0 0 6px">' + esc(t('ship.timeline')) + '</p>' +
        '<ol class="steps">' + steps + '</ol>' +
        '<p class="small dim" style="margin:12px 0 0">' + esc(t('ship.demoNote')) + '</p>' +
      '</div>';
  }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function initTracking() {
    var form = document.getElementById('trackForm');
    var input = document.getElementById('trackInput');
    if (!form || !input) return;
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var ref = input.value.trim().toUpperCase();
      if (!ref) { input.focus(); return; }
      lastRef = ref;
      renderShipment(ref);
      var res = document.getElementById('trackResult');
      if (res) res.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
    document.querySelectorAll('.ref').forEach(function (b) {
      b.addEventListener('click', function () {
        input.value = b.getAttribute('data-ref');
        lastRef = input.value;
        renderShipment(lastRef);
      });
    });
  }

  /* ---------- quote form ---------- */
  var quoteError = null;

  function initForm() {
    var form = document.getElementById('quoteForm');
    if (!form) return;
    quoteError = document.getElementById('qError');
    var ok = document.getElementById('qOk');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = document.getElementById('qName');
      var email = document.getElementById('qEmail');
      var origin = document.getElementById('qOrigin');
      var dest = document.getElementById('qDest');
      var key = '';
      if (!name.value.trim()) key = 'err.name';
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value.trim())) key = 'err.email';
      else if (!origin.value.trim() || !dest.value.trim()) key = 'err.route';
      if (key) {
        quoteError.dataset.key = key;
        quoteError.textContent = t(key);
        quoteError.hidden = false;
        return;
      }
      quoteError.hidden = true;
      if (ok) { ok.hidden = false; ok.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
      var submit = form.querySelector('button[type="submit"]');
      if (submit) submit.disabled = true;
    });
    form.addEventListener('input', function () { if (quoteError && !quoteError.hidden) quoteError.hidden = true; });
  }

  function initLang() {
    var saved = null;
    try { saved = localStorage.getItem('tik-lang'); } catch (e) {}
    applyLang(saved || 'en');
    var btn = document.getElementById('langBtn');
    if (btn) btn.addEventListener('click', function () { applyLang(lang === 'en' ? 'ar' : 'en'); });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initTheme();
    initLang();
    initNav();
    initReveal();
    initCounters();
    initTracking();
    initForm();
  });
})();

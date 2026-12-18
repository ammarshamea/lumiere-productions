/* Content for the data-driven sections. Every text is a pair: [Arabic, English]. */

export const SERVICES = [
  {
    id: 'branding', img: 'svc-brand.jpg',
    name: ['الهوية والعلامة التجارية', 'Branding'],
    tag: ['هوية تُحفظ من النظرة الأولى.', 'An identity people remember at first sight.'],
    offer: [
      ['تطوير استراتيجية شاملة للعلامة', 'Comprehensive brand strategy development'],
      ['تصميم الشعار والهوية البصرية', 'Logo design and visual identity'],
      ['ابتكار اسم العلامة وشعارها اللفظي', 'Brand naming and tagline creation'],
      ['رسائل العلامة ونبرة صوتها', 'Brand messaging and voice'],
      ['تصميم وتطوير الموقع الإلكتروني', 'Website design and development'],
      ['هوية حسابات التواصل الاجتماعي', 'Social media branding'],
      ['دليل الهوية وتوثيقها', 'Brand guidelines and documentation'],
      ['تصميم المطبوعات والمواد التسويقية', 'Marketing collateral design'],
      ['تدقيق العلامة وتحليلها', 'Brand audit and analysis'],
      ['تصميم التغليف', 'Packaging design']
    ]
  },
  {
    id: 'advertising', img: 'svc-marketing.jpg',
    name: ['الإعلانات المدفوعة', 'Advertising'],
    tag: ['كل مبلغ إعلاني في مكانه الصحيح.', 'Every ad budget spent where it works.'],
    offer: [
      ['استراتيجيات حملات مصمّمة لك', 'Tailored ad campaign strategies'],
      ['استهداف وتحسين مبنيّان على البيانات', 'Data-driven targeting and optimisation'],
      ['تصميم وتطوير إعلانات إبداعية', 'Creative ad design and development'],
      ['حلول إعلانية عبر كل المنصّات', 'Cross-platform advertising solutions'],
      ['تحليلات أداء مفصّلة', 'Detailed performance analytics']
    ],
    gain: [
      ['أعلى عائد من إنفاقك الإعلاني', 'Maximum ROI from effective ad spend'],
      ['إيقاف هدر الميزانية', 'No more wasted ad budget'],
      ['اكتساب عملاء أكثر والاحتفاظ بهم', 'Better customer acquisition and retention'],
      ['ظهور وتفاعل أكبر مع علامتك', 'More brand visibility and engagement'],
      ['معدّلات تحويل أعلى', 'Optimised conversion rates']
    ]
  },
  {
    id: 'web', img: 'grid-7.jpg',
    name: ['تطوير المواقع', 'Web development'],
    tag: ['موقع سريع يعمل لصالح مبيعاتك.', 'A fast site that works for your sales.'],
    offer: [
      ['تصميم وتطوير مواقع مخصّصة', 'Custom website design and development'],
      ['حلول متجاوبة للجوال والويب', 'Responsive mobile and web solutions'],
      ['تطوير المتاجر الإلكترونية', 'E-commerce platform development'],
      ['ربط أنظمة إدارة المحتوى', 'Content management system integration'],
      ['صيانة ودعم مستمرّان', 'Website maintenance and support']
    ],
    gain: [
      ['تجربة استخدام أفضل على كل الأجهزة', 'A better user experience on every device'],
      ['سرعة وأداء أعلى للموقع', 'Higher website speed and performance'],
      ['مبيعات أونلاين أكثر بمتجر محسَّن', 'More online sales with optimised e-commerce'],
      ['عمل سلس وأمان موثوق', 'Seamless functionality and security'],
      ['توقّف أقل بفضل صيانة يُعتمد عليها', 'Less downtime with reliable maintenance']
    ]
  },
  {
    id: 'social', img: 'svc-sm.jpg',
    name: ['إدارة السوشال ميديا', 'Social media management'],
    tag: ['حسابات حيّة تتكلّم بصوت علامتك.', 'Lively accounts that speak in your brand’s voice.'],
    offer: [
      ['استراتيجية سوشال ميديا كاملة', 'Complete social media strategy development'],
      ['صناعة المحتوى وانتقاؤه', 'Content creation and curation'],
      ['إنشاء الحسابات وتحسينها', 'Account setup and optimisation'],
      ['إدارة المجتمع والتفاعل', 'Community management and engagement'],
      ['تحليلات وتقارير دورية', 'Social media analytics and reporting']
    ],
    gain: [
      ['وصول وظهور أوسع', 'Wider reach and visibility'],
      ['تفاعل أعلى مع جمهورك', 'Stronger audience engagement and interaction'],
      ['وقت أوفر بإدارة احترافية', 'Time saved with professional account management'],
      ['علامة متّسقة على كل المنصّات', 'Brand consistency across platforms'],
      ['رؤى واضحة من تحليل الأداء', 'Insights from detailed performance analysis']
    ]
  },
  {
    id: 'seo', img: 'svc-seo.jpg',
    name: ['تحسين محرّكات البحث SEO', 'SEO'],
    tag: ['دع Google يجدك.', 'Let Google find you.'],
    offer: [
      ['استراتيجية SEO شاملة', 'Comprehensive SEO strategy development'],
      ['تحسين داخل الصفحات', 'On-page optimisation'],
      ['تحسين خارجي وبناء روابط', 'Off-page SEO and link building'],
      ['بحث وتحليل الكلمات المفتاحية', 'Keyword research and analysis'],
      ['SEO محلي', 'Local SEO services']
    ],
    gain: [
      ['ترتيب أعلى في نتائج البحث', 'Better search engine rankings'],
      ['زيارات مجانية أكثر', 'More organic traffic'],
      ['ظهور أوضح لموقعك', 'Greater website visibility'],
      ['معدّلات تحويل أعلى', 'Higher conversion rates'],
      ['تقدّم دائم على المنافسين', 'A lead over competitors']
    ]
  },
  {
    id: 'photography', img: 'grid-2.jpg', pos: '50% 62%',
    name: ['التصوير الفوتوغرافي', 'Photography'],
    tag: ['صورة تُبرز الجمال والإحساس في كل لحظة.', 'Images that hold the beauty and emotion of each moment.'],
    offer: [
      ['تصوير احترافي للمناسبات', 'Professional event photography'],
      ['تصوير منتجات عالي الجودة', 'High-quality product photography'],
      ['جلسات بورتريه وصور شخصية إبداعية', 'Creative portrait and headshot sessions'],
      ['تصوير الطبيعة والسفر', 'Landscape and travel photography'],
      ['باقات تصوير مخصّصة', 'Customised photography packages']
    ],
    gain: [
      ['لحظات لا تُنسى موثّقة بدقّة', 'Memorable moments captured with precision'],
      ['منتجات أكثر جاذبية بصور مفصّلة', 'More appealing products with detailed images'],
      ['حضور شخصي أقوى بصور احترافية', 'Stronger personal branding with professional headshots'],
      ['وجهات تُعرض بأجمل صورة', 'Destinations shown through beautiful imagery'],
      ['خدمة مفصّلة على احتياجك', 'Services tailored to your needs']
    ]
  },
  {
    id: 'videography', img: 'video-thumb.jpg',
    name: ['إنتاج الفيديو', 'Videography'],
    tag: ['قصّة علامتك بعدسة سينمائية.', 'Your brand’s story through a cinematic lens.'],
    offer: [
      ['تصوير فيديو احترافي للمناسبات', 'Professional event videography'],
      ['فيديوهات ترويجية عالية الجودة', 'High-quality promotional videos'],
      ['أفلام قصيرة ووثائقيات إبداعية', 'Creative short films and documentaries'],
      ['إنتاج فيديوهات الشركات', 'Corporate video production'],
      ['مونتاج ومعالجة حسب الطلب', 'Custom video editing and post-production']
    ],
    gain: [
      ['لحظاتك الخاصّة موثّقة بدقّة', 'Special moments captured with precision'],
      ['وعي أكبر بعلامتك بفيديوهات جذّابة', 'More brand awareness with engaging videos'],
      ['سرد أقوى بتصوير سينمائي', 'Stronger storytelling with professional cinematography'],
      ['تدريب وتواصل أفضل داخل الشركة', 'Better training and communication with corporate videos'],
      ['فيديو مؤثّر في موعده وضمن الميزانية', 'High-impact videos on time and within budget']
    ]
  },
  {
    id: 'apps', img: 'grid-9.jpg', pos: '50% 70%',
    name: ['تطوير التطبيقات', 'App development'],
    tag: ['من الفكرة إلى الإطلاق، خطوة بخطوة.', 'From idea to launch, step by step.'],
    steps: [
      ['نفهم أهدافك وجمهورك ومتطلّبات المشروع', 'We understand your goals, target audience and project requirements'],
      ['نصمّم واجهات ومخطّطات ونماذج تفاعلية محورها المستخدم', 'We create user-centred designs, wireframes and interactive prototypes'],
      ['نبني التطبيق ببرمجة متينة للواجهة والخادم', 'We build the app with robust backend and frontend code'],
      ['نختبر الوظائف والأمان وسهولة الاستخدام', 'We check the app’s functionality, security and usability'],
      ['نطلق التطبيق على المنصّات المطلوبة', 'We launch the app across the platforms you want'],
      ['صيانة وتحديثات ودعم بعد الإطلاق', 'App maintenance, updates and support'],
      ['عمل سلس وأمان مستمرّان', 'Seamless functionality and security throughout']
    ]
  }
];

export const LABELS = {
  offer: ['ما نقدّمه', 'What we deliver'],
  gain: ['ما تكسبه', 'What you gain'],
  steps: ['كيف نعمل', 'How we work'],
  quote: ['اطلب عرض سعر لهذه الخدمة', 'Get a quote for this service'],
  choose: ['اختر خدمة', 'Please choose an option'],
  several: ['أكثر من خدمة', 'More than one service']
};

const BRANDING = ['هوية بصرية', 'Branding'];
const SOCIAL = ['سوشال ميديا', 'Social media'];
export const WORK = [
  {
    img: 'pf-alto.jpg', cat: BRANDING,
    name: ['مطعم ألتو', 'Alto Restaurant'],
    place: ['الرياض، السعودية', 'Riyadh, Saudi Arabia'],
    desc: ['دليل هوية بصرية متكامل يعكس التزام المطعم بالمطبخ الإيطالي الأصيل ويمنحه حضوراً قوياً يسهل تذكّره.',
      'A complete brand identity manual built around the restaurant’s dedication to authentic Italian cuisine, with a strong, memorable presence.']
  },
  {
    img: 'pf-hb.jpg', cat: BRANDING,
    name: ['هويدا بريدي', 'Houida Baridi'],
    place: ['مصمّمة أزياء', 'Fashion designer'],
    desc: ['أخذنا هويتها القائمة وأضفنا إليها لمسة عصرية تعكس ذوقها الخاص وتواكب أحدث اتجاهات الموضة.',
      'We took her existing identity and gave it a modern twist that reflects her fashion sense and follows the latest industry trends.']
  },
  {
    img: 'pf-holic.jpg', cat: BRANDING,
    name: ['هوليك', 'Holic'],
    place: ['مطعم لحوم مدخّنة، السعودية', 'Smoked meats restaurant, Saudi Arabia'],
    desc: ['هوية بألوان جريئة وأنماط مميّزة تترك أثراً يبقى في ذهن الزبون.',
      'Bold colours and distinctive patterns for an identity that sticks in customers’ minds.']
  },
  {
    img: 'pf-photome.jpg', cat: SOCIAL,
    name: ['Photo Me', 'Photo Me'], place: ['', ''],
    desc: ['تصاميم ومحتوى لحسابات التواصل الاجتماعي.', 'Designs and content for the brand’s social media accounts.']
  },
  {
    img: 'pf-dolcevita.jpg', cat: SOCIAL,
    name: ['Dolcevita', 'Dolcevita'], place: ['', ''],
    desc: ['تصاميم ومحتوى لحسابات التواصل الاجتماعي.', 'Designs and content for the brand’s social media accounts.']
  },
  {
    img: 'pf-dental.jpg', cat: SOCIAL,
    name: ['عيادة أسنان', 'Dental Clinic'], place: ['', ''],
    desc: ['تصاميم ومحتوى لحسابات التواصل الاجتماعي.', 'Designs and content for the clinic’s social media accounts.']
  }
];

/* Quotes are shortened from the originals, never reworded. */
export const VOICES = [
  {
    img: 't-diyanah.jpg',
    name: ['د. ديانا بني هاني', 'Dr. Diyanah Bani Hani'],
    role: ['الرئيس التنفيذي ومؤسِّسة عيادة لميس ليزر', 'CEO & Founder of Lamese Laser Clinic'],
    text: ['احترافيتهم وإبداعهم أحدثا فرقًا حقيقيًا. أوصي بخدماتهم بشدة.',
      'Their professionalism and creativity have made a real difference. Highly recommended.']
  },
  {
    img: 't-houida.jpg',
    name: ['هويدا بريدي', 'Houida Baridi'],
    role: ['مصمّمة أزياء', 'Fashion Designer'],
    text: ['ساعدنا عملهم في التميّز وعكس قيمنا بشكل مثالي. أوصي بخدماتهم في مجال العلامات التجارية بشدة.',
      'Their work helped us stand out and perfectly reflect our values. Highly recommend their branding services.']
  },
  {
    img: 't-seta.jpg',
    name: ['سيتا كارلوزيان', 'Seta Karlozian'],
    role: ['مؤسِّسة متجر صدف', 'Founder of SADAF'],
    text: ['كان توجيههم الاستراتيجي وخبرتهم متميّزين. أوصي بخدماتهم بشدة.',
      'Their expertise and strategic guidance were outstanding. Highly recommend their services.']
  }
];

export const CLIENT_LOGOS = 24;

export type Course = {
  id: string; ar: string; en: string; kind: 'known' | 'rare' | 'ai' | 'data'; level: 'beginner' | 'intermediate';
  hours: number; descAr: string; descEn: string; lessons: [string, string][];
  // Paid tracks: the outline is public, the lesson bodies need an active Plus/Pro plan.
  tier?: 'plus';
};

export const courses: Course[] = [
  { id: 'python', ar: 'بايثون من الصفر', en: 'Python from scratch', kind: 'known', level: 'beginner', hours: 6, descAr: 'أسهل بداية للبرمجة.', descEn: 'The easiest way into programming.',
    lessons: [['أول برنامج', 'Your first program'], ['المتغيرات', 'Variables'], ['الشروط', 'Conditions'], ['الحلقات', 'Loops'], ['الدوال', 'Functions'], ['مشروع صغير', 'Mini project']] },
  { id: 'javascript', ar: 'جافاسكريبت للويب', en: 'JavaScript for the web', kind: 'known', level: 'beginner', hours: 7, descAr: 'اعمل صفحات ويب تتفاعل مع المستخدم.', descEn: 'Build web pages that react to users.',
    lessons: [['أساسيات اللغة', 'Language basics'], ['الدوال', 'Functions'], ['التعامل مع الصفحة', 'Working with the page'], ['الأحداث', 'Events'], ['مشروع صغير', 'Mini project']] },
  { id: 'c', ar: 'لغة سي', en: 'The C language', kind: 'known', level: 'intermediate', hours: 9, descAr: 'افهم الذاكرة والمؤشرات.', descEn: 'Understand memory and pointers.',
    lessons: [['أول برنامج', 'Your first program'], ['الأنواع', 'Types'], ['المؤشرات', 'Pointers'], ['الذاكرة', 'Memory'], ['مشروع صغير', 'Mini project']] },
  { id: 'rust', ar: 'راست', en: 'Rust', kind: 'rare', level: 'intermediate', hours: 8, descAr: 'لغة سريعة وآمنة في التعامل مع الذاكرة.', descEn: 'A fast language that keeps memory safe.',
    lessons: [['التثبيت وكارجو', 'Install and Cargo'], ['الملكية', 'Ownership'], ['الاستعارة', 'Borrowing'], ['الأنواع المخصصة', 'Custom types'], ['مشروع صغير', 'Mini project']] },
  { id: 'lua', ar: 'لوا', en: 'Lua', kind: 'rare', level: 'beginner', hours: 4, descAr: 'لغة خفيفة للألعاب والأدوات.', descEn: 'A light language for games and tools.',
    lessons: [['الأساسيات', 'Basics'], ['الجداول', 'Tables'], ['الدوال', 'Functions'], ['مشروع صغير', 'Mini project']] },
  { id: 'elixir', ar: 'إليكسير', en: 'Elixir', kind: 'rare', level: 'intermediate', hours: 6, descAr: 'برمجة وظيفية لأنظمة كبيرة.', descEn: 'Functional programming for large systems.',
    lessons: [['الأساسيات', 'Basics'], ['مطابقة الأنماط', 'Pattern matching'], ['العمليات', 'Processes'], ['مشروع صغير', 'Mini project']] },
  { id: 'ai-basics', ar: 'الذكاء الاصطناعي من الصفر', en: 'AI from scratch', kind: 'ai', level: 'beginner', hours: 3, descAr: 'افهم الذكاء الاصطناعي واستخدمه صح وبأمان.', descEn: 'Understand AI and use it well and safely.',
    lessons: [['يعني إيه ذكاء اصطناعي', 'What AI actually is'], ['إزاي بيتعلم', 'How it learns'], ['اكتب أوامر كويسة', 'Writing good prompts'], ['استخدمه بأمان', 'Using it safely']] },
  { id: 'data-analyst', ar: 'محلل بيانات من الصفر', en: 'Data Analyst from scratch', kind: 'data', level: 'beginner', hours: 10, descAr: 'من السؤال لحد الشارت: جداول وSQL وبايثون وpandas.', descEn: 'From question to chart: spreadsheets, SQL, Python and pandas.',
    lessons: [['دورة حياة تحليل البيانات', 'The data analysis workflow'], ['الجداول: Excel وSheets', 'Spreadsheets: Excel and Sheets'], ['SQL للتحليل', 'SQL for analysis'], ['pandas في بايثون', 'pandas in Python'], ['تنضيف البيانات', 'Cleaning data'], ['الشارتات ومشروع صغير', 'Charts and a mini project']] },
  { id: 'sql', ar: 'SQL من الصفر', en: 'SQL from scratch', kind: 'data', level: 'beginner', hours: 4, descAr: 'اسأل قواعد البيانات واطلع إجابات.', descEn: 'Question databases and get answers.',
    lessons: [['SELECT', 'SELECT'], ['الفلترة والترتيب', 'Filtering and sorting'], ['التجميع', 'Aggregation'], ['الربط JOIN', 'JOINs']] },
  { id: 'git', ar: 'Git وGitHub', en: 'Git and GitHub', kind: 'known', level: 'beginner', hours: 3, descAr: 'سجّل تاريخ مشروعك وشارك شغلك.', descEn: 'Track your project history and share your work.',
    lessons: [['أول commit', 'Your first commit'], ['الحالة والتاريخ', 'Status and history'], ['الفروع', 'Branches'], ['GitHub وPull Request', 'GitHub and Pull Requests']] },
  { id: 'html-css', ar: 'HTML وCSS', en: 'HTML and CSS', kind: 'known', level: 'beginner', hours: 5, descAr: 'اعمل صفحة ويب شكلها حلو وتشتغل على الموبايل.', descEn: 'Build a good-looking web page that works on mobile.',
    lessons: [['هيكل الصفحة', 'Page structure'], ['التنسيق بـ CSS', 'Styling with CSS'], ['Flexbox', 'Flexbox'], ['الموبايل والاستجابة', 'Mobile and responsive design']] },
  { id: 'excel', ar: 'إكسل وGoogle Sheets للتحليل', en: 'Excel and Google Sheets for analysis', kind: 'data', level: 'beginner', hours: 7, descAr: 'من المراجع والجداول المحورية لحد تقرير جاهز.', descEn: 'From references and pivot tables to a finished report.',
    lessons: [['الخلايا والمراجع', 'Cells and references'], ['دوال بتوفر وقتك', 'Functions that save time'], ['الجدول المحوري', 'Pivot tables'], ['تنضيف البيانات في الشيت', 'Cleaning data in the sheet'], ['الشارتات والتنسيق الشرطي', 'Charts and conditional formatting'], ['مشروع: تقرير مبيعات', 'Project: a sales report']] },
  { id: 'statistics', ar: 'إحصاء للمحللين', en: 'Statistics for analysts', kind: 'data', level: 'beginner', hours: 5, descAr: 'المتوسط والتشتت والعينة والارتباط من غير تعقيد.', descEn: 'Mean, spread, samples and correlation without the jargon.',
    lessons: [['المتوسط والوسيط والمنوال', 'Mean, median and mode'], ['التشتت والانحراف المعياري', 'Spread and standard deviation'], ['التوزيع الطبيعي', 'The normal distribution'], ['العينة والانحياز', 'Samples and bias'], ['الارتباط مش السببية', 'Correlation is not causation']] },
  { id: 'data-viz', ar: 'التصور البياني بـ Python', en: 'Data visualization with Python', kind: 'data', level: 'beginner', hours: 6, descAr: 'ارسم بياناتك بـ matplotlib وpandas وطلّع تقرير بصري.', descEn: 'Plot your data with matplotlib and pandas and produce a visual report.',
    lessons: [['أول رسم بـ matplotlib', 'Your first plot'], ['تختار الشارت الصح', 'Choosing the right chart'], ['العناوين والمحاور', 'Titles and axes'], ['من pandas لرسم جاهز', 'From pandas to a ready plot'], ['مشروع: تقرير بصري', 'Project: a visual report']] },
  { id: 'typescript', ar: 'تايب سكريبت من الصفر', en: 'TypeScript from scratch', kind: 'known', level: 'intermediate', hours: 5, descAr: 'جافاسكريبت بأنواع تمسك الغلط قبل التشغيل.', descEn: 'JavaScript with types that catch mistakes before you run.',
    lessons: [['الأنواع الأساسية', 'Why types'], ['الأنواع والقوائم', 'Basic types and lists'], ['الـ interface', 'Interfaces'], ['الدوال بالأنواع', 'Typed functions'], ['Union وGenerics', 'Unions and generics']] },
  { id: 'react', ar: 'React للمبتدئين', en: 'React for beginners', kind: 'known', level: 'intermediate', hours: 7, descAr: 'ابني واجهات تفاعلية من components صغيرة.', descEn: 'Build interactive interfaces from small components.',
    lessons: [['الـ components وJSX', 'Components and JSX'], ['الـ props', 'Props'], ['الـ state', 'State'], ['القوائم والـ key', 'Lists and keys'], ['useEffect ومشروع صغير', 'useEffect and a mini project']] },
  { id: 'linux', ar: 'لينكس والترمنال', en: 'Linux and the terminal', kind: 'known', level: 'beginner', hours: 4, descAr: 'اتحكم في الكمبيوتر بالأوامر، مهارة أساسية لأي مبرمج.', descEn: 'Control the computer with commands, a core skill for any developer.',
    lessons: [['أول أوامر', 'First commands'], ['الملفات والفولدرات', 'Files and folders'], ['القراءة والبحث والأنابيب', 'Reading, searching and pipes'], ['الصلاحيات', 'Permissions'], ['سكريبت صغير', 'A small script']] },
  { id: 'prompting', ar: 'هندسة الأوامر (Prompt Engineering)', en: 'Prompt engineering', kind: 'ai', level: 'beginner', hours: 3, descAr: 'اكتب أوامر واضحة للذكاء الاصطناعي واحصل على نتايج أحسن.', descEn: 'Write clear prompts and get better results from AI.',
    lessons: [['إزاي تكتب برومبت واضح', 'Writing a clear prompt'], ['السياق', 'Context'], ['الأمثلة (few-shot)', 'Examples (few-shot)'], ['التعديل والمراجعة', 'Iterating and checking'], ['استخدامات عملية', 'Practical uses']] },
  { id: 'automation', ar: 'أتمتة الشغل بـ Python', en: 'Automate your work with Python', kind: 'known', level: 'beginner', hours: 5, descAr: 'خلي بايثون تعمل الشغل المتكرر بدالك.', descEn: 'Let Python do your repeated work.',
    lessons: [['فكرة الأتمتة', 'The idea of automation'], ['تنظيم الملفات', 'Organizing files'], ['قراءة CSV', 'Reading CSV'], ['بيانات من الإنترنت', 'Data from the web'], ['الجدولة', 'Scheduling']] },
  { id: 'cybersecurity', ar: 'أساسيات الأمن السيبراني', en: 'Cybersecurity basics', kind: 'known', level: 'beginner', hours: 4, descAr: 'احمي حساباتك وبياناتك وكودك من أشهر الهجمات.', descEn: 'Protect your accounts, data and code from the most common attacks.',
    lessons: [['إيه هو الأمن السيبراني', 'What cybersecurity is'], ['كلمات المرور', 'Passwords'], ['التصيد', 'Phishing'], ['التحديثات والنسخ الاحتياطي', 'Updates and backups'], ['الأمان في الكود', 'Security in code']] },
  { id: 'nodejs', ar: 'Node.js وبناء API', en: 'Node.js and building APIs', kind: 'known', level: 'intermediate', hours: 6, descAr: 'شغّل جافاسكريبت على السيرفر وابني API.', descEn: 'Run JavaScript on the server and build an API.',
    lessons: [['أول برنامج Node', 'Your first Node program'], ['الـ modules', 'Modules'], ['الملفات والأخطاء', 'Files and errors'], ['سيرفر بـ Express', 'A server with Express'], ['مشروع: API قايمة مهام', 'Project: a todo API']] },
  { id: 'ai-advanced', ar: 'الذكاء الاصطناعي التطبيقي: مشاريع حقيقية', en: 'Applied AI: real projects', kind: 'ai', level: 'intermediate', hours: 12, tier: 'plus',
    descAr: 'مسار متقدم: الـ API، تعليمات النظام، embeddings، RAG، أدوات ووكلاء، تقييم وتكلفة، ومشروع مساعد دعم كامل.',
    descEn: 'An advanced track: the API, system prompts, embeddings, RAG, tools and agents, evals and cost, and a full support-assistant project.',
    lessons: [['إزاي الموديل بيفكر: التوكنز والسياق', 'How a model thinks: tokens and context'], ['أول اتصال بالـ API من غير ما تدفع', 'Your first API call without paying'], ['تعليمات النظام والمخرجات المنظمة', 'System instructions and structured output'], ['الـ Embeddings: البحث بالمعنى مش بالكلمة', 'Embeddings: search by meaning, not words'], ['بناء RAG: مساعد بيجاوب من ملفاتك', 'Build RAG: an assistant that answers from your files'], ['تحويل النصوص لبيانات: الاستخراج والتصنيف', 'Turning text into data: extraction and classification'], ['الأدوات والوكلاء: لما الموديل ينفذ', 'Tools and agents: when the model acts'], ['التقييم والتكلفة: إزاي تعرف إنه شغال', 'Evals and cost: knowing it actually works'], ['المشروع النهائي: مساعد دعم لموقعك', 'Final project: a support assistant for your site']] },
];

export const getCourse = (id: string) => courses.find((c) => c.id === id);

import type { Lesson, Ex } from './lessons';
// Original lesson drafts (Egyptian Arabic + English). Written from scratch, no copied material.
const L = (ar: string[], en: string[], code: string, qa: string, qe: string, options: string[], answer: number): Lesson => ({ ar, en, code, q: { ar: qa, en: qe, options, answer } });

const typescript: Lesson[] = [
  L(['تايب سكريبت هي جافاسكريبت + أنواع. بتكتب النوع جنب المتغير، والمحرر بيمسك الغلطة قبل ما تشغل الكود.', 'الملف بيتحول لجافاسكريبت عادية قبل التشغيل، فالأنواع بتختفي وقت التنفيذ.'],
    ['TypeScript is JavaScript plus types. You write the type next to the variable and the editor catches mistakes before you run the code.', 'The file compiles to plain JavaScript, so types disappear at run time.'],
    'let age: number = 19;\nlet name: string = "Omar";\n// age = "x";  // error', 'إيه اللي بيحصل لو حطيت نص في متغير نوعه number؟', 'What happens if you put text into a number variable?', ['بيشتغل عادي', 'خطأ وقت الكتابة', 'بيتحول رقم', 'بيتمسح'], 1),
  L(['النوع الأساسي: string وnumber وboolean. وللقوائم بنكتب النوع وبعده [].', 'لو مش متأكد من القيمة ممكن تسيب TypeScript تستنتج النوع لوحدها.'],
    ['The basic types are string, number and boolean. For lists you write the type followed by [].', 'If you are not sure, let TypeScript infer the type from the value.'],
    'const scores: number[] = [90, 85];\nconst ok = true; // inferred boolean', 'إيه نوع القائمة ["a","b"]؟', 'What is the type of ["a","b"]?', ['number[]', 'string[]', 'boolean', 'any'], 1),
  L(['الـ interface بيوصف شكل الأوبجكت: إيه الحقول وإيه أنواعها. علامة ? معناها الحقل اختياري.', 'أي أوبجكت ناقص حقل إجباري هيطلع خطأ.'],
    ['An interface describes the shape of an object: its fields and their types. A ? makes a field optional.', 'An object missing a required field is an error.'],
    'interface User {\n  id: number;\n  name: string;\n  email?: string;\n}\nconst u: User = { id: 1, name: "Sara" };', 'إيه معنى email? في الـ interface؟', 'What does email? mean in the interface?', ['إجباري', 'اختياري', 'نص فقط', 'ممنوع'], 1),
  L(['الدوال بتاخد أنواع للمدخلات وللنتيجة. كده تعرف من غير ما تفتح الدالة إيه المطلوب.', 'النوع void معناه الدالة مبترجعش حاجة.'],
    ['Functions take types for inputs and for the result. You know what is expected without opening the function.', 'The void type means the function returns nothing.'],
    'function add(a: number, b: number): number {\n  return a + b;\n}\nfunction log(msg: string): void { console.log(msg); }', 'إيه نوع الإرجاع لدالة مبترجعش حاجة؟', 'What is the return type of a function that returns nothing?', ['null', 'void', 'never', 'empty'], 1),
  L(['الـ union بيسمح بأكتر من نوع: string | number. والـ generics بتخليك تكتب دالة واحدة تشتغل مع أنواع كتير.', 'مشروع صغير: اكتب دالة first<T> ترجع أول عنصر في أي قائمة.'],
    ['A union allows more than one type: string | number. Generics let you write one function that works with many types.', 'Mini project: write first<T> that returns the first item of any list.'],
    'function first<T>(items: T[]): T {\n  return items[0];\n}\nconst n = first([1, 2, 3]);   // number\nconst s = first(["a", "b"]);  // string', 'إيه معنى string | number؟', 'What does string | number mean?', ['الاتنين مع بعض', 'نص أو رقم', 'مصفوفة', 'خطأ'], 1),
];

const react: Lesson[] = [
  L(['ريأكت مكتبة لبناء الواجهات من قطع صغيرة اسمها components. كل component دالة بترجع شكل الواجهة (JSX).', 'اسم الـ component لازم يبدأ بحرف كبير.'],
    ['React is a library for building interfaces from small pieces called components. A component is a function that returns what to show (JSX).', 'A component name must start with a capital letter.'],
    'function Hello() {\n  return <h1>مرحبا</h1>;\n}', 'إيه اللي لازم يبدأ بحرف كبير؟', 'What must start with a capital letter?', ['اسم الـ component', 'اسم الملف', 'كل متغير', 'الـ props'], 0),
  L(['الـ props هي مدخلات الـ component، بتتبعت زي خصائص الـ HTML.', 'الـ component مبيعدلش الـ props اللي جتله، بيقراها بس.'],
    ['Props are a component\'s inputs, passed like HTML attributes.', 'A component does not change its props, it only reads them.'],
    'function Card({ title }) {\n  return <h2>{title}</h2>;\n}\n<Card title="بايثون" />', 'إزاي بنبعت بيانات لـ component؟', 'How do you pass data to a component?', ['props', 'cookies', 'CSS', 'alert'], 0),
  L(['الـ state بيحفظ قيمة بتتغير مع الوقت. لما تتغير، ريأكت بتعيد رسم الـ component.', 'بنستخدم useState وبترجع القيمة ودالة لتغييرها.'],
    ['State stores a value that changes over time. When it changes, React redraws the component.', 'useState returns the value and a function to change it.'],
    'const [count, setCount] = useState(0);\n<button onClick={() => setCount(count + 1)}>{count}</button>', 'إيه اللي بيحصل لما نغير الـ state؟', 'What happens when state changes?', ['مفيش', 'الـ component بيتعاد رسمه', 'الصفحة بتقفل', 'الملف بيتمسح'], 1),
  L(['عشان نعرض قايمة بنستخدم map، ولازم كل عنصر ياخد key فريد.', 'الـ key بيساعد ريأكت تعرف أنهي عنصر اتغير.'],
    ['To show a list we use map, and every item needs a unique key.', 'The key helps React know which item changed.'],
    'const names = ["Ali", "Mona"];\n<ul>{names.map((n) => <li key={n}>{n}</li>)}</ul>', 'ليه بنحط key؟', 'Why do we add a key?', ['للتلوين', 'عشان ريأكت تميز العناصر', 'للسرعة بس', 'مش مهم'], 1),
  L(['useEffect بيشغل كود بعد ما الـ component يظهر، زي تحميل بيانات من API.', 'مشروع صغير: قايمة مهام (todo) فيها إضافة وحذف باستخدام state.'],
    ['useEffect runs code after the component appears, such as loading data from an API.', 'Mini project: a todo list with add and delete using state.'],
    'useEffect(() => {\n  fetch("/api/items").then((r) => r.json()).then(setItems);\n}, []);', 'إيه معنى المصفوفة الفاضية [] في useEffect؟', 'What does the empty array [] mean in useEffect?', ['يشتغل مرة واحدة', 'يشتغل كل ثانية', 'مبيشتغلش', 'خطأ'], 0),
];

const linux: Lesson[] = [
  L(['الترمنال طريقة تتكلم بيها مع الكمبيوتر بالكتابة. pwd بتقولك أنت فين، وls بتعرض الملفات، وcd بتنقلك لفولدر.', 'معظم السيرفرات في العالم شغالة لينكس، فده مهارة مطلوبة.'],
    ['The terminal lets you talk to the computer by typing. pwd shows where you are, ls lists files and cd moves into a folder.', 'Most servers in the world run Linux, so this skill is in demand.'],
    'pwd\nls\ncd Documents', 'أنهي أمر بيعرض الملفات؟', 'Which command lists files?', ['ls', 'cd', 'pwd', 'rm'], 0),
  L(['mkdir بتعمل فولدر، وtouch بتعمل ملف فاضي، وcp بتنسخ، وmv بتنقل أو تغير الاسم، وrm بتمسح.', 'rm بتمسح نهائي من غير سلة مهملات، فاحذر.'],
    ['mkdir makes a folder, touch makes an empty file, cp copies, mv moves or renames and rm deletes.', 'rm deletes for good with no recycle bin, so be careful.'],
    'mkdir project\ntouch project/notes.txt\ncp project/notes.txt backup.txt', 'أنهي أمر بيمسح ملف؟', 'Which command deletes a file?', ['rm', 'mv', 'cp', 'ls'], 0),
  L(['cat بتعرض محتوى ملف، وgrep بتدور على كلمة جواه، وhead وtail بيعرضوا أول وآخر الأسطر.', 'علامة | بتوصل خرج أمر بدخل أمر تاني.'],
    ['cat shows a file, grep searches inside it, head and tail show the first and last lines.', 'The | sign sends the output of one command into another.'],
    'cat log.txt | grep error | head -5', 'إيه وظيفة | ؟', 'What does | do?', ['بتمسح', 'بتوصل خرج أمر بأمر تاني', 'بتنسخ', 'بتقفل'], 1),
  L(['كل ملف ليه صلاحيات: قراءة r وكتابة w وتنفيذ x لـ المالك والمجموعة والباقي. chmod بتغيرها.', 'sudo بتشغل الأمر بصلاحيات المدير، استخدمها بحذر.'],
    ['Every file has permissions: read r, write w and execute x for the owner, the group and others. chmod changes them.', 'sudo runs a command as administrator, use it with care.'],
    'ls -l script.sh\nchmod +x script.sh\n./script.sh', 'إيه معنى x؟', 'What does x mean?', ['تنفيذ', 'مسح', 'نسخ', 'إخفاء'], 0),
  L(['السكريبت ملف فيه أوامر بتتنفذ ورا بعض. أول سطر #!/bin/bash بيقول بأي برنامج يشتغل.', 'مشروع صغير: سكريبت بيعمل نسخة احتياطية لفولدر باسم فيه التاريخ.'],
    ['A script is a file of commands run one after another. The first line #!/bin/bash says which program runs it.', 'Mini project: a script that backs up a folder under a name with the date.'],
    '#!/bin/bash\nd=$(date +%F)\ncp -r project "backup-$d"\necho "done $d"', 'إيه بيعمل أول سطر #!/bin/bash؟', 'What does the first line #!/bin/bash do?', ['بيحدد البرنامج اللي هيشغل السكريبت', 'بيمسح', 'تعليق فقط', 'بيعمل فولدر'], 0),
];

const prompting: Lesson[] = [
  L(['البرومبت هو الطلب اللي بتكتبه للذكاء الاصطناعي. كل ما كان أوضح، كانت النتيجة أحسن.', 'القاعدة: قول مين انت محتاجه يكون، وإيه المهمة، وإيه الشكل المطلوب للإجابة.'],
    ['A prompt is the request you write to an AI. The clearer it is, the better the result.', 'Rule: say what role it plays, what the task is, and what shape the answer should take.'],
    'انت مدرس رياضيات.\nاشرح الكسور لطفل عمره 10 سنين\nفي 5 أسطر ومعاه مثال واحد.', 'أنهي برومبت أوضح؟', 'Which prompt is clearer?', ['اشرح حاجة', 'اشرح الكسور لطفل 10 سنين في 5 أسطر', 'كلام', 'ساعدني'], 1),
  L(['السياق بيفرق: ادي الموديل المعلومات اللي محتاجها، زي الجمهور والهدف والنبرة.', 'من غير سياق الموديل بيخمن، والتخمين ممكن يبعد.'],
    ['Context matters: give the model the information it needs, like the audience, goal and tone.', 'Without context the model guesses, and guesses can miss.'],
    'اكتب إعلان لمحل ملابس شباب في الزقازيق،\nنبرة مرحة، 3 جمل، من غير أسعار.', 'إيه اللي بيحسن السياق؟', 'What improves context?', ['الجمهور والهدف', 'كلمات كتير فاضية', 'حروف كبيرة', 'ايموجي'], 0),
  L(['الأمثلة بتعلم الموديل الشكل اللي عايزه. اديله مثال أو اتنين وبعدين اطلب المطلوب (few-shot).', 'الأمثلة لازم تكون بنفس الشكل اللي عايز النتيجة عليه.'],
    ['Examples teach the model the shape you want. Give one or two and then ask for the real thing (few-shot).', 'Examples must have the same shape as the result you want.'],
    'سلبي أو إيجابي؟\n"الخدمة وحشة" => سلبي\n"التوصيل سريع" => إيجابي\n"المنتج ممتاز" =>', 'إيه فايدة المثال في البرومبت؟', 'What does an example do in a prompt?', ['يوضح الشكل المطلوب', 'يطول الرد', 'يوقف الموديل', 'مفيش'], 0),
  L(['لو الإجابة مش مظبوطة، عدل البرومبت وجرب تاني. اطلب منه يشرح خطواته أو يراجع نفسه.', 'ومتثقش في الأرقام والمصادر من غير ما تتأكد منها، الموديل ممكن يغلط.'],
    ['If the answer is off, edit the prompt and try again. Ask it to explain its steps or check itself.', 'And never trust numbers or sources without checking, the model can be wrong.'],
    'راجع إجابتك السابقة وقولي لو فيه معلومة مش متأكد منها،\nوبعدين اكتب النسخة النهائية.', 'إيه الصح مع معلومات الموديل؟', 'What is right about model facts?', ['أصدق كله', 'أتأكد من المهم', 'أتجاهله', 'أمسحه'], 1),
  L(['استخدام عملي: تلخيص، ترجمة، كتابة إيميل، تحضير للمذاكرة، وتصحيح كود.', 'مشروع صغير: اكتب 3 برومبتات لشغلك أو دراستك واحفظهم كقوالب.'],
    ['Practical uses: summarizing, translating, writing email, study prep and fixing code.', 'Mini project: write 3 prompts for your work or study and save them as templates.'],
    'لخص النص ده في 5 نقاط،\nوبعدين اكتب 3 أسئلة أراجع بيها نفسي:\n[الصق النص هنا]', 'إيه أنسب مشروع صغير؟', 'Which is the best mini project?', ['3 برومبتات قوالب', 'مسح الشات', 'تغيير الخط', 'لا حاجة'], 0),
];

const automation: Lesson[] = [
  L(['الأتمتة معناها تخلي بايثون تعمل الشغل المتكرر بدالك: تنظيم ملفات، قراءة إكسل، إرسال تقارير.', 'ابدأ بمهمة صغيرة بتعملها كل يوم.'],
    ['Automation means letting Python do repeated work for you: organizing files, reading Excel, sending reports.', 'Start with one small task you do every day.'],
    'from pathlib import Path\nfor f in Path(".").iterdir():\n    print(f.name)', 'إيه أحسن بداية للأتمتة؟', 'What is the best way to start automating?', ['مهمة صغيرة متكررة', 'مشروع ضخم', 'شراء أداة', 'مفيش'], 0),
  L(['مكتبة pathlib بتتعامل مع الفولدرات. تقدر تلف على الملفات وتنقلها حسب الامتداد.', 'مثال: تنقل كل صور jpg لفولدر اسمه صور.'],
    ['The pathlib library works with folders. You can loop over files and move them by extension.', 'Example: move every jpg picture into a folder called pics.'],
    'from pathlib import Path\nPath("pics").mkdir(exist_ok=True)\nfor f in Path(".").glob("*.jpg"):\n    f.rename(Path("pics") / f.name)', 'أنهي دالة بتدور على ملفات بنمط؟', 'Which method finds files by a pattern?', ['glob', 'print', 'open', 'sum'], 0),
  L(['ملفات CSV بنقراها بمكتبة csv أو pandas. تقدر تجمع أرقام عمود وتطبع الناتج.', 'ده بيوفر عليك فتح إكسل كل مرة.'],
    ['CSV files are read with the csv library or pandas. You can sum a column and print the result.', 'That saves you opening Excel every time.'],
    'import csv\ntotal = 0\nwith open("sales.csv") as f:\n    for row in csv.DictReader(f):\n        total += float(row["amount"])\nprint(total)', 'إيه اللي بيقرأ ملف CSV؟', 'What reads a CSV file?', ['csv.DictReader', 'print', 'range', 'len'], 0),
  L(['مكتبة requests بتجيب بيانات من الإنترنت. الـ API بيرد غالبا بـ JSON.', 'لازم تتأكد من status_code قبل ما تستخدم الرد.'],
    ['The requests library fetches data from the internet. An API usually replies with JSON.', 'Check status_code before using the reply.'],
    'import requests\nr = requests.get("https://api.github.com")\nprint(r.status_code)\nprint(r.json().keys())', 'إيه الرقم اللي معناه نجاح؟', 'Which status code means success?', ['200', '404', '500', '301'], 0),
  L(['عشان الكود يشتغل لوحده بنجدوله: على ويندوز Task Scheduler، وعلى لينكس cron.', 'مشروع صغير: سكريبت بيرتب فولدر التحميلات كل يوم الساعة 9.'],
    ['To run code on its own we schedule it: Task Scheduler on Windows and cron on Linux.', 'Mini project: a script that sorts the Downloads folder every day at 9.'],
    '# cron: every day at 09:00\n0 9 * * * python3 /home/me/sort_downloads.py', 'إيه أداة الجدولة في لينكس؟', 'What is the scheduling tool on Linux?', ['cron', 'ls', 'git', 'grep'], 0),
];

const cybersecurity: Lesson[] = [
  L(['الأمن السيبراني هو حماية حساباتك وبياناتك وأجهزتك. معظم الاختراقات بتبدأ من غلطة بشرية مش من هاكر عبقري.', 'الثلاثية: السرية، السلامة، التوافر.'],
    ['Cybersecurity is protecting your accounts, data and devices. Most breaches start with a human mistake, not a genius hacker.', 'The triad: confidentiality, integrity, availability.'],
    'السرية: محدش يشوف بياناتك\nالسلامة: محدش يعدلها\nالتوافر: تقدر توصلها وقت ما تحتاج', 'إيه معنى السرية؟', 'What does confidentiality mean?', ['محدش غير المصرح له يشوف البيانات', 'سرعة النت', 'نسخة احتياطية', 'تصميم'], 0),
  L(['كلمة المرور القوية طويلة وفريدة لكل موقع. استخدم مدير كلمات مرور بدل ما تحفظها في دماغك.', 'وفعّل التحقق بخطوتين على الإيميل والسوشيال.'],
    ['A strong password is long and unique per site. Use a password manager instead of memorizing them.', 'And turn on two-step verification for email and social media.'],
    'ضعيف: 12345678\nأحسن: جملة طويلة من 4 كلمات عشوائية\nالأفضل: مدير كلمات مرور + تحقق بخطوتين', 'أنهي كلمة مرور أقوى؟', 'Which password is stronger?', ['12345678', 'اسمك + سنة ميلادك', 'جملة طويلة عشوائية', 'password'], 2),
  L(['التصيد (Phishing) رسالة مزيفة بتحاول تخليك تدخل بياناتك. العلامات: استعجال، رابط غريب، طلب كلمة مرور.', 'قبل ما تضغط، شوف عنوان الرابط الحقيقي.'],
    ['Phishing is a fake message that tries to get your details. Signs: urgency, a strange link, a request for a password.', 'Before you click, check the real address of the link.'],
    'من: support@paypa1-security.com\n"حسابك هيتقفل خلال ساعة! اضغط هنا"', 'إيه علامة التصيد في المثال؟', 'What is the phishing sign in the example?', ['استعجال وعنوان مقلد', 'خط كبير', 'صورة', 'لغة عربية'], 0),
  L(['التحديثات بتقفل ثغرات معروفة، فحدّث النظام والتطبيقات. وخد نسخة احتياطية من ملفاتك المهمة.', 'قاعدة 3-2-1: 3 نسخ، على نوعين، واحدة بعيدة.'],
    ['Updates close known holes, so update your system and apps. And back up your important files.', 'The 3-2-1 rule: 3 copies, on 2 kinds of storage, 1 off-site.'],
    '3 نسخ من الملف\nعلى نوعين: فلاشة + سحابة\nواحدة خارج البيت', 'ليه بنحدث البرامج؟', 'Why do we update software?', ['لقفل الثغرات', 'للشكل بس', 'لزيادة الإعلانات', 'مفيش سبب'], 0),
  L(['في البرمجة: متكتبش كلمات المرور في الكود، وراجع مدخلات المستخدم. حقن SQL بيحصل لما بتدمج نص المستخدم في استعلام.', 'الحل: استعلامات بمعاملات (parameterized).'],
    ['In programming: never write passwords in code, and check user input. SQL injection happens when you glue user text into a query.', 'The fix: parameterized queries.'],
    '# سيء\nq = "SELECT * FROM users WHERE name = \'" + name + "\'"\n# أحسن\ncur.execute("SELECT * FROM users WHERE name = ?", (name,))', 'إيه الحل لحقن SQL؟', 'What fixes SQL injection?', ['استعلامات بمعاملات', 'تغيير اللون', 'حذف الجدول', 'تجاهل'], 0),
];

const nodejs: Lesson[] = [
  L(['Node.js بتشغل جافاسكريبت برة المتصفح، يعني تقدر تعمل سيرفرات وأدوات. npm هو مدير الحزم.', 'الأمر node file.js بيشغل الملف.'],
    ['Node.js runs JavaScript outside the browser, so you can build servers and tools. npm is the package manager.', 'The command node file.js runs a file.'],
    '// hello.js\nconsole.log("hello from node");\n// node hello.js', 'إيه الأمر اللي بيشغل ملف Node؟', 'Which command runs a Node file?', ['node file.js', 'run file', 'npm file', 'go file'], 0),
  L(['الـ modules بتقسم الكود لملفات. بنصدر بـ export وبنستورد بـ import.', 'ده بيخلي المشروع منظم وسهل في الصيانة.'],
    ['Modules split code into files. We export with export and import with import.', 'This keeps a project organized and easy to maintain.'],
    '// math.js\nexport const add = (a, b) => a + b;\n// app.js\nimport { add } from "./math.js";\nconsole.log(add(2, 3));', 'إيه الكلمة اللي بتجيب كود من ملف تاني؟', 'Which word brings code from another file?', ['import', 'print', 'get', 'open'], 0),
  L(['مكتبة fs بتقرا وتكتب ملفات. الأفضل تستخدم النسخة الـ promises مع await.', 'دايما تعامل مع الأخطاء بـ try وcatch.'],
    ['The fs library reads and writes files. Prefer the promises version with await.', 'Always handle errors with try and catch.'],
    'import { readFile } from "node:fs/promises";\ntry {\n  const t = await readFile("a.txt", "utf8");\n  console.log(t);\n} catch (e) { console.error("failed"); }', 'إيه اللي بيمسك الأخطاء؟', 'What catches errors?', ['try/catch', 'if', 'for', 'let'], 0),
  L(['السيرفر بيستقبل طلب HTTP ويرد عليه. بـ Express بنعرف مسار ونرد بـ JSON.', 'GET لقراءة البيانات وPOST لإضافتها.'],
    ['A server receives an HTTP request and answers it. With Express you define a route and reply with JSON.', 'GET reads data and POST adds it.'],
    'import express from "express";\nconst app = express();\napp.get("/hello", (req, res) => res.json({ ok: true }));\napp.listen(3000);', 'أنهي نوع طلب لقراءة البيانات؟', 'Which request type reads data?', ['GET', 'POST', 'DELETE', 'PUT'], 0),
  L(['الـ API بيرجع بيانات لتطبيق الموبايل أو الموقع. بنفصل المسارات، ونتحقق من المدخلات، ونرجع أكواد حالة صح.', 'مشروع صغير: API لقايمة مهام فيه GET وPOST.'],
    ['An API returns data to a mobile app or website. Separate the routes, validate input and return correct status codes.', 'Mini project: a todo API with GET and POST.'],
    'app.use(express.json());\nconst todos = [];\napp.post("/todos", (req, res) => {\n  if (!req.body.title) return res.status(400).json({ error: "title" });\n  todos.push(req.body);\n  res.status(201).json(req.body);\n});', 'إيه كود الحالة لطلب ناقص بيانات؟', 'Which status code fits a request missing data?', ['400', '200', '201', '500'], 0),
];

export const moreLessons: Record<string, Lesson[]> = { typescript, react, linux, prompting, automation, cybersecurity, nodejs };

const X = (ar: string, en: string, code: string, answer: string): Ex => ({ ar, en, code, answer });
export const moreExercises: Record<string, Record<number, Ex>> = {
  typescript: { 0: X('اكتب نوع الأرقام.', 'Write the number type.', 'let age: ___ = 19;', 'number'), 1: X('اكتب نوع النص.', 'Write the text type.', 'let n: ___ = "a";', 'string'), 2: X('اكتب الكلمة اللي بتعرف الشكل.', 'Write the keyword that defines a shape.', '___ User { id: number }', 'interface') },
  react: { 0: X('اكتب الكلمة اللي بترجع الواجهة.', 'Write the keyword that returns the UI.', 'function A() { ___ <p>hi</p>; }', 'return'), 1: X('اكتب اسم الدالة اللي بتعمل state.', 'Write the hook that creates state.', 'const [n, setN] = ___(0);', 'useState'), 2: X('اكتب الدالة اللي بتلف على القائمة.', 'Write the method that loops a list.', 'items.___((i) => <li key={i}>{i}</li>)', 'map') },
  linux: { 0: X('اكتب أمر عرض الملفات.', 'Write the list command.', '___', 'ls'), 1: X('اكتب أمر عمل فولدر.', 'Write the make-folder command.', '___ photos', 'mkdir'), 2: X('اكتب أمر البحث عن كلمة.', 'Write the search command.', 'cat log.txt | ___ error', 'grep') },
  prompting: { 0: X('اكتب الكلمة اللي بتحدد الدور.', 'Write the word that sets the role (English).', 'You are a ___ teacher.', 'math') },
  automation: { 0: X('اكتب دالة البحث بنمط.', 'Write the pattern-search method.', 'Path(".").___("*.jpg")', 'glob'), 1: X('اكتب المكتبة اللي بتجيب من الإنترنت.', 'Write the library that fetches from the web.', 'import ___', 'requests') },
  cybersecurity: { 3: X('اكتب كلمة النسخة الاحتياطية بالإنجليزي.', 'Write the English word for a safety copy.', '3-2-1 rule: keep a ___ of your files', 'backup') },
  nodejs: { 0: X('اكتب الأمر اللي بيشغل الملف.', 'Write the command that runs the file.', '___ hello.js', 'node'), 1: X('اكتب الكلمة اللي بتصدر.', 'Write the keyword that exports.', '___ const add = (a, b) => a + b;', 'export') },
};

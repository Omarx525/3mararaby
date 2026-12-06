// 3mararaby: the paid "Applied AI" track (Plus). Source of truth for the lesson
// content that is seeded into Supabase (public.paid_lessons) and served only to
// members with an active plan. Egyptian Arabic first, English alongside.

export const course = {
  id: 'ai-advanced',
  ar: 'الذكاء الاصطناعي التطبيقي: مشاريع حقيقية',
  en: 'Applied AI: real projects',
  lessons: 9,
};

export const lessons = [
  {
    n: 1,
    title: { ar: 'إزاي الموديل بيفكر: التوكنز والسياق', en: 'How a model thinks: tokens and context' },
    summary: {
      ar: 'تفهم إيه اللي بيحصل جوه الموديل، وليه بيتوه في المحادثات الطويلة، وإزاي تتعامل مع ده.',
      en: 'What actually happens inside the model, why it drifts in long chats, and how to handle it.',
    },
    body: {
      ar: [
        'الموديل مش بيفهم الكلام زي الإنسان. بيقسّم النص لتوكنز: أجزاء صغيرة من الكلمة، وكل جزء له رقم. بعد كده بيحسب التوكن اللي بعده باحتمال، ويكرر العملية دي لحد ما الرد يخلص. مفيش "فهم" بالمعنى اللي في دماغك، فيه توقع مبني على كميات ضخمة من النصوص.',
        'التوكن مش حرف. في الإنجليزي التوكن غالبًا 4 حروف تقريبًا، وفي العربي الكلمة بتتقسّم لأكتر من توكن عشان الحروف والحركات والتشكيل. يعني نفس المعنى بالعربي بيكلف توكنز أكتر من الإنجليزي، وده بيأثر على السرعة والتكلفة.',
        'نافذة السياق (context window) هي أقصى عدد توكنز الموديل يقدر يشوفها في مرة واحدة: تعليماتك + المحادثة السابقة + أي ملف بتبعته + الرد نفسه. المليون توكن رقم كبير، لكنه مش لانهائي.',
        'لما الشات يطول، أول الكلام بيخرج من النافذة، والموديل بيبقى شايف آخر جزء بس. عشان كده بيلخبط في التفاصيل اللي قلتها في الأول. الحل العملي: لخّص النقاط المهمة في رسالة واحدة قصيرة، أو ابعت الملف من جديد في كل طلب.',
        'الموديل بيتنبأ بالكلام المعقول، مش بالكلام الصح. لو مش عنده المعلومة ممكن يخترعها بثقة، وده اسمه hallucination. الحل مش "برومبت أقوى" بس، الحل إنك تديله المصدر اللي يجاوب منه، وتطلب منه صريح: لو المعلومة مش في المصدر اكتب "مش موجودة".',
        'درجة الحرارة (temperature) بتحدد كمية العشوائية. في الكتابة الإبداعية عايزها أعلى شوية، وفي استخراج بيانات أو تصنيف عايزها قريبة من صفر عشان نفس المدخل يطلع نفس المخرج.',
      ],
      en: [
        'A model does not understand language the way you do. It splits text into tokens, small pieces of words, and gives each one a number. Then it predicts the next token with a probability and repeats until the answer ends. There is no understanding in your sense, only prediction learned from a very large amount of text.',
        'A token is not a character. In English a token is roughly four characters; in Arabic a word often splits into more tokens because of letters, diacritics and shaping. The same meaning in Arabic therefore costs more tokens than in English, which affects speed and cost.',
        'The context window is the maximum number of tokens the model can see at once: your instructions, the earlier conversation, any file you send, and the answer itself. A million tokens is a big number, but it is not infinite.',
        'When a chat gets long, the earliest text falls out of the window and the model only sees the latest part. That is why it loses details you gave at the start. The practical fix: keep the important facts in one short recap message, or resend the file with every request.',
        'The model predicts plausible text, not true text. When it does not know something it can invent it confidently, which is called hallucination. The fix is not only a stronger prompt: give it the source to answer from and ask it explicitly to say the information is missing when it is not there.',
        'Temperature controls randomness. Raise it a little for creative writing; keep it near zero for extraction and classification so the same input gives the same output.',
      ],
    },
    code: `from google import genai

client = genai.Client()
r = client.models.count_tokens(
    model="gemini-3.8-flash",
    contents="اتعلم البرمجة بالعربي من الصفر",
)
print(r.total_tokens)   # كل ما الرقم يكبر، السياق بيتملي أسرع`,
    exercise: {
      prompt: {
        ar: 'اكتب الجزء الناقص اللي بيطبع عدد التوكنز.',
        en: 'Type the missing part that prints the token count.',
      },
      code: `r = client.models.count_tokens(model="gemini-3.8-flash", contents=text)
print(____)`,
      answer: 'r.total_tokens',
    },
    quiz: {
      question: {
        ar: 'ليه الموديل بينسى أول المحادثة لما الشات يطول؟',
        en: 'Why does the model forget the start of a long chat?',
      },
      options: {
        ar: ['لأنه بيمسح الرسائل القديمة كل ساعة', 'لأن الكلام القديم بيخرج من نافذة السياق', 'لأن العربي مش مدعوم', 'لأنه بيختار ينسى'],
        en: ['It deletes old messages every hour', 'The earliest text falls out of the context window', 'Arabic is not supported', 'It chooses to forget'],
      },
      answer: 1,
      explain: {
        ar: 'الموديل بيشوف عدد توكنز محدود في كل طلب. لما المحادثة تكبر، الأقدم بيخرج بره النافذة.',
        en: 'The model sees a limited number of tokens per request. As the chat grows, the oldest text leaves the window.',
      },
    },
  },
  {
    n: 2,
    title: { ar: 'أول اتصال بالـ API من غير ما تدفع', en: 'Your first API call without paying' },
    summary: {
      ar: 'تطلع مفتاح مجاني، تعمل أول طلب من بايثون، وتحفظ المفتاح بطريقة آمنة.',
      en: 'Get a free key, make your first request from Python, and store the key safely.',
    },
    body: {
      ar: [
        'الـ API هو الباب اللي بيدخل منه الكود بتاعك على الموديل. بدل ما تفتح شات وتكتب بإيدك، برنامجك بيبعت الطلب ويستقبل الرد كبيانات، وساعتها تقدر تبني فوقه أي حاجة: بوت، أداة تصنيف، مساعد لموقعك.',
        'Google AI Studio بيدي مفتاح مجاني بحدود استخدام يومية، كافية للتعلم ومشروع صغير. افتح aistudio.google.com، اعمل مفتاح، وانسخه في مكان آمن. المفتاح ده زي كلمة السر: أي حد ياخده يستهلك رصيدك.',
        'القاعدة الأولى: المفتاح ما يتكتبش في الكود وما يترفعش على GitHub. حطه في متغير بيئة (environment variable) واقرأه بـ os.environ. لو المفتاح اتسرب، الغيه واعمل واحد جديد فورًا.',
        'المكتبة الرسمية اسمها google-genai. بتعمل كلاينت، وبتبعت للموديل نص وترجع الرد في r.text. اسم الموديل بيتغير مع الوقت (زي gemini-3.8-flash دلوقتي)، فدايمًا راجع صفحة الموديلات وحدّث الاسم في مكان واحد في الكود.',
        'الحدود المجانية بتعدّ الطلبات في الدقيقة واليوم. لو عديتها هتاخد خطأ 429. في السكريبتات الطويلة حط محاولة تانية بعد شوية انتظار (retry with backoff) بدل ما السكريبت يقع.',
        'نصيحة عملية: ابدأ بملف صغير اسمه ask.py فيه 10 أسطر. جرب الموديل على 20 سؤال من أسئلة جمهورك قبل ما تبني أي واجهة. لو الردود مش حلوة، المشكلة في البرومبت مش في الواجهة.',
      ],
      en: [
        'The API is the door your code uses to reach the model. Instead of opening a chat and typing by hand, your program sends a request and receives the answer as data, so you can build anything on top: a bot, a classifier, an assistant for your site.',
        'Google AI Studio gives a free key with daily limits that are enough for learning and a small project. Open aistudio.google.com, create a key, and copy it somewhere safe. The key is like a password: anyone who has it spends your quota.',
        'Rule one: never write the key in the code and never push it to GitHub. Put it in an environment variable and read it with os.environ. If a key leaks, revoke it and create a new one immediately.',
        'The official library is google-genai. You create a client, send text, and read the answer from r.text. Model names change over time (gemini-3.8-flash today), so check the models page and keep the name in one place in your code.',
        'Free limits count requests per minute and per day. Go over them and you get a 429 error. In longer scripts add a retry with a short wait instead of letting the script crash.',
        'Practical advice: start with a ten-line ask.py. Test the model on twenty questions your audience actually asks before building any interface. If the answers are weak, the problem is the prompt, not the interface.',
      ],
    },
    code: `# pip install -U google-genai
import os
from google import genai

client = genai.Client(api_key=os.environ["GEMINI_API_KEY"])

r = client.models.generate_content(
    model="gemini-3.8-flash",
    contents="اشرحلي الفرق بين API والموقع في 3 أسطر",
)
print(r.text)`,
    exercise: {
      prompt: { ar: 'إزاي تطبع نص الرد؟', en: 'How do you print the answer text?' },
      code: `r = client.models.generate_content(model="gemini-3.8-flash", contents=q)
print(____)`,
      answer: 'r.text',
    },
    quiz: {
      question: { ar: 'فين المفروض يتحفظ مفتاح الـ API؟', en: 'Where should the API key live?' },
      options: {
        ar: ['جوه الكود عشان يشتغل على أي جهاز', 'في متغير بيئة بره الكود', 'في رسالة على واتساب', 'في ملف README'],
        en: ['Inside the code so it runs anywhere', 'In an environment variable outside the code', 'In a WhatsApp message', 'In the README file'],
      },
      answer: 1,
      explain: {
        ar: 'المفتاح في الكود بيترفع مع المشروع وينتشر. متغير البيئة بيفضل على جهازك أو في إعدادات الاستضافة.',
        en: 'A key in the code ships with the project and spreads. An environment variable stays on your machine or in the host settings.',
      },
    },
  },
  {
    n: 3,
    title: { ar: 'تعليمات النظام والمخرجات المنظمة', en: 'System instructions and structured output' },
    summary: {
      ar: 'تخلي الموديل يرد بصيغة JSON ثابتة تقدر تعتمد عليها في الكود.',
      en: 'Make the model answer in a fixed JSON shape your code can trust.',
    },
    body: {
      ar: [
        'تعليمات النظام (system instruction) هي قواعد ثابتة بتحكم كل ردود الموديل في المحادثة: مين هو، بأي لغة يرد، وإيه اللي ممنوع يعمله. المستخدم بيبعت سؤاله، والتعليمات بتفضل فوقه في كل مرة.',
        'تعليمات كويسة بتحدد الدور والحدود والشكل. مثال: "انت مساعد دعم لموقع كورسات. رد بالمصري، في 3 أسطر كحد أقصى، ولو السؤال عن الدفع وجّه للصفحة /pricing. لو مش عارف، قول مش متأكد وسيب المكان لموظف."',
        'لما الكود يقرأ الرد، النص الحر مشكلة: مرة بيطلع بقائمة، ومرة بجملة. الحل المخرجات المنظمة (structured output): بتطلب JSON بشكل محدد، والموديل بيرد بـ JSON صالح تقدر تحوله لقاموس في بايثون.',
        'في google-genai بتحدد response_mime_type = application/json ومعاها schema توضح الحقول وأنواعها. من غير schema الموديل ممكن ينسى حقل أو يغيّر اسمه، والكود بتاعك يقع.',
        'حط دايمًا خطة للفشل: لو الرد مش JSON صالح، حاول تاني مرة واحدة، وبعدها سجل الخطأ وارجع رسالة للمستخدم بدل ما الصفحة تبيض. الموديل مش مضمون 100%، والكود المحترم بيتعامل مع ده.',
        'جرّب نفس السؤال 10 مرات. لو الشكل ثابت في العشرة، تقدر تبني عليه. لو بيتغير، زوّد وصف الحقول في الـ schema وقلل الحقول الاختيارية.',
      ],
      en: [
        'A system instruction is a fixed set of rules that governs every answer in the conversation: who it is, which language to answer in, and what it must not do. The user sends the question; the instruction stays above it every time.',
        'Good instructions define the role, the limits and the shape. Example: "You are the support assistant for a courses site. Answer in Egyptian Arabic, three lines maximum, and point payment questions to /pricing. If you do not know, say you are unsure and leave room for a human."',
        'When code reads the answer, free text is a problem: sometimes a list, sometimes a sentence. The fix is structured output: ask for JSON in a defined shape, and the model returns valid JSON you can turn into a Python dict.',
        'In google-genai you set response_mime_type to application/json together with a schema that names the fields and their types. Without a schema the model can drop a field or rename it, and your code breaks.',
        'Always plan for failure: if the answer is not valid JSON, retry once, then log the error and show the user a message instead of a blank page. The model is not guaranteed, and good code handles that.',
        'Run the same question ten times. If the shape holds in all ten, you can build on it. If it drifts, describe the fields more tightly in the schema and drop optional fields.',
      ],
    },
    code: `from google import genai
from google.genai import types

client = genai.Client()

SYSTEM = "انت مساعد دعم لموقع كورسات برمجة. رد بالمصري وباختصار."

r = client.models.generate_content(
    model="gemini-3.8-flash",
    contents="عايز أعرف أسعار الخطط",
    config=types.GenerateContentConfig(
        system_instruction=SYSTEM,
        response_mime_type="application/json",
        response_json_schema={
            "type": "object",
            "properties": {
                "answer": {"type": "string"},
                "needs_human": {"type": "boolean"},
            },
            "required": ["answer", "needs_human"],
        },
    ),
)
print(r.text)   # {"answer": "...", "needs_human": false}`,
    exercise: {
      prompt: { ar: 'اكتب القيمة اللي تخلي الرد JSON.', en: 'Type the value that makes the answer JSON.' },
      code: `config=types.GenerateContentConfig(
    response_mime_type=____,
)`,
      answer: 'application/json',
    },
    quiz: {
      question: { ar: 'إيه فايدة response_json_schema؟', en: 'What does response_json_schema give you?' },
      options: {
        ar: ['بيخلي الرد أسرع', 'بيثبت شكل الرد بحقول وأنواع معروفة', 'بيشيل الحاجة للبرومبت', 'بيخلي الموديل يشتغل من غير مفتاح'],
        en: ['It makes answers faster', 'It fixes the answer shape with known fields and types', 'It removes the need for a prompt', 'It runs the model without a key'],
      },
      answer: 1,
      explain: {
        ar: 'الـ schema هي العقد بين الموديل والكود: نفس الحقول، نفس الأنواع، كل مرة.',
        en: 'The schema is the contract between model and code: same fields, same types, every time.',
      },
    },
  },
  {
    n: 4,
    title: { ar: 'الـ Embeddings: البحث بالمعنى مش بالكلمة', en: 'Embeddings: search by meaning, not words' },
    summary: {
      ar: 'تحوّل النص لأرقام، وتقيس التشابه، وتبني بحث بيلاقي المعلومة حتى لو الصيغة مختلفة.',
      en: 'Turn text into numbers, measure similarity, and build a search that finds meaning even when the wording differs.',
    },
    body: {
      ar: [
        'البحث العادي بيدور على نفس الكلمة. لو الطالب كتب "إزاي أدفع" والمقال مكتوب فيه "طرق الاشتراك"، البحث العادي مش هيلاقيه. الـ embedding بيحل ده: بيحول النص لقائمة أرقام (متجه) بتمثل المعنى.',
        'النصوص اللي معناها قريب بيبقى متجهها قريب في المساحة. فبدل ما نقارن كلمات، بنقارن مسافات. أقرب متجه لسؤال المستخدم هو أقرب مادة في المعنى.',
        'المقياس الشائع هو تشابه الجتا (cosine similarity): بيقيس الزاوية بين المتجهين. النتيجة من -1 لـ 1، والـ 1 معناه نفس الاتجاه، يعني نفس المعنى تقريبًا.',
        'الموديل المجاني للـ embeddings اسمه gemini-embedding-001 للنص. كل chunk من محتواك بتتحول لمتجه مرة واحدة وتتخزن، وسؤال المستخدم بيتحول لمتجه في كل مرة، وبعدها بنقارن.',
        'التكلفة الحقيقية هنا مش الفلوس، هي التنظيم: لو قطعت المحتوى بطريقة غلط (chunk كبير أو صغير أوي)، البحث هيرجع حتت مش مفيدة. القطعة الكويسة فكرة واحدة كاملة، حوالي 3 لـ 6 أسطر.',
        'خزّن المتجهات في ملف JSON أو في جدول في Supabase مع النص الأصلي. للبيانات الصغيرة (تحت ألف قطعة) المقارنة في بايثون سريعة كفاية، ومحتاجش قاعدة بيانات متجهات.',
      ],
      en: [
        'Normal search looks for the same word. If a student writes "how do I pay" and the article says "subscription options", keyword search misses it. Embeddings solve this: text becomes a list of numbers (a vector) that represents meaning.',
        'Texts with close meaning get close vectors. So instead of comparing words we compare distances, and the nearest vector to the question is the closest content by meaning.',
        'The common measure is cosine similarity: it measures the angle between two vectors. The score runs from -1 to 1, and 1 means the same direction, so nearly the same meaning.',
        'The free text embedding model is gemini-embedding-001. Each chunk of your content is embedded once and stored; the user question is embedded on every request, then compared.',
        'The real cost is not money, it is structure: if you cut the content badly (chunks too big or too small), retrieval returns useless pieces. A good chunk is one complete idea, about three to six lines.',
        'Store the vectors in a JSON file or a Supabase table next to the original text. For small data (under a thousand chunks) comparing in Python is fast enough, and you do not need a vector database.',
      ],
    },
    code: `import math
from google import genai

client = genai.Client()

def embed(text: str) -> list[float]:
    r = client.models.embed_content(model="gemini-embedding-001", contents=text)
    return r.embeddings[0].values

def cosine(a: list[float], b: list[float]) -> float:
    dot = sum(x * y for x, y in zip(a, b))
    na = math.sqrt(sum(x * x for x in a))
    nb = math.sqrt(sum(y * y for y in b))
    return dot / (na * nb)

print(cosine(embed("إزاي أدفع"), embed("طرق الاشتراك والدفع")))  # قريب من 1`,
    exercise: {
      prompt: { ar: 'اكتب الجزء الناقص اللي بيرجع التشابه.', en: 'Type the missing part that returns the similarity.' },
      code: `def cosine(a, b):
    dot = sum(x * y for x, y in zip(a, b))
    na = math.sqrt(sum(x * x for x in a))
    nb = math.sqrt(sum(y * y for y in b))
    return ____`,
      answer: 'dot / (na * nb)',
    },
    quiz: {
      question: { ar: 'ليه الـ embeddings أحسن من البحث بالكلمة في الأسئلة؟', en: 'Why are embeddings better than keyword search for questions?' },
      options: {
        ar: ['لأنها أسرع دايمًا', 'لأنها بتقارن المعنى مش الحروف', 'لأنها بتشتغل من غير إنترنت', 'لأنها بتترجم النص'],
        en: ['They are always faster', 'They compare meaning instead of letters', 'They work without internet', 'They translate the text'],
      },
      answer: 1,
      explain: {
        ar: 'السؤال والمقال ممكن مالهمش كلمة مشتركة، لكن معناها واحد، والمتجهات بتقربهم.',
        en: 'The question and the article may share no words yet mean the same thing, and vectors bring them together.',
      },
    },
  },
  {
    n: 5,
    title: { ar: 'بناء RAG: مساعد بيجاوب من ملفاتك', en: 'Build RAG: an assistant that answers from your files' },
    summary: {
      ar: 'تجمع التقطيع والبحث والموديل في مساعد بيجاوب من محتواك انت، وبيقول "مش موجود" لما المعلومة مش عنده.',
      en: 'Combine chunking, retrieval and the model into an assistant that answers from your own content and says "not found" when it is not there.',
    },
    body: {
      ar: [
        'RAG اختصار Retrieval Augmented Generation: بدل ما تسأل الموديل من ذاكرته، بتجيب أولًا أقرب قطع من محتواك، وبعدين تطلب منه يجاوب من القطع دي بس. ده بيقلل الاختراع بشكل كبير.',
        'الخطوات: (1) قطّع المحتوى لقطع صغيرة، (2) حوّل كل قطعة لمتجه وخزنها، (3) حوّل سؤال المستخدم لمتجه، (4) هات أعلى 3 لـ 5 قطع تشابه، (5) ابعت السؤال + القطع للموديل واطلب إجابة من القطع بس.',
        'البرومبت الحاسم هنا بسيط: "جاوب من المقاطع دي بس. لو الإجابة مش موجودة فيها اكتب: المعلومة مش موجودة، واقترح التواصل مع الدعم." من غير الجملة دي، الموديل هيكمل من عنده.',
        'متنساش تعرض المصدر: اسم الدرس أو رابط الصفحة اللي جت منها الإجابة. ده بيبني ثقة، وبيخلي المستخدم يقدر يتأكد بنفسه، ولو الإجابة غلط تقدر تعرف القطعة السبب.',
        'لما مفيش قطعة قريبة كفاية (تشابه واطي)، متبعتش للموديل أصلًا. رد على المستخدم إنك مش لاقي المعلومة. القرار ده لوحده بيرفع جودة المساعد أكتر من أي تغيير في البرومبت.',
        'الملفات المهمة تبدأ صغيرة: 20 سؤال وجواب حقيقي من دعمك، أو الدروس الأساسية. المساعد بيبقى مفيد جدًا على محتوى صغير منظم، وبيبقى مصدر إزعاج على محتوى كبير مكرر.',
      ],
      en: [
        'RAG means Retrieval Augmented Generation: instead of asking the model from memory, you first fetch the closest chunks of your own content, then ask it to answer only from those chunks. This cuts invention sharply.',
        'The steps: (1) split the content into small chunks, (2) embed each chunk and store it, (3) embed the user question, (4) take the top three to five by similarity, (5) send the question plus the chunks and ask for an answer from the chunks only.',
        'The decisive prompt line is simple: "Answer only from these excerpts. If the answer is not in them, write: this information is not available, and suggest contacting support." Without that line the model keeps going on its own.',
        'Always show the source: the lesson name or page link the answer came from. It builds trust, lets the reader check for themselves, and when an answer is wrong it tells you which chunk caused it.',
        'When no chunk is close enough (a low similarity score), do not call the model at all. Tell the user the information is not available. That single decision improves the assistant more than any prompt tweak.',
        'Start with small, important files: twenty real questions and answers from your support, or the core lessons. An assistant is very useful on a small tidy corpus and a nuisance on a large duplicated one.',
      ],
    },
    code: `def answer(question: str, chunks: list[dict], threshold: float = 0.55) -> str:
    q = embed(question)
    ranked = sorted(chunks, key=lambda c: cosine(q, c["vec"]), reverse=True)[:4]
    if not ranked or cosine(q, ranked[0]["vec"]) < threshold:
        return "المعلومة دي مش موجودة عندي. تقدر تكلم الدعم."

    context = "\\n\\n".join(f"[{c['title']}]\\n{c['text']}" for c in ranked)
    r = client.models.generate_content(
        model="gemini-3.8-flash",
        contents=f"المقاطع:\\n{context}\\n\\nالسؤال: {question}",
        config=types.GenerateContentConfig(
            system_instruction="جاوب من المقاطع بس. لو الإجابة مش فيها اكتب إنها مش موجودة.",
            temperature=0,
        ),
    )
    return r.text`,
    exercise: {
      prompt: { ar: 'اكتب الشرط اللي بيمنع الطلب للموديل لو التشابه واطي.', en: 'Type the condition that skips the model call when similarity is low.' },
      code: `if ____:
    return "المعلومة دي مش موجودة عندي."`,
      answer: 'cosine(q, ranked[0]["vec"]) < threshold',
    },
    quiz: {
      question: { ar: 'إيه أهم سطر في برومبت الـ RAG؟', en: 'What is the most important line in a RAG prompt?' },
      options: {
        ar: ['"انت خبير عالمي"', '"جاوب من المقاطع دي بس"', '"اكتب بالعربي"', '"كن مختصر"'],
        en: ['"You are a world expert"', '"Answer only from these excerpts"', '"Write in Arabic"', '"Be brief"'],
      },
      answer: 1,
      explain: {
        ar: 'من غير تقييد الإجابة بالمصادر، الموديل بيرجع لمعرفته العامة ويخترع.',
        en: 'Without limiting the answer to the sources, the model falls back on general knowledge and invents.',
      },
    },
  },
  {
    n: 6,
    title: { ar: 'تحويل النصوص لبيانات: الاستخراج والتصنيف', en: 'Turning text into data: extraction and classification' },
    summary: {
      ar: 'تاخد رسائل عملاء أو سير ذاتية أو فواتير وتحولها لجدول منظم تقدر تحلله.',
      en: 'Take customer messages, CVs or invoices and turn them into a tidy table you can analyse.',
    },
    body: {
      ar: [
        'أكتر استخدام مربح للموديل في الشغل اليومي مش الشات، هو تحويل النص الحر لبيانات. رسالة عميل فيها طلب ورقم ومشكلة، وإنت عايز صف في جدول: الاسم، النوع، الأولوية.',
        'ابدأ بالـ schema: إيه الحقول اللي هتحتاجها فعلًا؟ كل حقل زايد بيزود احتمال الغلط. خلي الحقول قليلة وواضحة، وحدد لكل حقل نوعه وقيمه المسموحة (enum) بدل نص حر.',
        'اسمح بقيمة "غير معروف". لو الموديل مجبر يختار من قايمة وهو مش لاقي، هيختار غلط بثقة. حقل ممكن يكون null أحسن من حقل كاذب.',
        'الموديل مش بيتحقق من الأنواع زي قاعدة البيانات. بعد كل استخراج، نضّف في الكود: شيل المسافات، وحّد أرقام الموبايل، تأكد إن التاريخ تاريخ فعلًا، وارفض الصفوف الناقصة بدل ما تدخلها.',
        'للتصنيف، القايمة المحددة أهم من الوصف الطويل. اكتب لكل فئة مثالين أو تلاتة من رسايل حقيقية. الموديل بيتعلم من الأمثلة أسرع بكتير من الشرح المجرد.',
        'اختبر على 30 رسالة حقيقية وعدّ بنفسك الصح والغلط. لو الدقة 80%، شوف الغلطات: غالبًا فئتين متشابهتين محتاجين دمج، أو مثال ناقص. ده أرخص من تغيير الموديل.',
      ],
      en: [
        'The most profitable use of a model in daily work is not chat, it is turning free text into data. A customer message holds a request, a number and a problem, and you want a row in a table: name, type, priority.',
        'Start from the schema: which fields do you actually need? Every extra field adds a chance of error. Keep fields few and clear, and give each one a type and a set of allowed values (an enum) instead of free text.',
        'Allow an "unknown" value. If the model is forced to pick from a list it cannot match, it picks wrong with confidence. A field that can be null beats a field that lies.',
        'The model does not enforce types the way a database does. After every extraction, clean in code: trim spaces, normalise phone numbers, check that a date is a date, and reject incomplete rows instead of loading them.',
        'For classification, a tight list beats a long description. Write two or three real message examples per category. The model learns from examples much faster than from abstract explanation.',
        'Test on thirty real messages and count right and wrong yourself. At 80% accuracy, look at the errors: usually two similar categories need merging, or an example is missing. That is cheaper than switching models.',
      ],
    },
    code: `from google.genai import types

SCHEMA = {
    "type": "object",
    "properties": {
        "intent": {"type": "string", "enum": ["شراء", "دعم", "استرجاع", "غير معروف"]},
        "phone": {"type": ["string", "null"]},
        "urgent": {"type": "boolean"},
    },
    "required": ["intent", "urgent"],
}

r = client.models.generate_content(
    model="gemini-3.8-flash",
    contents=f"رسالة العميل:\\n{message}",
    config=types.GenerateContentConfig(
        system_instruction="استخرج بيانات الرسالة. لو حقل مش موجود سيبه null.",
        response_mime_type="application/json",
        response_json_schema=SCHEMA,
        temperature=0,
    ),
)

import json
row = json.loads(r.text)
row["phone"] = (row.get("phone") or "").strip() or None   # نضّف قبل التخزين`,
    exercise: {
      prompt: { ar: 'اكتب المفتاح اللي بيحدد القيم المسموحة لحقل.', en: 'Type the key that limits a field to allowed values.' },
      code: `"intent": {"type": "string", ____: ["شراء", "دعم", "استرجاع"]}`,
      answer: 'enum',
    },
    quiz: {
      question: { ar: 'ليه نسمح بحقل "غير معروف" في التصنيف؟', en: 'Why allow an "unknown" value in classification?' },
      options: {
        ar: ['عشان الموديل يخلص أسرع', 'عشان ما نجبرهوش يختار فئة غلط بثقة', 'عشان نوفر توكنز', 'عشان الشكل يبقى أحلى'],
        en: ['So the model finishes faster', 'So it is not forced to pick a wrong category with confidence', 'To save tokens', 'To look nicer'],
      },
      answer: 1,
      explain: {
        ar: 'الإجبار على الاختيار بيحول "مش عارف" لـ "غلط بثقة"، وده أسوأ من فراغ.',
        en: 'Forcing a choice turns "I do not know" into "confidently wrong", which is worse than a blank.',
      },
    },
  },
  {
    n: 7,
    title: { ar: 'الأدوات والوكلاء: لما الموديل ينفذ', en: 'Tools and agents: when the model acts' },
    summary: {
      ar: 'تعطي الموديل دوال تنفذها إنت، وتبني حلقة آمنة بخطوات محدودة.',
      en: 'Give the model functions your code runs, and build a safe loop with a step limit.',
    },
    body: {
      ar: [
        'الموديل لوحده بيقدر يكتب، لكن مش بيقدر يعرف حالة أوردر أو يسجل طلب في قاعدة بيانات. الأدوات (tools) بتحل ده: بتوصف للموديل دوال موجودة عندك، وهو بيقولك عايز تنفذ أنهي دالة وبأي مدخلات.',
        'النقطة المهمة: الموديل مش بينفذ حاجة. هو بيرجع طلب استدعاء (function call) فيه اسم الدالة والمدخلات، والكود بتاعك هو اللي بينفذ، وبعدها بيرجع النتيجة للموديل يكمل كلامه.',
        'الحلقة اسمها agent loop: سؤال، الموديل يطلب أداة، تنفذها، ترجع النتيجة، الموديل يطلب تانية أو يجاوب. لازم يكون فيه سقف: 5 خطوات مثلًا. من غير سقف، ممكن يلف على نفسه ويستهلك الحد اليومي.',
        'الأمان أهم من الذكاء: خلي الأدوات قراءة بس في الأول (اعرف حالة الأوردر، ابحث في المقالات). أي أداة بتكتب (تلغي أوردر، تبعت رسالة، تحول فلوس) لازم تأكيد بشري قبلها، وسجل كل استدعاء.',
        'اكتب وصف الدالة بعناية، لأنه هو اللي الموديل بيقرأه عشان يقرر. "بترجع حالة الأوردر" أحسن بكتير من "أداة أوردرات". وحدد الوحدات: السعر بالجنيه، التاريخ ISO.',
        'الوكلاء بيغلطوا في نفس الأماكن: مدخلات ناقصة، أداة بترجع نص غير متوقع، وحلقة مش بتقف. اختبر كل أداة لوحدها الأول، وبعدين جرّب الحلقة على 10 أسئلة معروفة الإجابة.',
      ],
      en: [
        'A model alone can write, but it cannot know an order status or save a request to a database. Tools fix that: you describe functions you already have, and the model says which one to call and with what inputs.',
        'The key point: the model executes nothing. It returns a function call with a name and arguments, your code runs it, then you send the result back so the model can continue.',
        'The loop is called an agent loop: question, the model asks for a tool, you run it, you return the result, the model asks for another or answers. It needs a ceiling, five steps for example. Without one it can loop and burn your daily limit.',
        'Safety beats cleverness: keep tools read-only at first (check order status, search articles). Any writing tool (cancel an order, send a message, move money) needs human confirmation first, and every call should be logged.',
        'Write the function description carefully, because that is what the model reads to decide. "Returns the status of one order by id" is far better than "orders tool". State units too: price in EGP, dates in ISO.',
        'Agents fail in the same places: missing arguments, a tool returning unexpected text, and a loop that never stops. Test each tool alone first, then run the loop on ten questions whose answers you know.',
      ],
    },
    code: `def get_order_status(order_id: str) -> dict:
    """بترجع حالة أوردر واحد بالـ id: الحالة وتاريخ آخر تحديث."""
    return db.orders.find_one({"id": order_id}) or {"error": "not found"}

r = client.models.generate_content(
    model="gemini-3.8-flash",
    contents="الأوردر 1042 وصل ولا لسه؟",
    config=types.GenerateContentConfig(tools=[get_order_status]),
)

for step in range(5):                       # سقف صريح
    if not r.function_calls:
        break
    call = r.function_calls[0]
    result = get_order_status(**call.args)  # الكود بتاعك هو اللي بينفذ
    r = client.models.generate_content(
        model="gemini-3.8-flash",
        contents=[f"نتيجة الأداة: {result}"],
        config=types.GenerateContentConfig(tools=[get_order_status]),
    )
print(r.text)`,
    exercise: {
      prompt: { ar: 'اكتب الخاصية اللي بتقولك الموديل عايز ينفذ أداة.', en: 'Type the property that tells you the model wants a tool.' },
      code: `if not r.____:
    break`,
      answer: 'function_calls',
    },
    quiz: {
      question: { ar: 'مين اللي بينفذ الدالة فعلًا؟', en: 'Who actually runs the function?' },
      options: {
        ar: ['الموديل جوه جوجل', 'الكود بتاعك', 'المتصفح', 'قاعدة البيانات لوحدها'],
        en: ['The model inside Google', 'Your own code', 'The browser', 'The database on its own'],
      },
      answer: 1,
      explain: {
        ar: 'الموديل بيطلب، والكود بتاعك هو اللي بينفذ ويرجع النتيجة. عشان كده الأمان مسؤوليتك.',
        en: 'The model requests; your code executes and returns the result. That is why safety is your job.',
      },
    },
  },
  {
    n: 8,
    title: { ar: 'التقييم والتكلفة: إزاي تعرف إنه شغال', en: 'Evals and cost: knowing it actually works' },
    summary: {
      ar: 'تقيس جودة المساعد بمجموعة أسئلة ثابتة، وتحسب تكلفته قبل ما يستهلك رصيدك.',
      en: 'Measure quality with a fixed question set, and know the cost before it eats your budget.',
    },
    body: {
      ar: [
        '"بيحس إنه شغال" مش مقياس. لازم مجموعة تقييم (golden set): 20 لـ 30 سؤال حقيقي، ولكل سؤال الإجابة الصح أو على الأقل الكلمة اللي لازم تظهر في الرد. نفس المجموعة تتجرب بعد كل تعديل في البرومبت أو المحتوى.',
        'التقييم مش لازم يكون ذكي: لو المساعد بيرد على أسئلة دعم، اختبر إن الرد فيه رقم الموبايل الصح أو لينك صفحة الدفع. اختبار بسيط بيكشف 80% من المشاكل.',
        'سجّل النتيجة قبل وبعد. لو البرومبت الجديد رفع 3 أسئلة وكسر 5، فهو أسوأ، حتى لو "حسيت" إنه أحسن. الأرقام بتمنعك من الدوران في مكانك.',
        'التكلفة بتتحسب بالتوكنز: طول التعليمات + القطع اللي بتبعتها + طول الرد. فيه طرق تخفيض واضحة: قطع أقصر، إرسال 3 قطع بدل 6، وتعليمات مختصرة. وأرخص موديل للأسئلة السهلة.',
        'راوتر بسيط بيوفر كتير: لو السؤال قصير ومفهوم، ابعت للموديل الصغير؛ لو معقد، ابعت للكبير. قيس الفرق في الجودة قبل ما تعمم، مش كل الأسئلة محتاجة أقوى موديل.',
        'راقب الحدود اليومية: لو وصلت للحد، المساعد بيقف مش بيبطأ. حط تنبيه، وخطة بديلة (رسالة "جرب بعد شوية" أو تحويل للدعم) بدل شاشة فاضية.',
      ],
      en: [
        '"It feels like it works" is not a measurement. You need an eval set: twenty to thirty real questions, each with the right answer or at least the word that must appear in the reply. The same set runs after every change to the prompt or the content.',
        'The eval does not need to be clever: if the assistant answers support questions, check that the reply contains the right phone number or the payment page link. A simple check catches most problems.',
        'Record the score before and after. If the new prompt fixes three questions and breaks five, it is worse, even if it "feels" better. Numbers stop you from going in circles.',
        'Cost is counted in tokens: instruction length, the chunks you send, and the answer length. Clear savings exist: shorter chunks, three chunks instead of six, brief instructions, and the cheapest model for easy questions.',
        'A simple router saves a lot: short clear questions go to the small model, complex ones to the big one. Measure the quality difference before making it the rule; not every question needs the strongest model.',
        'Watch the daily limits: when you hit the cap the assistant stops, not slows. Set an alert and a fallback (a "try again shortly" message or a handoff to support) instead of a blank screen.',
      ],
    },
    code: `golden = [
    {"q": "إزاي أدفع؟", "must": "فودافون كاش"},
    {"q": "الخطة بلس بكام؟", "must": "150"},
    {"q": "فيه شهادة؟", "must": "شهادة"},
]

def score(assistant) -> float:
    ok = 0
    for row in golden:
        reply = assistant(row["q"])
        if row["must"] in reply:
            ok += 1
        else:
            print("فشل:", row["q"], "->", reply[:80])
    return ok / len(golden)

print(score(answer))   # 0.67 معناها 2 من 3`,
    exercise: {
      prompt: { ar: 'اكتب الجزء اللي بيحسب النسبة.', en: 'Type the part that computes the ratio.' },
      code: `ok = sum(1 for row in golden if row["must"] in assistant(row["q"]))
return ____`,
      answer: 'ok / len(golden)',
    },
    quiz: {
      question: { ar: 'ليه نثبت نفس أسئلة التقييم قبل أي تعديل؟', en: 'Why keep the same eval questions before any change?' },
      options: {
        ar: ['عشان نوفر فلوس', 'عشان نقدر نقارن النتيجة قبل وبعد', 'عشان الموديل يحفظها', 'عشان المستخدمين يشوفوها'],
        en: ['To save money', 'So you can compare the score before and after', 'So the model memorises them', 'So users can see them'],
      },
      answer: 1,
      explain: {
        ar: 'المقارنة محتاجة نفس المقياس. تغيير الأسئلة كل مرة بيخلي النتيجة بلا معنى.',
        en: 'Comparison needs the same measure. Changing the questions each time makes the score meaningless.',
      },
    },
  },
  {
    n: 9,
    title: { ar: 'المشروع النهائي: مساعد دعم لموقعك', en: 'Final project: a support assistant for your site' },
    summary: {
      ar: 'تجمع كل حاجة في مساعد واحد لموقع 3mararaby، وتنشره مجانًا، وتحدد خطة الإطلاق.',
      en: 'Put it all together into one assistant for the 3mararaby site, ship it for free, and plan the launch.',
    },
    body: {
      ar: [
        'المشروع: مساعد دعم بالعربي على موقعك بيجاوب من محتوى الموقع (الدروس، صفحة الخطط، الأسئلة الشائعة)، وبيعرف يحوّل للدعم البشري لما يحتاج.',
        'المحتوى: ابدأ بالـ 10 صفحات الأهم. حوّل كل صفحة لقطع، خزن المتجهات في Supabase (عمود vector أو jsonb للنص والمتجه)، وابني دالة بحث واحدة. مفيش حاجة أغلى من كده.',
        'الواجهة: صندوق رسالة تحت الصفحة + مسار API في Next.js. المفتاح في متغير بيئة على Vercel (Settings ← Environment Variables)، ومينفعش يظهر في كود المتصفح أبدًا.',
        'السلوك: رد قصير، مصدر مذكور، وسؤال متابعة واحد. لو المعلومة مش موجودة، زرار "كلم الدعم على واتساب". ده بيخلي المساعد يقلل شغل الدعم بدل ما يزوده.',
        'الخصوصية: متسجلش أرقام موبايل أو إيميلات في اللوجز، وقلل اللي بتبعته للموديل. اكتب للمستخدم إنه بيتكلم مع مساعد آلي، وإن المحادثة ممكن تتراجع لتحسين الخدمة. ده مطلب قانوني في مواقع كتير ومهم للثقة.',
        'الإطلاق: جربه إنت على 20 سؤال حقيقي، بعدين اعرضه على 10 طلاب، وبعدين انشره. جهز خطة للحد اليومي: لو خلص، المساعد بيقول "جرب بعد شوية" وبيحول للدعم. وأخيرًا: سجل كل تغيير في البرومبت مع نتيجة التقييم، عشان تعرف ليه الشكل الحالي هو الأحسن.',
      ],
      en: [
        'The project: an Arabic support assistant on your site that answers from the site content (lessons, plans page, FAQ) and knows when to hand off to a human.',
        'Content: start with the ten most important pages. Split each page into chunks, store the vectors in Supabase (a vector column, or jsonb holding text and vector), and build one search function. Nothing needs to cost more than that.',
        'Interface: a message box under the page plus an API route in Next.js. Keep the key in a Vercel environment variable (Settings, then Environment Variables); it must never appear in browser code.',
        'Behaviour: a short answer, the source named, and one follow-up question. When the information is missing, a "talk to support on WhatsApp" button. That makes the assistant reduce support work instead of adding to it.',
        'Privacy: do not log phone numbers or emails, and send the model as little as possible. Tell the user they are talking to an automated assistant and that the conversation may be reviewed to improve the service. Many sites are required to say this, and it builds trust.',
        'Launch: test it yourself on twenty real questions, then show it to ten students, then publish. Prepare for the daily cap: when it runs out the assistant says "try again shortly" and hands off to support. Finally, log every prompt change with its eval score so you know why the current version is the best one.',
      ],
    },
    code: `# app/api/ask/route.ts  (Next.js, على Vercel)
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function POST(req: Request) {
  const { question } = await req.json();
  const chunks = await search(question);            // من Supabase
  if (chunks.length === 0) {
    return Response.json({ answer: "المعلومة دي مش موجودة. كلم الدعم على واتساب." });
  }
  const r = await ai.models.generateContent({
    model: "gemini-3.8-flash",
    contents: \`المقاطع: \${chunks.map((c) => c.text).join("\\n---\\n")}\\n\\nالسؤال: \${question}\`,
    config: { systemInstruction: SYSTEM, temperature: 0 },
  });
  return Response.json({ answer: r.text, sources: chunks.map((c) => c.title) });
}`,
    exercise: {
      prompt: { ar: 'اكتب اسم الحقل اللي بيحدد قواعد المساعد الثابتة.', en: 'Type the field that holds the assistant fixed rules.' },
      code: `config: { ____: SYSTEM, temperature: 0 }`,
      answer: 'systemInstruction',
    },
    quiz: {
      question: { ar: 'إيه أول خطوة قبل ما تنشر المساعد للناس؟', en: 'What comes first before publishing the assistant?' },
      options: {
        ar: ['تشغله على كل الصفحات', 'تجربه على أسئلة حقيقية ومجموعة تقييم', 'تزود عدد الموديلات', 'تشتري دومين'],
        en: ['Turn it on for every page', 'Test it on real questions with an eval set', 'Add more models', 'Buy a domain'],
      },
      answer: 1,
      explain: {
        ar: 'النشر من غير تقييم معناه إن أول 50 مستخدم هما اللي بيكتشفوا الغلط.',
        en: 'Shipping without an eval means your first fifty users discover the errors for you.',
      },
    },
  },
];

'use client';
import { useLang } from '@/lib/i18n';

export default function Privacy() {
  const { lang } = useLang();
  const ar = lang === 'ar';
  const updated = ar ? 'آخر تحديث: 7 ديسمبر 2026' : 'Last updated: 7 December 2026';

  const arSections: [string, string[]][] = [
    [
      'مين إحنا',
      [
        '3mararaby موقع عربي لتعليم البرمجة والذكاء الاصطناعي، وله تطبيق أندرويد بيعرض نفس المحتوى. الصفحة دي بتشرح إيه البيانات اللي بنجمعها، وليه، وإزاي تقدر تتحكم فيها.',
      ],
    ],
    [
      'البيانات اللي بنجمعها',
      [
        'حسابك: البريد الإلكتروني وكلمة المرور اللي بتسجّل بيهم. كلمة المرور بتتخزن مشفّرة عندنا في Supabase، وإحنا مش بنشوفها.',
        'تقدمك: الدروس اللي خلصتها، نتايج التمارين والاختبارات، والشهادات اللي طلعتها (بما فيها رقم التحقق وتاريخ الإتمام).',
        'الدفع: لو اشتركت في خطة مدفوعة عن طريق فودافون كاش، بنسجّل رقم عملية التحويل ورقم الموبايل اللي كتبته في صفحة الدفع، عشان نراجع التحويل ونفعّل الخطة. إحنا مش بنجمع أرقام كروت بنكية ولا بيانات حساب بنكي على الموقع.',
        'بيانات تقنية: نوع الجهاز والمتصفح، والصفحات اللي بتزورها على الموقع، بشكل مجمّع عشان نعرف نصلّح ونحسّن.',
      ],
    ],
    [
      'مفيش تتبّع إعلاني',
      [
        'الموقع والتطبيق مفيهمش إعلانات، ومفيهمش أدوات تتبّع إعلانية زي بكسل فيسبوك أو Google Ads، ومش بنبيع بياناتك ولا بنشاركها مع معلنين.',
        'بنستخدم تخزين محلي في المتصفح (local storage) لحاجات بسيطة: إنك مسجّل دخول، ولغتك المفضلة (عربي أو إنجليزي). مش بنستخدمه للتتبّع.',
      ],
    ],
    [
      'مين بيشوف بياناتك',
      [
        'إحنا فقط، ولغرض تشغيل الموقع. بنستخدم خدمات استضافة وقواعد بيانات (Vercel وSupabase) وبيتعاملوا مع البيانات كمزوّدين خدمة فقط.',
        'بنكشف البيانات لو القانون طلبها، أو لو ده لازم لحماية الموقع ومستخدميه.',
      ],
    ],
    [
      'مدة الاحتفاظ',
      [
        'بنحتفظ ببيانات حسابك وتقدمك طول ما الحساب موجود. لو طلبت حذف الحساب، بنمسح بياناتك كلها بما فيها الشهادات، ومش بنقدر نرجّعها.',
      ],
    ],
    [
      'حقوقك',
      [
        'تقدر تطلب في أي وقت نسخة من بياناتك، أو تصحيحها، أو حذف حسابك بالكامل. ابعت لنا على oaraby854@gmail.com وإحنا بنرد وننفّذ.',
      ],
    ],
    [
      'الأطفال',
      [
        'الموقع مش موجّه لأطفال أقل من 13 سنة، ومش بنجمع بياناتهم عن قصد.',
      ],
    ],
    [
      'تغييرات على السياسة',
      [
        'لو غيّرنا حاجة مهمة في السياسة دي، هنكتب التاريخ الجديد فوق، وهنبلّغ المسجّلين على بريدهم الإلكتروني لو التغيير بيأثر على بياناتهم.',
      ],
    ],
    [
      'التواصل',
      [
        'أي سؤال عن الخصوصية: oaraby854@gmail.com',
      ],
    ],
  ];

  const enSections: [string, string[]][] = [
    [
      'Who we are',
      [
        '3mararaby is an Arabic-first site for learning programming and AI, with an Android app that shows the same content. This page explains what we collect, why, and how you can control it.',
      ],
    ],
    [
      'What we collect',
      [
        'Your account: the email address and password you sign up with. Passwords are stored hashed in Supabase; we never see them.',
        'Your progress: lessons completed, exercise and quiz results, and the certificates you earn (including the verification ID and completion date).',
        'Payments: if you subscribe to a paid plan through Vodafone Cash, we store the transfer reference number and the phone number you enter at checkout, so we can check the transfer and activate the plan. We do not collect bank card numbers or bank account details on the site.',
        'Technical data: device and browser type, and the pages you visit, in aggregate, so we can fix and improve things.',
      ],
    ],
    [
      'No ad tracking',
      [
        'The site and the app carry no ads and no advertising trackers such as the Facebook pixel or Google Ads. We do not sell your data or share it with advertisers.',
        'We use browser local storage for two simple things: keeping you signed in, and remembering your language (Arabic or English). Not for tracking.',
      ],
    ],
    [
      'Who can see your data',
      [
        'Only we do, and only to run the site. We use hosting and database providers (Vercel and Supabase), which handle the data purely as service providers.',
        'We disclose data if the law requires it, or where necessary to protect the site and its users.',
      ],
    ],
    [
      'How long we keep it',
      [
        'We keep your account and progress for as long as the account exists. If you ask us to delete your account, we delete all of it, including certificates, and it cannot be restored.',
      ],
    ],
    [
      'Your rights',
      [
        'You can ask at any time for a copy of your data, a correction, or full deletion of your account. Write to oaraby854@gmail.com and we will respond and act.',
      ],
    ],
    [
      'Children',
      [
        'The site is not aimed at children under 13, and we do not knowingly collect their data.',
      ],
    ],
    [
      'Changes to this policy',
      [
        'If something material changes, we update the date above and email registered users when the change affects their data.',
      ],
    ],
    [
      'Contact',
      [
        'Any privacy question: oaraby854@gmail.com',
      ],
    ],
  ];

  const sections = ar ? arSections : enSections;

  return (
    <>
      <h1>{ar ? 'سياسة الخصوصية' : 'Privacy Policy'}</h1>
      <p className="lead">
        {ar
          ? 'إيه البيانات اللي بنجمعها في 3mararaby، وليه، وإزاي تتحكم فيها.'
          : 'What 3mararaby collects, why, and how you control it.'}
      </p>
      <p className="small">{updated}</p>

      {sections.map(([title, paragraphs]) => (
        <section key={title} style={{ marginTop: 26 }}>
          <h2>{title}</h2>
          {paragraphs.map((p, i) => (
            <p key={i} style={{ marginTop: 8, lineHeight: 1.9 }}>
              {p}
            </p>
          ))}
        </section>
      ))}

      <p className="small" style={{ marginTop: 30 }}>
        {ar ? 'الصفحة دي متاحة بالعربي والإنجليزي: بدّل اللغة من فوق.' : 'This page is available in Arabic and English: switch the language above.'}
      </p>
    </>
  );
}

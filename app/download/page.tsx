'use client';
import Link from 'next/link';
import { useLang } from '@/lib/i18n';

const APK = '/download/3mararaby-1.0.0.apk';
const SHA256 = '56021190174bfc0a9f0b61bf9c4fc582028cb76f38ffdf07b5e14b7b05a11d70';

export default function Download() {
  const { lang } = useLang();
  const ar = lang === 'ar';

  const steps: [string, string][] = ar
    ? [
        ['نزّل الملف', 'دوس على الزرار اللي فوق، الملف هيتحمّل على تليفونك على طول.'],
        ['اسمح بالتثبيت', 'أول مرة أندرويد هيقولك إن الملف من مصدر غير معروف. دوس «الإعدادات»، فعّل «السماح من هذا المصدر»، وارجع دوس «تثبيت».'],
        ['افتح التطبيق', 'هتلاقي أيقونة 3mararaby على الشاشة الرئيسية. سجّل دخول بنفس حسابك، وتقدمك وشهاداتك زي ما هي.'],
      ]
    : [
        ['Download the file', 'Tap the button above and the file saves straight to your phone.'],
        ['Allow the install', 'The first time, Android says the file is from an unknown source. Tap Settings, turn on "Allow from this source", then go back and tap Install.'],
        ['Open the app', 'The 3mararaby icon appears on your home screen. Sign in with the same account and your progress and certificates are all there.'],
      ];

  return (
    <>
      <h1>{ar ? 'تطبيق 3mararaby للأندرويد' : '3mararaby for Android'}</h1>
      <p className="lead">
        {ar
          ? 'نفس الكورسات والشهادات، جوه تطبيق على موبايلك، بيفتح على طول من غير شريط متصفح.'
          : 'The same courses and certificates, in an app on your phone that opens straight up with no browser bar.'}
      </p>

      <div className="band" style={{ marginTop: 24 }}>
        <h2>{ar ? 'حمّل التطبيق' : 'Get the app'}</h2>
        <p>{ar ? 'مجاني بالكامل، ومن غير أي متجر.' : 'Completely free, no store needed.'}</p>
        <a className="btn light lg" href={APK} download style={{ marginTop: 10 }}>
          {ar ? 'تحميل التطبيق (APK)' : 'Download the app (APK)'}
        </a>
        <p className="small" style={{ marginTop: 14, opacity: 0.85 }}>
          {ar ? 'الإصدار 1.0.0 · أندرويد 6.0 وأحدث · 150 كيلوبايت' : 'Version 1.0.0 · Android 6.0 and newer · 150 KB'}
        </p>
      </div>

      <h2 style={{ marginTop: 32 }}>{ar ? 'طريقة التثبيت' : 'How to install'}</h2>
      <div className="steps">
        {steps.map(([title, body], i) => (
          <div className="step" key={title}>
            <div className="num">{i + 1}</div>
            <h3 style={{ marginTop: 0 }}>{title}</h3>
            <p>{body}</p>
          </div>
        ))}
      </div>

      <div className="callout" style={{ marginTop: 24 }}>
        {ar
          ? 'التطبيق لسه مش على Google Play. التحميل من هنا مجاني ومن غير أي متجر، والملف موقّع بشهادة التطبيق بتاعتنا.'
          : 'The app is not on Google Play yet. Downloading here is free and needs no store, and the file is signed with our own app certificate.'}
      </div>

      <div className="meta-line" style={{ marginTop: 18 }}>
        <div>{ar ? 'بصمة الملف (SHA-256):' : 'File fingerprint (SHA-256):'}</div>
        <code style={{ direction: 'ltr', display: 'block', textAlign: 'left', wordBreak: 'break-all', fontSize: 12, marginTop: 4 }}>{SHA256}</code>
      </div>

      <p style={{ marginTop: 20 }}>
        {ar
          ? 'معاك آيفون؟ افتح الموقع من سفاري، دوس مشاركة، واختار «إضافة إلى الشاشة الرئيسية».'
          : 'On an iPhone? Open the site in Safari, tap Share, and choose "Add to Home Screen".'}
      </p>

      <p>
        <Link className="btn" href="/">
          {ar ? 'افتح الموقع في المتصفح' : 'Open the site in the browser'}
        </Link>
      </p>
    </>
  );
}

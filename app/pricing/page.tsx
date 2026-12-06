'use client';
import Link from 'next/link';
import { useLang } from '@/lib/i18n';

// [ar, en, comingSoon?]
type F = [string, string, boolean?];
type P = { ar: string; en: string; price: [string, string]; f: F[]; hl?: boolean; cta: [string, string]; href?: string };
const plans: P[] = [
  { ar: 'مجاني', en: 'Free', price: ['0 جنيه', 'Free'], cta: ['ابدأ مجانا', 'Start free'], href: '/courses', f: [['كل كورسات البرمجة', 'All programming courses'], ['كورس الذكاء الاصطناعي الأساسي', 'The AI basics course'], ['شهادة إتمام برقم تحقق', 'Certificate with verification ID']] },
  { ar: 'بلس', en: 'Plus', hl: true, price: ['150 جنيه / شهر', '150 EGP / month'], cta: ['اشترك', 'Subscribe'], href: '/checkout?plan=plus', f: [['مسار الذكاء الاصطناعي التطبيقي (9 دروس)', 'The Applied AI track (9 lessons)'], ['مشاريع بمراجعة وملاحظات مكتوبة', 'Reviewed projects with written feedback'], ['دروس جديدة أولا', 'New lessons first', true]] },
  { ar: 'برو', en: 'Pro', price: ['200 جنيه / شهر', '200 EGP / month'], cta: ['اشترك', 'Subscribe'], href: '/checkout?plan=pro', f: [['كل ما في بلس', 'Everything in Plus'], ['جلسات مباشرة', 'Live sessions', true], ['شهادات بشعار مخصص', 'Branded certificates']] },
];

export default function Pricing() {
  const { lang } = useLang();
  const ar = lang === 'ar';
  return (
    <>
      <h1>{ar ? 'الخطط' : 'Plans'}</h1>
      <p className="lead">{ar ? 'التعلم الأساسي مجاني. الخطط المدفوعة اختيارية والدفع بتحويل فودافون كاش.' : 'Core learning is free. Paid plans are optional and you pay by Vodafone Cash.'}</p>
      <div className="callout">
        {ar
          ? 'المحتوى المدفوع شغال دلوقتي: مسار «الذكاء الاصطناعي التطبيقي» (9 دروس) مفتوح لأعضاء بلس وبرو، والمشاريع اللي تبعتها بتتراجع وترجعلك بملاحظات مكتوبة، وأعضاء برو بيقدروا يحطوا شعارهم على الشهادة. الجلسات المباشرة لسه جاية قريب.'
          : 'Paid content is live now: the Applied AI track (9 lessons) is open to Plus and Pro members, the projects you send come back with written feedback, and Pro members can put their own brand on the certificate. Live sessions are still coming.'}
        <p>{ar ? 'حوّل المبلغ على فودافون كاش للرقم 01033542875، وبعد التحويل اكتب رقم العملية ورقم الموبايل اللي حوّلت منه في صفحة الاشتراك. بنراجع التحويل ونفعّل الخطة.' : 'Send the amount by Vodafone Cash to 01033542875, then enter the transaction reference and the phone you sent from on the checkout page. We review the transfer and activate the plan.'}</p>
      </div>
      <div className="plans">
        {plans.map((p) => (
          <div key={p.en} className={p.hl ? 'plan hl' : 'plan'}>
            <h3>{ar ? p.ar : p.en}</h3>
            <div className="price">{ar ? p.price[0] : p.price[1]}</div>
            <ul>{p.f.map((x) => <li key={x[1]}>{ar ? x[0] : x[1]}{x[2] ? <span className="tag soon" style={{ display: 'inline-block', marginInlineStart: 8 }}>{ar ? 'قريبًا' : 'soon'}</span> : null}</li>)}</ul>
            {p.href ? <Link className="btn primary" href={p.href}>{ar ? p.cta[0] : p.cta[1]}</Link> : <button type="button" className="btn" disabled>{ar ? p.cta[0] : p.cta[1]}</button>}
          </div>
        ))}
      </div>
    </>
  );
}

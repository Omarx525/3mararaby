'use client';
import Link from 'next/link';
import { useLang } from '@/lib/i18n';
import { useAuth } from '@/lib/auth';

// The step after a free course. Deliberately in the course's own voice and never
// in front of the next free lesson.
export default function NextStep() {
  const { lang } = useLang();
  const { plan, planReady } = useAuth();
  const ar = lang === 'ar';
  if (!planReady) return null;
  const hasPlan = Boolean(plan);
  return (
    <section>
      <h2>{ar ? 'الخطوة اللي بعدها' : 'The next step'}</h2>
      <p>
        {ar
          ? 'مسار الذكاء الاصطناعي التطبيقي: 9 دروس عملية على موديلات حقيقية، وفيه مشروع بتبعته ويرجعلك عليه ملاحظات مكتوبة، وشهادة باسم المسار.'
          : 'The Applied AI track: 9 hands-on lessons on real models, a project you send in and get written feedback on, and a certificate for the track.'}
      </p>
      {hasPlan ? (
        <p><Link className="btn primary" href="/courses/ai-advanced">{ar ? 'افتح المسار' : 'Open the track'}</Link></p>
      ) : (
        <>
          <p className="muted small">
            {ar
              ? 'المسار جزء من بلس بـ150 جنيه في الشهر. كل الكورسات المجانية فاضلة مجانية زي ما هي.'
              : 'The track is part of Plus at 150 EGP a month. Every free course stays free.'}
          </p>
          <p style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <Link className="btn primary" href="/courses/ai-advanced">{ar ? 'شوف المسار' : 'See the track'}</Link>
            <Link className="btn" href="/pricing">{ar ? 'شوف الخطط' : 'See plans'}</Link>
          </p>
        </>
      )}
    </section>
  );
}

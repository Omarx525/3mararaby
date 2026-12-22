'use client';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { getCourse } from '@/lib/courses';
import { useLang } from '@/lib/i18n';
import { useAuth } from '@/lib/auth';
import { supabase } from '@/lib/supabase';
import NextStep from '@/components/NextStep';

export default function CoursePage() {
  const { id } = useParams<{ id: string }>();
  const c = getCourse(id);
  const { t, lang } = useLang();
  const { user, progress, plan, planReady } = useAuth();
  const ar = lang === 'ar';
  const [hasCert, setHasCert] = useState(false);
  useEffect(() => {
    if (!user || !c) return;
    supabase().from('certificates').select('code').eq('course_id', c.id).maybeSingle().then(({ data }) => setHasCert(Boolean(data)));
  }, [user, c]);
  if (!c) return <p>404</p>;
  const done = progress[c.id] || [];
  const full = done.length >= c.lessons.length;
  const paid = c.tier === 'plus';
  const pending = paid && !planReady;   // do not flash the outline as clickable before the plan loads
  const locked = paid && planReady && !plan;
  return (
    <>
      <p className="muted small">{t(c.kind)}{paid ? ` · ${ar ? 'مسار مدفوع (بلس أو برو)' : 'Paid track (Plus or Pro)'}` : ''}</p>
      <h1>{ar ? c.ar : c.en}</h1>
      <p>{ar ? c.descAr : c.descEn}</p>
      {locked ? (
        <div className="callout warn">
          <strong>{ar ? 'المسار ده ضمن بلس وبرو.' : 'This track is part of Plus and Pro.'}</strong><br />
          {ar ? 'كل الكورسات اللي كانت مجانية فضلت مجانية زي ما هي. المسار المتقدم ده محتوى جديد مخصوص للأعضاء، وتقدر تشوف عناوين الدروس تحت.' : 'Every course that was free is still free. This advanced track is new member-only material; the lesson titles below are visible to everyone.'}
          <p><Link className="btn primary" href="/pricing">{ar ? 'شوف الخطط' : 'See plans'}</Link></p>
        </div>
      ) : (
        <div className="bar" aria-hidden="true"><div style={{ width: `${(100 * done.length) / c.lessons.length}%` }} /></div>
      )}
      <p className="muted small">{locked ? (ar ? `${c.lessons.length} دروس · ${c.hours} ساعات` : `${c.lessons.length} lessons · ${c.hours} hours`) : `${t('progress')}: ${done.length}/${c.lessons.length} · ${c.hours} ${t('hours')}`}</p>
      {!user && !paid && <div className="callout warn">{t('signInToSave')} <Link href="/login">{t('login')}</Link></div>}
      <h2>{t('lessons')}</h2>
      {c.lessons.map((l, n) => pending ? (
        <div key={n} className="row"><span>{`${n + 1}. ${l[ar ? 0 : 1]}`}</span></div>
      ) : locked ? (
        <div key={n} className="row" style={{ opacity: 0.75 }}>
          <span>{`${n + 1}. ${l[ar ? 0 : 1]}`}</span>
          <span className="tag soon">{ar ? 'لأعضاء بلس' : 'Plus'}</span>
        </div>
      ) : (
        <Link key={n} href={`/courses/${c.id}/${n + 1}`} className="row">
          <span>{`${n + 1}. ${l[ar ? 0 : 1]}`}</span>
          {done.includes(n) && <span className="chip" style={{ background: 'var(--teal)', color: '#fff' }}>✓ {t('done')}</span>}
        </Link>
      ))}
      {full && !locked && <p><Link className="btn primary" href={`/certificate/${c.id}`}>{hasCert ? t('certTitle') : t('getCert')}</Link></p>}
      {!paid && <NextStep />}
      {paid && (
        <p className="muted small">
          {ar ? 'المحتوى ده مكتوب ومتجرب على موديلات مجانية، وكل درس فيه تمرين واختبار زي باقي الموقع.' : 'This content is written and tested against free models, and every lesson has an exercise and a quiz like the rest of the site.'}
        </p>
      )}
    </>
  );
}

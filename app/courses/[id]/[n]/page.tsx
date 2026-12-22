'use client';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { getCourse } from '@/lib/courses';
import { lessonsByCourse, exercises } from '@/lib/lessons';
import { useLang } from '@/lib/i18n';
import { useAuth } from '@/lib/auth';
import { supabase } from '@/lib/supabase';
import NextStep from '@/components/NextStep';

// Lesson bodies for paid tracks are stored in Supabase (public.paid_lessons) and the
// database only returns them to an account with an active plan.
type Paid = {
  body: { ar: string[]; en: string[] };
  code: string;
  exercise: { prompt: { ar: string; en: string }; code: string; answer: string };
  quiz: { question: { ar: string; en: string }; options: { ar: string[]; en: string[] }; answer: number; explain: { ar: string; en: string } };
};

export default function LessonPage() {
  const { id, n: nStr } = useParams<{ id: string; n: string }>();
  const c = getCourse(id);
  const n = Number(nStr) - 1;
  const { t, lang } = useLang();
  const { user, progress, plan, planReady, markDone } = useAuth();
  const ar = lang === 'ar';
  const paid = c?.tier === 'plus';
  const [paidRow, setPaidRow] = useState<Paid | null>(null);
  const [paidError, setPaidError] = useState(false);

  useEffect(() => {
    if (!paid || !c || !user || !plan) { setPaidRow(null); setPaidError(false); return; }
    let alive = true;
    supabase().from('paid_lessons').select('content').eq('course_id', c.id).eq('lesson_index', n).maybeSingle()
      .then(({ data, error }) => {
        if (!alive) return;
        if (error || !data) { setPaidError(true); return; }
        setPaidError(false);
        setPaidRow(data.content as Paid);
      });
    return () => { alive = false; };
  }, [paid, c, user, plan, n]);

  const [sel, setSel] = useState<number | null>(null);
  const [quizChecked, setQuizChecked] = useState(false);
  const [exVal, setExVal] = useState('');
  const [exOk, setExOk] = useState<boolean | null>(null);

  if (!c) return <p>404</p>;

  const L = paid ? undefined : lessonsByCourse[c.id]?.[n];
  if (!paid && !L) return <p>404</p>;

  const locked = paid && planReady && (!user || !plan);
  if (paid && !planReady) return <p>...</p>;
  if (locked) {
    return (
      <>
        <p className="muted small">{ar ? c.ar : c.en} · {n + 1}/{c.lessons.length}</p>
        <h1>{c.lessons[n]?.[ar ? 0 : 1]}</h1>
        <div className="callout warn">
          <strong>{ar ? 'الدرس ده لأعضاء بلس وبرو.' : 'This lesson is for Plus and Pro members.'}</strong><br />
          {ar ? 'لو خطتك مفعلة سجّل دخول بالحساب اللي عليه الخطة. لو لسه، شوف الخطط واشترك، والمسارات المجانية كلها فاضلة زي ما هي.' : 'If your plan is active, sign in with that account. If not, see the plans; every free course stays free.'}
          <p><Link className="btn primary" href="/pricing">{ar ? 'شوف الخطط' : 'See plans'}</Link> <Link className="btn" href={`/courses/${c.id}`}>{ar ? 'رجوع للكورس' : 'Back to the course'}</Link></p>
        </div>
      </>
    );
  }
  if (paid && paidError) return <div className="callout warn">{ar ? 'محتوى الدرس مش متاح دلوقتي. جرب تحدّث الصفحة.' : 'The lesson content is not available right now. Try reloading.'}</div>;
  if (paid && !paidRow) return <p>...</p>;

  const view = paid && paidRow
    ? {
        paragraphs: ar ? paidRow.body.ar : paidRow.body.en,
        code: paidRow.code,
        exercise: { prompt: ar ? paidRow.exercise.prompt.ar : paidRow.exercise.prompt.en, code: paidRow.exercise.code, answer: paidRow.exercise.answer },
        quiz: { question: ar ? paidRow.quiz.question.ar : paidRow.quiz.question.en, options: ar ? paidRow.quiz.options.ar : paidRow.quiz.options.en, answer: paidRow.quiz.answer, explain: ar ? paidRow.quiz.explain.ar : paidRow.quiz.explain.en },
      }
    : {
        paragraphs: ar ? L!.ar : L!.en,
        code: L!.code,
        exercise: exercises[c.id]?.[n] ? { prompt: ar ? exercises[c.id][n].ar : exercises[c.id][n].en, code: exercises[c.id][n].code, answer: exercises[c.id][n].answer } : undefined,
        quiz: { question: ar ? L!.q.ar : L!.q.en, options: L!.q.options, answer: L!.q.answer, explain: '' },
      };

  const E = view.exercise;
  const right = sel === view.quiz.answer;
  const isDone = (progress[c.id] || []).includes(n);

  return (
    <>
      <p className="muted small">{`${ar ? c.ar : c.en} · ${n + 1}/${c.lessons.length}`}</p>
      <h1>{c.lessons[n][ar ? 0 : 1]}</h1>
      {view.paragraphs.map((p) => <p key={p}>{p}</p>)}
      <pre className="code"><code>{view.code}</code></pre>

      {E && (
        <section>
          <h2>{t('tryIt')}</h2>
          <p>{E.prompt}</p>
          <pre className="code"><code>{E.code}</code></pre>
          <label htmlFor="ex">{t('fillIn')}</label>
          <input id="ex" type="text" dir="ltr" value={exVal} onChange={(e) => { setExVal(e.target.value); setExOk(null); }} />
          <p><button type="button" className="btn primary" disabled={!exVal.trim()} onClick={() => setExOk(exVal.trim() === E.answer)}>{t('run')}</button></p>
          {exOk === true && <div className="callout">{t('correct')}</div>}
          {exOk === false && <div className="callout warn">{t('notYet')}</div>}
        </section>
      )}

      <section>
        <h2>{t('quiz')}</h2>
        <p><strong>{view.quiz.question}</strong></p>
        <div className="choices">
          {view.quiz.options.map((o, k) => (
            <button key={k} type="button" className={sel === k ? 'btn on' : 'btn'} onClick={() => { setSel(k); setQuizChecked(false); }}>{o}</button>
          ))}
        </div>
        <button type="button" className="btn primary" disabled={sel === null} onClick={() => { setQuizChecked(true); if (right) markDone(c.id, n); }}>{t('check')}</button>
        {quizChecked && (right ? <div className="callout">{user ? t('quizOk') : t('correct')}{view.quiz.explain ? <><br />{view.quiz.explain}</> : null}</div> : <div className="callout warn">{t('quizNo')}</div>)}
        {!user && <div className="callout warn">{t('signInToSave')} <Link href={`/login?next=${encodeURIComponent(`/courses/${c.id}/${n + 1}`)}`}>{t('login')}</Link></div>}
        {isDone && !quizChecked && <p className="muted">✓ {t('done')}</p>}
      </section>

      <p style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        {n > 0 && <Link className="btn" href={`/courses/${c.id}/${n}`}>{t('prev')}</Link>}
        {n < c.lessons.length - 1 && <Link className="btn" href={`/courses/${c.id}/${n + 2}`}>{t('next')}</Link>}
        <Link className="btn" href={`/courses/${c.id}`}>{ar ? c.ar : c.en}</Link>
      </p>

      {!paid && n === c.lessons.length - 1 && <NextStep />}
    </>
  );
}

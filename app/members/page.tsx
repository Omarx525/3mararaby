'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useAuth } from '@/lib/auth';
import { useLang } from '@/lib/i18n';
import { supabase } from '@/lib/supabase';
import { courses } from '@/lib/courses';

type Project = { id: string; title: string; url: string; notes: string | null; status: string; feedback: string | null; created_at: string };

export default function Members() {
  const { user, ready, plan, planReady, progress } = useAuth();
  const { lang } = useLang();
  const ar = lang === 'ar';
  const [list, setList] = useState<Project[]>([]);
  const [title, setTitle] = useState('');
  const [url, setUrl] = useState('');
  const [notes, setNotes] = useState('');
  const [course, setCourse] = useState('ai-advanced');
  const [msg, setMsg] = useState('');
  const [busy, setBusy] = useState(false);

  const load = () => supabase().from('project_submissions').select('id, title, url, notes, status, feedback, created_at').order('created_at', { ascending: false }).then(({ data }) => setList((data as Project[]) || []));
  useEffect(() => { if (user) load(); }, [user]);

  if (!ready || (user && !planReady)) return <p>...</p>;
  if (!user) return <div className="callout warn">{ar ? 'سجّل دخول الأول.' : 'Sign in first.'} <Link href="/login">{ar ? 'دخول' : 'Sign in'}</Link></div>;
  if (!plan) return (<><h1>{ar ? 'المحتوى المدفوع' : 'Paid content'}</h1><div className="callout warn">{ar ? 'الخطة مش مفعّلة على حسابك.' : 'No paid plan is active on your account.'} <Link href="/pricing">{ar ? 'شوف الخطط' : 'See plans'}</Link></div></>);

  const track = courses.find((c) => c.tier === 'plus')!;
  const done = (progress[track.id] || []).length;
  const pro = plan === 'pro';

  const submit = async () => {
    setBusy(true); setMsg('');
    const { error } = await supabase().from('project_submissions').insert({
      user_id: user.id,
      course_id: course === 'other' ? null : course,
      title: title.trim(),
      url: url.trim(),
      notes: notes.trim() || null,
    });
    setBusy(false);
    if (error) { setMsg(ar ? 'ماتبعتش. اتأكد إن اللينك كامل (بيبدأ بـ https) والاسم 3 حروف على الأقل.' : 'Not sent. Check that the link is complete (starts with https) and the name is at least 3 characters.'); return; }
    setTitle(''); setUrl(''); setNotes('');
    setMsg(ar ? 'وصل. هنراجعه ونكتبلك ملاحظات هنا.' : 'Sent. We will review it and write feedback here.');
    load();
  };

  return (
    <>
      <span className="pill">{pro ? 'Pro' : 'Plus'}</span>
      <h1>{ar ? 'محتوى الأعضاء' : 'Members content'}</h1>
      <p className="muted">{ar ? 'خطتك مفعّلة. اللي تحت ده اللي بيفتح دلوقتي فعلًا، وأي حاجة لسه مش جاهزة مكتوب عليها قريبًا.' : 'Your plan is active. Below is what actually opens today; anything not ready yet is marked coming soon.'}</p>

      <h2>{ar ? 'المسار المتقدم' : 'The advanced track'}</h2>
      <div className="track">
        <span className="tag">{ar ? 'متاح' : 'Available'}</span>
        <h3>{ar ? track.ar : track.en}</h3>
        <p className="muted small">{ar ? track.descAr : track.descEn}</p>
        <div className="bar" aria-hidden="true"><div style={{ width: `${(100 * done) / track.lessons.length}%` }} /></div>
        <p className="muted small">{done}/{track.lessons.length} {ar ? 'دروس مكتملة' : 'lessons done'}</p>
        <p><Link className="btn primary" href={`/courses/${track.id}`}>{done > 0 ? (ar ? 'كمّل المسار' : 'Continue the track') : (ar ? 'ابدأ المسار' : 'Start the track')}</Link></p>
      </div>

      <h2>{ar ? 'مشاريع بمراجعة' : 'Reviewed projects'}</h2>
      <p className="muted small">{ar ? 'ابعت لينك مشروعك (GitHub أو موقع شغال) وملاحظاتك. بنراجعه ونكتبلك رأينا وخطوات التحسين هنا، وغالبًا خلال أسبوع.' : 'Send a link to your project (GitHub or a live site) and a note. We review it and write feedback and next steps here, usually within a week.'}</p>
      <label htmlFor="pt">{ar ? 'اسم المشروع' : 'Project name'}</label>
      <input id="pt" type="text" maxLength={120} value={title} onChange={(e) => setTitle(e.target.value)} />
      <label htmlFor="pu">{ar ? 'لينك المشروع' : 'Project link'}</label>
      <input id="pu" type="text" dir="ltr" placeholder="https://" maxLength={400} value={url} onChange={(e) => setUrl(e.target.value)} />
      <label htmlFor="pc">{ar ? 'المشروع تابع لكورس' : 'Project belongs to'}</label>
      <select id="pc" value={course} onChange={(e) => setCourse(e.target.value)}>
        {courses.map((c) => <option key={c.id} value={c.id}>{ar ? c.ar : c.en}</option>)}
        <option value="other">{ar ? 'مشروع خارجي' : 'Something else'}</option>
      </select>
      <label htmlFor="pn">{ar ? 'ملاحظات (اختياري)' : 'Notes (optional)'}</label>
      <input id="pn" type="text" maxLength={1000} value={notes} onChange={(e) => setNotes(e.target.value)} />
      <p><button type="button" className="btn primary" disabled={busy || title.trim().length < 3 || !url.trim().startsWith('http')} onClick={submit}>{ar ? 'ابعت للمراجعة' : 'Send for review'}</button></p>
      {msg && <div className="callout">{msg}</div>}
      {list.length > 0 && (
        <table className="tbl"><thead><tr><th>{ar ? 'المشروع' : 'Project'}</th><th>{ar ? 'الحالة' : 'Status'}</th><th>{ar ? 'الملاحظات' : 'Feedback'}</th></tr></thead>
          <tbody>{list.map((p) => (
            <tr key={p.id}>
              <td><a href={p.url} target="_blank" rel="noreferrer" dir="ltr">{p.title}</a></td>
              <td>{p.status === 'reviewed' ? (ar ? 'اتراجع' : 'Reviewed') : (ar ? 'قيد المراجعة' : 'Pending')}</td>
              <td>{p.feedback || <span className="muted">—</span>}</td>
            </tr>
          ))}</tbody>
        </table>
      )}

      <h2>{ar ? 'باقي مميزات الخطة' : 'The rest of your plan'}</h2>
      <div className="tracks">
        <div className="track">
          <span className="tag">{ar ? 'متاح' : 'Available'}</span>
          <h3>{ar ? 'شهادات بشعار مخصص' : 'Branded certificates'}</h3>
          <p className="muted small">{pro
            ? (ar ? 'من صفحة أي شهادة عندك، اكتب اسم شركتك أو صفحتك وهيتطبع فوق الشهادة.' : 'On any certificate page, type your company or page name and it prints on the certificate.')
            : (ar ? 'متاح في خطة برو. تقدر ترفع لبرو من صفحة الخطط.' : 'Included in Pro. You can upgrade from the plans page.')}</p>
          {!pro && <p><Link className="btn sm" href="/pricing">{ar ? 'شوف برو' : 'See Pro'}</Link></p>}
        </div>
        <div className="track">
          <span className="tag soon">{ar ? 'قريبا' : 'Coming soon'}</span>
          <h3>{ar ? 'دروس جديدة أولا' : 'New lessons first'}</h3>
          <p className="muted small">{ar ? 'لسه مش مطبق. لما يبقى فيه دروس جديدة بتنزل لأعضاء بلس قبل المجاني، هيتكتب هنا.' : 'Not implemented yet. When new lessons start landing for members before everyone, it will say so here.'}</p>
        </div>
        <div className="track">
          <span className="tag soon">{ar ? 'قريبا' : 'Coming soon'}</span>
          <h3>{ar ? 'جلسات مباشرة' : 'Live sessions'}</h3>
          <p className="muted small">{ar ? 'مفيش جلسات مجدولة لحد الآن. هنعلن المواعيد هنا وصفحة الخطط هتتحدث.' : 'No sessions are scheduled yet. Dates will be announced here and the plans page will be updated.'}</p>
        </div>
      </div>
    </>
  );
}

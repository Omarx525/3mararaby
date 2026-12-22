'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useLang } from '@/lib/i18n';
import { supabase } from '@/lib/supabase';

export default function Reset() {
  const { t } = useLang();
  const router = useRouter();
  const [ready, setReady] = useState(false);
  const [signed, setSigned] = useState(false);
  const [pw, setPw] = useState('');
  const [msg, setMsg] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    supabase().auth.getSession().then(({ data }) => { setSigned(Boolean(data.session)); setReady(true); });
  }, []);

  const save = async () => {
    setBusy(true); setMsg('');
    const { error } = await supabase().auth.updateUser({ password: pw });
    setBusy(false);
    if (error) { setMsg(error.message); return; }
    setMsg(t('passwordSaved'));
    router.push('/courses');
  };

  if (!ready) return <p>...</p>;

  return (
    <>
      <h1>{t('resetTitle')}</h1>
      {!signed && <><div className="callout warn">{t('resetHint')}</div><p><Link href="/login">{t('login')}</Link></p></>}
      {signed && (
        <>
          <label htmlFor="np">{t('newPassword')}</label>
          <input id="np" type="password" dir="ltr" autoComplete="new-password" value={pw} onChange={(e) => setPw(e.target.value)} />
          <p><button type="button" className="btn primary" disabled={busy || pw.length < 6} onClick={save}>{t('savePassword')}</button></p>
        </>
      )}
      {msg && <div className="callout" role="status">{msg}</div>}
    </>
  );
}

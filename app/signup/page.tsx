'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useLang } from '@/lib/i18n';

export default function Signup() {
  const { t } = useLang();
  const router = useRouter();
  useEffect(() => { router.replace('/login'); }, [router]);
  return (
    <>
      <h1>{t('signUp')}</h1>
      <p><Link href="/login">{t('login')}</Link></p>
    </>
  );
}

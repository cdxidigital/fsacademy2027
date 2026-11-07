'use client';
import { useState, type FormEvent } from 'react';
import { ButtonLink, PageHeading, useAcademy } from './ui';
import { post } from '@/lib/academy/types';
import { asCompany, type Company } from '@/lib/academy/company';

type Circle = {
  code: string;
  company: Company;
  lessonId: string;
  lessonTitle?: string;
  host: boolean;
  seats: number;
  members: { displayName: string; you: boolean }[];
};

const WAYS = [
  ['solo', 'Alone'],
  ['couple', 'Two'],
  ['group', 'Group'],
] as const;

function circleOf(value: unknown): Circle | null {
  if (!value || typeof value !== 'object') return null;
  const circle = value as Circle;
  if (!circle.code || !circle.lessonId) return null;
  return circle;
}

export function LearnWith({ lessonId, invite = false }: { lessonId?: string; invite?: boolean }) {
  const { me, refresh } = useAcademy();
  const circle = circleOf(me?.circle);
  const company = circle?.company ?? asCompany(me?.profile?.company);
  const [busy, setBusy] = useState('');
  const [error, setError] = useState('');
  const [code, setCode] = useState('');

  if (!me?.profile) {
    return invite ? <ButtonLink href="/signup?next=/together">Start free</ButtonLink> : null;
  }

  async function choose(next: Company) {
    if (busy || next === company || !me?.profile) return;
    setBusy('save');
    setError('');
    try {
      await post('/api/profile', {
        displayName: me.profile.displayName,
        weeklyGoal: Number(me.profile.weeklyGoal || 3),
        company: next,
      });
      await refresh();
    } catch (cause) {
      setError((cause as Error).message);
    } finally {
      setBusy('');
    }
  }

  async function create() {
    if (company === 'solo') return;
    setBusy('create');
    setError('');
    try {
      await post('/api/circle', { action: 'create', company, lessonId });
      await refresh();
    } catch (cause) {
      setError((cause as Error).message);
    } finally {
      setBusy('');
    }
  }

  async function join(event: FormEvent) {
    event.preventDefault();
    setBusy('join');
    setError('');
    try {
      await post('/api/circle', { action: 'join', code });
      setCode('');
      await refresh();
    } catch (cause) {
      setError((cause as Error).message);
    } finally {
      setBusy('');
    }
  }

  async function focus() {
    if (!lessonId) return;
    setBusy('focus');
    setError('');
    try {
      await post('/api/circle', { action: 'focus', lessonId });
      await refresh();
    } catch (cause) {
      setError((cause as Error).message);
    } finally {
      setBusy('');
    }
  }

  return (
    <div className="learn-with">
      <div className="ways" role="group" aria-label="Who is learning">
        {WAYS.map(([id, label]) => (
          <button key={id} type="button" className={company === id ? 'selected' : ''} aria-pressed={company === id} disabled={Boolean(busy)} onClick={() => { void choose(id); }}>{label}</button>
        ))}
      </div>
      {company !== 'solo' && (circle ? (
        <div className="circle-live">
          <strong className="circle-code">{circle.code}</strong>
          <span>{circle.members.length}/{circle.seats}</span>
          {lessonId && circle.lessonId !== lessonId && <button type="button" className="button small outline" disabled={busy === 'focus'} onClick={() => { void focus(); }}>This lesson</button>}
          {!lessonId && <ButtonLink href={`/learn/${circle.lessonId}`} variant="small outline">Lesson</ButtonLink>}
        </div>
      ) : (
        <div className="circle-live">
          <button type="button" className="button small primary" disabled={Boolean(busy)} onClick={() => { void create(); }}>{busy === 'create' ? '…' : 'Open'}</button>
          <form onSubmit={(event) => { void join(event); }}>
            <input value={code} onChange={(event) => setCode(event.target.value.toUpperCase())} maxLength={6} placeholder="Code" aria-label="Circle code" autoComplete="off" />
            <button className="button small outline" disabled={code.trim().length !== 6 || Boolean(busy)}>{busy === 'join' ? '…' : 'Join'}</button>
          </form>
        </div>
      ))}
      {error && <p className="learn-with-error" role="alert">{error}</p>}
    </div>
  );
}

export function TogetherStrip() {
  return <LearnWith />;
}

export function TogetherLesson({ lessonId }: { lessonId: string; title?: string; objectives?: string[] }) {
  return <LearnWith lessonId={lessonId} />;
}

export function TogetherPage() {
  const { loading } = useAcademy();
  if (loading) return null;
  return (
    <section className="page-section together-page">
      <PageHeading kicker="HOW YOU LEARN" title={<>Alone, two, <em>or a few.</em></>} />
      <LearnWith invite />
    </section>
  );
}

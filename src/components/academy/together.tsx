'use client';
import { useEffect, useState, type FormEvent } from 'react';
import { ArrowRight, Users } from 'lucide-react';
import { ButtonLink, ErrorPanel, PageHeading, useAcademy } from './ui';
import { post } from '@/lib/academy/types';
import { asCompany, togetherGuide, type Company } from '@/lib/academy/company';

type Circle = {
  code: string;
  company: Company;
  lessonId: string;
  lessonTitle?: string;
  host: boolean;
  seats: number;
  members: { displayName: string; you: boolean }[];
};

function circleOf(value: unknown): Circle | null {
  if (!value || typeof value !== 'object') return null;
  const circle = value as Circle;
  if (!circle.code || !circle.lessonId) return null;
  return circle;
}

function lessonName(circle: Circle) {
  return circle.lessonTitle || 'the shared lesson';
}

export function TogetherStrip() {
  const { me } = useAcademy();
  if (!me?.profile) return null;
  const circle = circleOf(me.circle);
  const company = circle?.company ?? asCompany(me.profile.company);
  const guide = togetherGuide(company, { title: circle ? lessonName(circle) : 'this course' });
  return (
    <aside className="together-strip">
      <Users size={18} aria-hidden="true" />
      <div>
        <strong>{circle ? `${guide.label} · ${circle.code}` : guide.label}</strong>
        <p>{circle ? `${circle.members.length} of ${circle.seats} on “${lessonName(circle)}”. Progress stays on each account.` : `${guide.seats} The lessons are the same either way.`}</p>
      </div>
      <ButtonLink href={circle ? `/learn/${circle.lessonId}` : '/together'} variant="outline">
        {circle ? 'Open the shared lesson' : 'Learn together'}
        <ArrowRight size={16} />
      </ButtonLink>
    </aside>
  );
}

export function TogetherLesson({ lessonId, title, objectives }: { lessonId: string; title: string; objectives?: string[] }) {
  const { me, refresh } = useAcademy();
  const circle = circleOf(me?.circle);
  const company = circle?.company ?? asCompany(me?.profile?.company);
  const guide = togetherGuide(company, { title, objectives });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const here = circle?.lessonId === lessonId;

  async function focus() {
    setBusy(true);
    setError('');
    try {
      await post('/api/circle', { action: 'focus', lessonId });
      await refresh();
    } catch (cause) {
      setError((cause as Error).message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="together-card" aria-label="Learn this lesson together">
      <span className="eyebrow">{guide.label.toUpperCase()}</span>
      <h3>Learn this one together.</h3>
      <p>{guide.prompt}</p>
      <ul>{guide.rules.map((rule) => <li key={rule}>{rule}</li>)}</ul>
      {circle && !here && <button type="button" className="button outline" disabled={busy} onClick={() => { void focus(); }}>Set the circle to this lesson</button>}
      {circle && here && <p className="small-text">Your circle is on this lesson. {circle.members.map((member) => member.you ? 'You' : member.displayName).join(', ')}.</p>}
      {!circle && company !== 'solo' && <ButtonLink href="/together" variant="outline">Open your circle<ArrowRight size={16} /></ButtonLink>}
      {error && <ErrorPanel message={error} />}
    </section>
  );
}

export function TogetherPage() {
  const { me, loading, refresh, catalog } = useAcademy();
  const [company, setCompany] = useState<Company>(asCompany(me?.profile?.company));
  useEffect(() => { setCompany(asCompany(me?.profile?.company)); }, [me?.profile?.company]);
  const [code, setCode] = useState('');
  const [busy, setBusy] = useState('');
  const [error, setError] = useState('');
  const circle = circleOf(me?.circle);
  const chosen = circle?.company || (company === 'solo' ? 'couple' : company);
  const sharedLesson = catalog?.modules.flatMap((module) => module.lessons).find((lesson) => lesson.id === circle?.lessonId);
  const shared = togetherGuide(circle?.company ?? company, {
    title: circle ? lessonName(circle) : 'this course',
    objectives: sharedLesson?.objectives,
  });

  async function run(action: 'create' | 'join' | 'leave') {
    setBusy(action);
    setError('');
    try {
      await post('/api/circle', action === 'join' ? { action, code } : { action, company: chosen, lessonId: circle?.lessonId });
      await refresh();
    } catch (cause) {
      setError((cause as Error).message);
    } finally {
      setBusy('');
    }
  }

  async function saveCompany(event: FormEvent) {
    event.preventDefault();
    if (!me?.profile) return;
    setBusy('save');
    setError('');
    try {
      await post('/api/profile', { displayName: me.profile.displayName, weeklyGoal: me.profile.weeklyGoal, company });
      await refresh();
    } catch (cause) {
      setError((cause as Error).message);
    } finally {
      setBusy('');
    }
  }

  if (loading) return null;
  return (
    <section className="page-section together-page">
      <PageHeading
        kicker="THE SAME LESSONS"
        title={<>Alone, or&nbsp;<em>side by side.</em></>}
        description="All 18 modules and 48 lessons stay the same. Choose whether you are learning on your own, with one other adult, or in a group of up to six. A circle only shares the lesson you are on, and the names you chose. Scores and notes stay on each account."
      />
      <div className="company-grid">
        {([
          ['solo', 'On your own', 'One adult. Pause whenever you want. Nothing has to be said out loud.'],
          ['couple', 'A couple', 'Two adults, two accounts, one lesson. Either person can pass.'],
          ['group', 'A small group', 'Up to six adults. One voice at a time. A fictional example is enough.'],
        ] as const).map(([id, label, copy]) => (
          <button key={id} type="button" className={company === id ? 'selected' : ''} onClick={() => setCompany(id)}>
            <strong>{label}</strong>
            <span>{copy}</span>
          </button>
        ))}
      </div>
      {me?.profile && (
        <form onSubmit={saveCompany}>
          <button className="button outline" disabled={busy === 'save' || company === asCompany(me.profile.company)}>
            {busy === 'save' ? 'Saving…' : 'Save how I learn'}
          </button>
          {circle && company === 'solo' && <p className="save-note">Saving this leaves the circle. Everyone else keeps the lesson.</p>}
          {circle && company !== 'solo' && company !== circle.company && <p className="save-note">{circle.host ? 'Saving this resizes the circle, if everyone still fits.' : 'Only the person who opened the circle can change its size.'}</p>}
        </form>
      )}
      <div className="together-card">
        <span className="eyebrow">A SHARED LESSON, NOT A SHARED SCORE</span>
        <h3>{circle ? `Circle ${circle.code}` : 'Open a circle'}</h3>
        {circle ? (
          <>
            <p>{circle.members.length} of {circle.seats} on “{lessonName(circle)}”. {circle.company === 'couple' ? 'A couple.' : 'A small group.'} {circle.host ? 'You opened this circle.' : 'Someone else opened this circle.'}</p>
            <p>{shared.prompt}</p>
            <ul>{shared.rules.map((rule) => <li key={rule}>{rule}</li>)}</ul>
            <ul>{circle.members.map((member, index) => <li key={`${member.displayName}-${index}`}>{member.you ? `${member.displayName} (you)` : member.displayName}</li>)}</ul>
            <div className="together-actions">
              <ButtonLink href={`/learn/${circle.lessonId}`}>Open the shared lesson<ArrowRight size={16} /></ButtonLink>
              <button type="button" className="button outline" disabled={busy === 'leave'} onClick={() => { void run('leave'); }}>{busy === 'leave' ? 'Leaving…' : 'Leave this circle'}</button>
            </div>
          </>
        ) : (
          <>
            <p>A couple or a group can share a six-character code. It only points at a lesson. It does not open anyone’s answers.</p>
            <div className="together-actions">
              <button type="button" className="button primary" disabled={!me?.profile || busy === 'create' || company === 'solo'} onClick={() => { void run('create'); }}>
                {busy === 'create' ? 'Opening…' : 'Create a circle'}
              </button>
              <form onSubmit={(event) => { event.preventDefault(); void run('join'); }}>
                <label className="field">Circle code
                  <input value={code} onChange={(event) => setCode(event.target.value.toUpperCase())} maxLength={6} placeholder="AB23CD" autoComplete="off" />
                </label>
                <button className="button outline" disabled={!me?.profile || code.trim().length !== 6 || busy === 'join'}>{busy === 'join' ? 'Joining…' : 'Join with a code'}</button>
              </form>
            </div>
          </>
        )}
        {error && <ErrorPanel message={error} />}
        {!me?.profile && <ButtonLink href="/signup?next=/together">Create your learner profile<ArrowRight size={16} /></ButtonLink>}
      </div>
    </section>
  );
}

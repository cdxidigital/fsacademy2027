'use client';
import { useEffect, useId, useState, type FormEvent } from 'react';
import { MessageSquarePlus, X } from 'lucide-react';
import { post } from '@/lib/academy/types';

export function FeedbackBox({ page }: { page: string }) {
  const titleId = useId();
  const [open, setOpen] = useState(false);
  const [kind, setKind] = useState<'issue' | 'recommendation'>('issue');
  const [comment, setComment] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  useEffect(() => {
    setOpen(false);
    setSent(false);
    setError('');
  }, [page]);

  useEffect(() => {
    if (!open) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === 'Escape') setOpen(false);
    }
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (busy) return;
    const text = comment.trim();
    if (text.length < 8) {
      setError('Add a few words so we can act on it.');
      return;
    }
    setBusy(true);
    setError('');
    try {
      await post('/api/feedback', { page: page || '/', kind, comment: text });
      setSent(true);
      setComment('');
    } catch (failure) {
      setError(failure instanceof Error ? failure.message : 'That note could not be sent.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className={`feedback-dock ${open ? 'open' : ''}`}>
      {open && (
        <form className="feedback-panel" onSubmit={submit} aria-labelledby={titleId}>
          <div className="feedback-panel-head">
            <h2 id={titleId}>Pre-launch notes</h2>
            <button type="button" className="icon-button" onClick={() => setOpen(false)} aria-label="Close feedback">
              <X size={16} />
            </button>
          </div>
          <p>An issue, or something you would change. No subscription is required.</p>
          <div className="feedback-kinds" role="group" aria-label="Kind of note">
            <button type="button" className={kind === 'issue' ? 'active' : ''} aria-pressed={kind === 'issue'} onClick={() => setKind('issue')}>An issue</button>
            <button type="button" className={kind === 'recommendation' ? 'active' : ''} aria-pressed={kind === 'recommendation'} onClick={() => setKind('recommendation')}>A recommendation</button>
          </div>
          <label className="sr-only" htmlFor="beta-feedback">Your note</label>
          <textarea id="beta-feedback" value={comment} onChange={(event) => setComment(event.target.value)} maxLength={2000} rows={4} placeholder="What happened, or what would help?" />
          <p className="microcopy">This page: {page || '/'}. Don’t include passwords or intimate details.</p>
          {error && <p className="notice error" role="alert">{error}</p>}
          {sent && <p className="feedback-sent" role="status">Received. Thank you — this stays with the beta, not on a public page.</p>}
          <button className="button primary full" type="submit" disabled={busy}>{busy ? 'Sending…' : 'Send feedback'}</button>
        </form>
      )}
      <button type="button" className="feedback-launcher" aria-expanded={open} aria-label="Feedback" onClick={() => { setOpen((value) => !value); setSent(false); }}>
        <MessageSquarePlus size={16} aria-hidden="true" />
        Feedback
      </button>
    </div>
  );
}

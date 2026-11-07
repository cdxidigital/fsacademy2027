'use client';
import Link from '@/lib/next-compat';
import { useAcademy } from './ui';
import { activeKeys, MODULE_AUD, TOOLKIT_AUD, TUTOR_PACK_AUD } from '@/lib/academy/offers';

export function LessonExtras({ moduleId, assessmentId }: { moduleId: string; assessmentId?: string }) {
  const { checkout, me } = useAcademy();
  if (me?.billing?.mode === 'demo') return null;
  const keys = activeKeys(me?.billing);
  const member = keys.has('academy') || keys.has('plus');
  const ownsChapter = moduleId === 'C01' || member || keys.has(`module:${moduleId}`);
  const items: { id: string; label: string; amount: number; product: string; title: string }[] = [];
  if (!ownsChapter) items.push({ id: 'module', label: 'This chapter', amount: MODULE_AUD, product: `module:${moduleId}`, title: 'This chapter' });
  if (!member && !keys.has('toolkit')) items.push({ id: 'sheets', label: 'Worksheets', amount: TOOLKIT_AUD, product: 'toolkit', title: 'Worksheets' });
  if (!keys.has('tutor_pack')) items.push({ id: 'tutor', label: '50 questions', amount: TUTOR_PACK_AUD, product: 'tutor_pack', title: '50 tutor replies' });
  if (!items.length) return null;
  return <div className="extras-block"><div className="offer-row" aria-label="Optional extras">{items.map((item) => <button key={item.id} type="button" onClick={() => checkout(item.product, item.title, item.amount)}><span>{item.label}</span><strong>A${item.amount}</strong></button>)}</div>{!ownsChapter && assessmentId && <Link className="text-link" href="/pricing">Or a membership</Link>}</div>;
}
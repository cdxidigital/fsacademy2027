'use client';
import {ArrowRight} from 'lucide-react';
import {ButtonLink} from './ui';
import {moduleArt} from '@/lib/academy/display';
import type {Module} from '@/lib/academy/types';

function counts(module: Module, completed: string[]) {
  const lessons = module.lessons || [];
  const done = lessons.filter(lesson => completed.includes(lesson.id)).length;
  return {done, total: lessons.length || module.lessonCount || 0, lessons};
}

/** First topic that has been started and not finished, in catalogue order. */
export function resumeModule(modules: Module[], completed: string[]) {
  return modules.find(module => {
    const {done, total} = counts(module, completed);
    return done > 0 && done < total;
  }) || null;
}

export function Shelf({modules, completedLessonIds = []}: {modules: Module[]; completedLessonIds?: string[]}) {
  if (!modules.length) return null;
  const current = resumeModule(modules, completedLessonIds);
  const fallback = modules.find(module => counts(module, completedLessonIds).done < counts(module, completedLessonIds).total) || modules[0];
  const module = current || fallback;
  const {done, total, lessons} = counts(module, completedLessonIds);
  const next = lessons.find(lesson => !completedLessonIds.includes(lesson.id));
  const href = current && next ? `/learn/${next.id}` : `/courses/${module.id}`;
  const art = moduleArt[module.id] || moduleArt.C01;
  const label = current ? 'Pick up where you left off' : module.id === 'C01' ? 'Your first chapter · free' : 'A good place to begin';
  return <section className="course-shelf discovery-feature" aria-label="Your place in the library">
    <div>
      <span className="eyebrow">{label}</span>
      <h2>{current ? module.title : <>Good connection starts with <em>clear consent.</em></>}</h2>
      <p>{current ? `${done} of ${total} lessons in this topic. ${module.summary}` : 'Three thoughtful lessons on choice, autonomy and checking in.'}</p>
      <ButtonLink href={href}>{current ? 'Resume' : 'Explore consent & autonomy'}<ArrowRight size={18}/></ButtonLink>
      {current && <ol className="shelf-lessons">{lessons.map(lesson => {
        const finished = completedLessonIds.includes(lesson.id);
        return <li key={lesson.id} className={lesson.id === next?.id ? 'current' : finished ? 'done' : ''}>{lesson.title}</li>;
      })}</ol>}
    </div>
    <img src={`/images/${current ? art.image : 'connection'}.webp`} alt=""/>
  </section>;
}

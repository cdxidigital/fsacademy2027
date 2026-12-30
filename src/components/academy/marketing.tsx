'use client';
import Link from '@/lib/next-compat';
import {useState} from 'react';
import {ArrowRight,ArrowUpRight,BookOpen,Check,Heart,MessageCircle,Sparkles,ShieldCheck,Search,SlidersHorizontal,ChevronDown,GraduationCap,Compass,Lock} from 'lucide-react';
import {useAcademy,ButtonLink,ModuleCard,SectionHeading,PageHeading,Loading,ErrorPanel,FeatureCheck} from './ui';
import {moduleArt} from '@/lib/academy/display';
import {LessonExtras} from './offers';
import {Shelf} from './shelf';

export function Landing({ready: _ready=false, retryCatalog}:{ready?:boolean;retryCatalog?:()=>void}){
 const {identity, me, loadError, catalog} = useAcademy();
 const learnerHref = identity ? (me?.profile ? '/dashboard' : '/onboarding') : '/signup';
 const cta = identity && me?.profile ? 'Continue' : 'Join beta';
 const topicCount = catalog?.modules.length ?? 18;
 return <>
  <section className="front discovery-front" aria-label="Welcome to fleshsesh academy">
   <div className="front-copy">
    <p className="front-kicker">18+</p>
    <h1>Curiosity.<br/>Confidence.<br/><em>Connection.</em></h1>
    <p>Private lessons for adults. Consent, bodies, and how to say what you mean.</p>
    <div className="front-actions">
     <ButtonLink href={learnerHref}>{cta}<ArrowUpRight size={21}/></ButtonLink>
     <Link className="front-text" href="/library">See the lessons</Link>
    </div>
   </div>
   <div className="front-visual">
    <img className="front-still" src="/images/discovery-hero.png" alt="Three adult learners laughing together in a warm, welcoming lounge" fetchPriority="high"/>
   </div>
  </section>
  <section className="front-doors discovery-doors" aria-labelledby="discovery-title">
   <div className="discovery-title"><h2 id="discovery-title">The Discovery Club</h2></div>
   {loadError ? <ErrorPanel message={loadError} retry={retryCatalog}/> : null}
   <div className="door-row">
    <Link className="door" href="/courses/C01"><div><strong>Free consent</strong><span>Three thoughtful lessons on choice, autonomy and checking in.</span></div><span className="door-arrow"><ArrowRight size={24}/></span></Link>
    <Link className="door" href="/tutor"><div><strong>Nine tutors</strong><span>Ask a question privately with our friendly AI tutors.</span></div><span className="door-arrow"><ArrowRight size={24}/></span></Link>
    <Link className="door" href="/library"><div><strong>Explore {topicCount} topics</strong><span>From foundations to deeper dives, follow your curiosity.</span></div><span className="door-arrow"><ArrowRight size={24}/></span></Link>
   </div>
  </section>
  <section className="front-close">
   <h2>Come in when you are ready.</h2>
   <p>Pre-launch beta. No subscription and no card.</p>
   <ButtonLink href={learnerHref}>{cta}<ArrowUpRight size={18}/></ButtonLink>
  </section>
 </>;
}
export function Library(){const{catalog,loadError,me}=useAcademy();const[query,setQuery]=useState('');const[filter,setFilter]=useState('all');const modules=catalog?.modules.filter(m=>(filter==='all'||m.kind===filter||filter==='free'&&m.id==='C01')&&`${m.title} ${m.summary}`.toLowerCase().includes(query.toLowerCase()))||[];return <section className="page-section"><PageHeading kicker="THE COURSE LIBRARY" title={<>Follow your <em>curiosity.</em></>} description={catalog ? `${catalog.modules.length} topics. Start anywhere, or build your confidence with the foundations.` : "Start anywhere, at your own pace."}/>{catalog&&<Shelf modules={catalog.modules} completedLessonIds={me?.progress?.completedLessonIds||[]}/>}<div className="library-tools"><div className="filter-tabs" aria-label="Filter modules">{[['all','All topics'],['core','Foundations'],['elective','Deep dives'],['free','Free to explore']].map(([id,label])=><button key={id} className={filter===id?'active':''} onClick={()=>setFilter(id)} aria-pressed={filter===id}>{label}</button>)}</div><label className="search-box"><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Find something on your mind…" aria-label="Search modules"/></label></div><div className="results-label"><span>{modules.length} {modules.length===1?'topic':'topics'}</span></div>{loadError?<ErrorPanel message={loadError}/>:!catalog?<Loading/>:modules.length?<div className="course-grid posters">{modules.map(m=><ModuleCard key={m.id} module={m} compact/>)}</div>:<div className="empty-state"><Search size={28}/><h2>A different way to ask?</h2><p>Try a broader word, like consent, relationships or bodies.</p><button className="button outline" onClick={()=>{setQuery('');setFilter('all')}}>Show all topics</button></div>}</section>}
export function Course({id}:{id:string}){const{catalog,me}=useAcademy();const module=catalog?.modules.find(m=>m.id===id);if(!catalog)return <Loading/>;if(!module)return <section className="page-section"><ErrorPanel message="That module isn’t in the current curriculum."/><ButtonLink href="/library">Back to the course library<ArrowRight size={18}/></ButtonLink></section>;const art=moduleArt[id]||moduleArt.C01;const completed=me?.progress?.completedLessonIds||[];return <section className="page-section"><Link className="text-link back-link" href="/library">← All topics</Link><div className="course-detail-hero"><div><span className="eyebrow">{module.kind==='core'?'FOUNDATIONS':'DEEP DIVE'} / {id}</span><h1>{art.short.split(' & ')[0]}<br/><em>{art.short.includes(' & ')?'& '+art.short.split(' & ').slice(1).join(' & '):'On your terms.'}</em></h1><div className="course-detail-meta"><span><BookOpen size={16}/>{module.lessonCount} lessons</span><span>{module.durationMinutes} minutes</span><span>{id==='C01'?'Free to explore':catalog.mode==='pilot'?'Membership or A$7':'Included in membership'}</span></div><ButtonLink href={`/learn/${module.lessons[0]?.id}`}>Start this chapter<ArrowRight size={18}/></ButtonLink></div><div className={`detail-art ${art.tone}`}><img src={`/images/${art.image}.webp`} alt=""/></div></div><div className="course-lessons"><div className="lesson-list">{module.lessons.map((l,i)=><Link href={`/learn/${l.id}`} className="lesson-row" key={l.id}><span className={`lesson-index ${completed.includes(l.id)?'done':''}`}>{completed.includes(l.id)?<Check size={17}/>:String(i+1).padStart(2,'0')}</span><div><small>LESSON {i+1} · {l.durationMinutes} MIN</small><h3>{l.title}</h3></div><ArrowUpRight size={20}/></Link>)}<Link href={`/assessment/${module.assessmentId}`} className="lesson-row assessment-row"><span className="lesson-index"><GraduationCap size={20}/></span><div><small>MAKE IT STICK</small><h3>Chapter knowledge check</h3><p>{id==='C01'?'Free, after the lessons':'Included with this chapter'}</p></div><ArrowUpRight size={20}/></Link></div><LessonExtras moduleId={id} assessmentId={module.assessmentId}/></div></section>}

export function About(){
 const {identity, me}=useAcademy();
 const href=identity?(me?.profile?'/dashboard':'/onboarding'):'/signup';
 const label=identity&&me?.profile?'Continue learning':'Join the beta';
 return <section className="page-section about-page">
  <PageHeading kicker="THE ACADEMY" title={<>A quieter way<br/><em>to learn this.</em></>} description="fleshsesh academy is a private learning space for adults. The idea is curiosity, confidence and connection, taught without asking you to perform your private life."/>
  <div className="about-concept">
   <article className="panel">
    <span className="eyebrow">THE CONCEPT</span>
    <h2>Lessons, not a confession.</h2>
    <p>Most people were never given a clear adult conversation about consent, bodies, and how to say what they mean. The Academy is that conversation, built as a course. You can learn alone. You do not have to describe a history, send an image, or involve anyone else.</p>
   </article>
   <article className="panel">
    <span className="eyebrow">THE APPROACH</span>
    <h2>A film, a voice, then the notes.</h2>
    <p>Each lesson is a short film, a spoken teaching, and written notes if you want them. Examples stay fictional. A limit can be the whole answer. The consent chapter is free. The rest is written, and it is not for sale in this pre-launch beta.</p>
   </article>
  </div>
  <ol className="about-steps">
   <li><strong>Look.</strong><span>Start with consent, or browse the lesson list.</span></li>
   <li><strong>Join the beta.</strong><span>An email and a password. No card, and no live subscription.</span></li>
   <li><strong>Tell us.</strong><span>The feedback box on every page is for what is broken, unclear, or missing.</span></li>
  </ol>
  <div className="about-stills">
   <figure><img src="/images/boundaries.webp" alt="Two people keeping a respectful distance" loading="lazy"/><figcaption>A limit can be kind.</figcaption></figure>
   <figure><img src="/images/bodies.webp" alt="Ceramic vessels of different shapes" loading="lazy"/><figcaption>Bodies are not a standard size.</figcaption></figure>
   <figure><img src="/images/wellbeing.webp" alt="A quiet still life in warm light" loading="lazy"/><figcaption>Care is allowed to be ordinary.</figcaption></figure>
  </div>
  <div className="about-lines">
   <p>The completion certificate, when you earn one, is adult education. It is not an Australian qualification, a licence, or professional registration.</p>
   <div className="about-actions">
    <ButtonLink href={href}>{label}<ArrowRight size={18}/></ButtonLink>
    <ButtonLink href="/library" variant="outline">See the lessons<ArrowRight size={18}/></ButtonLink>
   </div>
  </div>
 </section>;
}

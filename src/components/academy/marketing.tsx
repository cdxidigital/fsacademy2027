'use client';
import Link from '@/lib/next-compat';
import {useState} from 'react';
import {ArrowRight,ArrowUpRight,BookOpen,Check,Heart,MessageCircle,Sparkles,ShieldCheck,Search,SlidersHorizontal,ChevronDown,GraduationCap,Compass,Lock} from 'lucide-react';
import {useAcademy,ButtonLink,ModuleCard,SectionHeading,PageHeading,Loading,ErrorPanel,FeatureCheck} from './ui';
import {moduleArt} from '@/lib/academy/display';
import {LessonExtras} from './offers';

export function Landing({ready: _ready=false, retryCatalog}:{ready?:boolean;retryCatalog?:()=>void}){
 const {identity, me, loadError} = useAcademy();
 const learnerHref = identity ? (me?.profile ? '/dashboard' : '/onboarding') : '/signup';
 const cta = identity && me?.profile ? 'Continue' : 'Start free';
 return <>
  <section className="front" aria-label="Welcome to fleshsesh academy">
   <img className="front-still" src="/images/academy-hero.webp" alt=""/>
   <div className="front-shade" aria-hidden="true"/>
   <div className="front-copy">
    <p className="front-kicker">18+</p>
    <h1>Curiosity.<br/>Confidence.<br/><em>Connection.</em></h1>
    <p>Private lessons for adults. Consent, bodies, and how to say what you mean.</p>
    <div className="front-actions">
     <ButtonLink href={learnerHref}>{cta}<ArrowUpRight size={18}/></ButtonLink>
     <Link className="front-text" href="/library">See the lessons</Link>
    </div>
   </div>
  </section>
  <section className="front-doors" aria-label="Where to begin">
   <h2>Begin anywhere.</h2>
   {loadError ? <ErrorPanel message={loadError} retry={retryCatalog}/> : null}
   <div className="door-row">
    <Link className="door" href="/courses/C01"><img src="/images/teachings/consent.webp" alt=""/><div><small>Free</small><strong>Consent</strong><span>Choice, a clear no, and how to check in.</span></div></Link>
    <Link className="door" href="/tutor"><img src="/images/teachings/listen.webp" alt=""/><div><small>Nine tutors</small><strong>A question</strong><span>Ask one thing. Your private life can stay out of it.</span></div></Link>
    <Link className="door" href="/library"><img src="/images/connection.webp" alt=""/><div><small>18 topics</small><strong>The lessons</strong><span>A short film, a spoken teaching, then the notes if you want them.</span></div></Link>
   </div>
  </section>
  <section className="front-close">
   <h2>Come in when you are ready.</h2>
   <p>No card to begin. Stop whenever you want.</p>
   <ButtonLink href={learnerHref}>{cta}<ArrowUpRight size={18}/></ButtonLink>
  </section>
 </>;
}
export function Library(){const{catalog,loadError}=useAcademy();const[query,setQuery]=useState('');const[filter,setFilter]=useState('all');const modules=catalog?.modules.filter(m=>(filter==='all'||m.kind===filter||filter==='free'&&m.id==='C01')&&`${m.title} ${m.summary}`.toLowerCase().includes(query.toLowerCase()))||[];return <section className="page-section"><PageHeading kicker="THE COURSE LIBRARY" title={<>Follow your <em>curiosity.</em></>} description="18 films. Start anywhere."/><div className="library-tools"><div className="filter-tabs" aria-label="Filter modules">{[['all','All topics'],['core','Foundations'],['elective','Deep dives'],['free','Free to explore']].map(([id,label])=><button key={id} className={filter===id?'active':''} onClick={()=>setFilter(id)} aria-pressed={filter===id}>{label}</button>)}</div><label className="search-box"><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Find something on your mind…" aria-label="Search modules"/></label></div><div className="results-label"><span>{modules.length} {modules.length===1?'topic':'topics'}</span></div>{loadError?<ErrorPanel message={loadError}/>:!catalog?<Loading/>:modules.length?<div className="course-grid posters">{modules.map(m=><ModuleCard key={m.id} module={m} compact/>)}</div>:<div className="empty-state"><Search size={28}/><h2>A different way to ask?</h2><p>Try a broader word, like consent, relationships or bodies.</p><button className="button outline" onClick={()=>{setQuery('');setFilter('all')}}>Show all topics</button></div>}</section>}
export function Course({id}:{id:string}){const{catalog,me}=useAcademy();const module=catalog?.modules.find(m=>m.id===id);if(!catalog)return <Loading/>;if(!module)return <section className="page-section"><ErrorPanel message="That module isn’t in the current curriculum."/><ButtonLink href="/library">Back to the course library<ArrowRight size={18}/></ButtonLink></section>;const art=moduleArt[id]||moduleArt.C01;const completed=me?.progress?.completedLessonIds||[];return <section className="page-section"><Link className="text-link back-link" href="/library">← All topics</Link><div className="course-detail-hero"><div><span className="eyebrow">{module.kind==='core'?'FOUNDATIONS':'DEEP DIVE'} / {id}</span><h1>{art.short.split(' & ')[0]}<br/><em>{art.short.includes(' & ')?'& '+art.short.split(' & ').slice(1).join(' & '):'On your terms.'}</em></h1><div className="course-detail-meta"><span><BookOpen size={16}/>{module.lessonCount} lessons</span><span>{module.durationMinutes} minutes</span><span>{id==='C01'?'Free to explore':catalog.mode==='pilot'?'Membership or A$7':'Included in membership'}</span></div><ButtonLink href={`/learn/${module.lessons[0]?.id}`}>Start this chapter<ArrowRight size={18}/></ButtonLink></div><div className={`detail-art ${art.tone}`}><img src={`/images/${art.image}.webp`} alt=""/></div></div><div className="course-lessons"><div className="lesson-list">{module.lessons.map((l,i)=><Link href={`/learn/${l.id}`} className="lesson-row" key={l.id}><span className={`lesson-index ${completed.includes(l.id)?'done':''}`}>{completed.includes(l.id)?<Check size={17}/>:String(i+1).padStart(2,'0')}</span><div><small>LESSON {i+1} · {l.durationMinutes} MIN</small><h3>{l.title}</h3></div><ArrowUpRight size={20}/></Link>)}<Link href={`/assessment/${module.assessmentId}`} className="lesson-row assessment-row"><span className="lesson-index"><GraduationCap size={20}/></span><div><small>MAKE IT STICK</small><h3>Chapter knowledge check</h3><p>{id==='C01'?'Free, after the lessons':'Included with this chapter'}</p></div><ArrowUpRight size={20}/></Link></div><LessonExtras moduleId={id} assessmentId={module.assessmentId}/></div></section>}

export function About(){return <section className="page-section about-page"><PageHeading kicker="WHY WE’RE HERE" title={<>Some things deserve<br/><em>a better conversation.</em></>} description="Questions about consent, bodies, and connection."/><img className="about-image" src="/images/night-campus.webp" alt="The Academy courtyard at night"/><div className="about-stills"><figure><img src="/images/boundaries.webp" alt="Two people keeping a respectful distance" loading="lazy"/><figcaption>A limit can be kind.</figcaption></figure><figure><img src="/images/bodies.webp" alt="Ceramic vessels of different shapes" loading="lazy"/><figcaption>Bodies are not a standard size.</figcaption></figure><figure><img src="/images/wellbeing.webp" alt="A quiet still life in warm light" loading="lazy"/><figcaption>Care is allowed to be ordinary.</figcaption></figure></div><div className="about-lines"><p>A film. A voice. The notes, if you want them.</p><p>A fictional example is enough.</p><p>The certificate is adult education, not a licence.</p><ButtonLink href="/library">See the lessons<ArrowRight size={18}/></ButtonLink></div></section>}

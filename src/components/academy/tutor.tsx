'use client';

import {useEffect,useRef,useState,type FormEvent} from 'react';
import Link from '@/lib/next-compat';
import {useSearchParams} from '@/lib/next-compat';
import {Accessibility,ArrowUpRight,BookOpen,Check,ClipboardCheck,ExternalLink,Headphones,HeartPulse,LifeBuoy,MessageCircle,PersonStanding,ShieldCheck,Sparkles,Trash2,Users} from 'lucide-react';
import {useAcademy,PageHeading,ErrorPanel,ButtonLink,Loading} from './ui';
import {request,speakReply,type Me,type Source,type ApiError} from '@/lib/academy/types';
import {DEFAULT_TUTOR_ROLE,TUTOR_PERSONAS,questionsForTopic,tutorPersona,tutorsForModule,type GuideMode,type PracticeChoice,type TutorHistoryTurn,type TutorRole} from '@/lib/academy/tutor-personas';

type LessonLink = {id:string;title:string;url:string};
type Practice = {scenarioId:string;lessonId:string;prompt:string;options:string[];stage:'question'|'feedback';selectedIndex?:number;correct?:boolean;countsForCertificate:false};
type AssessmentFeedback = {questionId:string;feedback:string;sourceIds:string[]};
type TutorResponse = {
  role:TutorRole; tutorTitle:string;
  mode:'ai'|'lesson-guide'|'assessment-guide'|'support-guide';
  answer:string; sources:Source[]; lessonLinks:LessonLink[]; externalProcessing:boolean;
  notice?:string; aiConsentRequired?:boolean; allowanceReached?:boolean; assessmentOverride?:boolean;
  practice?:Practice; assessment?:{feedback:AssessmentFeedback[]};
};
type Message = {
  id:number; role:'user'|'guide'; text:string; sources?:Source[]; lessonLinks?:LessonLink[];
  mode?:TutorResponse['mode']; notice?:string; tutorRole?:TutorRole; assessmentOverride?:boolean;
  practice?:Practice; feedback?:AssessmentFeedback[];
};
type OwnResult = {assessmentId:string};
const ICONS = {foundations_tutor:BookOpen,practice_coach:MessageCircle,bodies_tutor:PersonStanding,desire_tutor:Sparkles,health_tutor:HeartPulse,agreements_tutor:Users,access_tutor:Accessibility,care_tutor:LifeBuoy,assessment_tutor:ClipboardCheck};
function countValue(value:unknown) {const parsed=Number(value);return Number.isFinite(parsed)?Math.max(0,parsed):0;}
function internalLink(url:string) {return /^\/(learn|assessment)\/[A-Za-z0-9-]+$/.test(url)||['/progress','/support','/privacy'].includes(url);}
function ownResults(value:unknown):OwnResult[] {return Array.isArray(value)?value.filter((item):item is OwnResult=>Boolean(item)&&typeof item==='object'&&typeof item.assessmentId==='string'):[];}

function GuestQuestions() {
  const {identity, me} = useAcademy();
  const href = me?.user ? '/onboarding' : '/signup?next=/tutor';
  const label = me?.user ? 'Finish your learner profile' : 'Join the beta';
  return <section className="page-section questions-page">
    <PageHeading kicker="QUESTIONS" title={<>Ask from the lesson.<br/><em>Not from your life.</em></>} description="Nine tutors answer from the written course. They will not ask for a sexual history, and a fictional example is enough. Live replies open once you have a pre-launch beta account."/>
    <div className="question-grid">
      {TUTOR_PERSONAS.map(persona => {
        const Icon = ICONS[persona.id];
        const sample = persona.prompts[0]?.text;
        return <article key={persona.id} className="question-card panel">
          <span className="question-icon"><Icon size={20} aria-hidden="true"/></span>
          <h2>{persona.shortTitle}</h2>
          <p>{persona.specialty}</p>
          {sample && <p className="question-sample">“{sample}”</p>}
        </article>;
      })}
    </div>
    <div className="questions-join panel">
      <div>
        <span className="eyebrow">PRE-LAUNCH BETA</span>
        <h2>A beta account is how you ask.</h2>
        <p>No subscription and no card. The account saves your place, and the feedback box is there if a page is unclear.</p>
      </div>
      <div className="questions-join-actions">
        <ButtonLink href={href}>{label}<ArrowUpRight size={17}/></ButtonLink>
        {!identity && <Link className="text-link" href="/login?next=/tutor">Log in</Link>}
      </div>
    </div>
    <p className="small-text">Tutors teach. They do not diagnose, treat, or replace urgent help. <Link href="/support">Find support.</Link></p>
  </section>;
}

export default function Tutor() {
  const {catalog,me,loading,loadError,refresh}=useAcademy();
  const requestedLesson=useSearchParams().get('lesson');
  const [topic,setTopic]=useState({query:requestedLesson,lesson:requestedLesson??'C01-L01'});
  const [role,setRole]=useState<TutorRole>(DEFAULT_TUTOR_ROLE);
  const [selectedAssessment,setSelectedAssessment]=useState('');
  // A new same-route ?lesson must take effect even after a dropdown selection.
  const candidate=topic.query===requestedLesson?topic.lesson:requestedLesson??'C01-L01';
  const allLessons=catalog?.modules.flatMap(module=>module.lessons)??[];
  const lessonId=allLessons.some(lesson=>lesson.id===candidate)?candidate:'C01-L01';
  const results=ownResults(me?.progress?.assessmentResults);
  const assessmentId=results.some(result=>result.assessmentId===selectedAssessment)?selectedAssessment:'';
  const identityKey=String(me?.user?.userId??me?.profile?.userId??'signed-out');
  const demoKey=me?.demo?.active?me.demo.expiresAt:'real';
  const [step,setStep]=useState<'class'|'topics'|'ask'>(requestedLesson?'topics':'class');
  const [focus,setFocus]=useState('');
  const currentModule=catalog?.modules.find(module=>module.lessons.some(lesson=>lesson.id===lessonId));
  const currentLesson=currentModule?.lessons.find(lesson=>lesson.id===lessonId)??currentModule?.lessons[0];
  const classTutors=tutorsForModule(currentModule?.id??'C01');
  const topicQuestions=focus?questionsForTopic(focus):[];
  const activeRole=classTutors.includes(role)?role:classTutors[0];
  const persona=tutorPersona(activeRole);
  const conversationKey=[identityKey,demoKey,activeRole,lessonId,focus].join(':');

  if(loading) return <Loading label="Opening your tutors…"/>;
  if(!me?.profile) return <GuestQuestions/>;
  if(loadError||!catalog) return <section className="page-section"><ErrorPanel message={loadError||'The course could not load.'} retry={()=>{void refresh();}}/><ButtonLink href="/library">Back to the course library<ArrowUpRight size={17}/></ButtonLink></section>;

  return <section className="page-section tutor-page">
    <p className="tutor-step-label">{step==='class'?<span>Select your class</span>:step==='topics'?<>{currentModule?.title} <button type="button" className="text-link" onClick={()=>setStep('class')}>Change</button></>:<><span>{focus||currentLesson?.title}</span> <button type="button" className="text-link" onClick={()=>setStep('topics')}>Topics</button></>}</p>
    {step==='class'&&<div className="class-grid" role="listbox" aria-label="Select your class">{catalog.modules.map(module=><button key={module.id} type="button" role="option" aria-selected={module.id===currentModule?.id} className={module.id===currentModule?.id?'selected':''} onClick={()=>{const lesson=module.lessons[0];if(lesson)setTopic({query:requestedLesson,lesson:lesson.id});setFocus('');setRole(tutorsForModule(module.id)[0]);setStep('topics');}}><strong>{module.title}</strong></button>)}</div>}
    {step==='topics'&&<div className="class-grid topic-grid" role="listbox" aria-label="Specific topics in this class">{currentModule?.lessons.flatMap(lesson=>(lesson.objectives?.length?lesson.objectives:[lesson.title]).map(objective=><button key={`${lesson.id}:${objective}`} type="button" role="option" onClick={()=>{setTopic({query:requestedLesson,lesson:lesson.id});setFocus(objective);setStep('ask');}}><small>{lesson.title}</small><strong>{objective}</strong></button>))}</div>}
    {step==='ask'&&<>
      <div className="tutor-personas tutor-for-class" role="group" aria-label="Tutors for this class">{classTutors.map(id=>{const item=tutorPersona(id);const Icon=ICONS[id];const on=persona.id===id;return <button key={id} type="button" className={`tutor-persona ${on?'selected':''}`} aria-pressed={on} onClick={()=>setRole(id)}><span className="tutor-persona-icon"><Icon size={18}/></span><span className="tutor-persona-content"><strong>{item.title}</strong></span>{on&&<Check size={15}/>}</button>;})}</div>
      <TutorSession key={conversationKey} chatOnly prompts={topicQuestions} placeholder="Or write your own question about this topic" role={persona.id} lessonId={lessonId} assessmentId={assessmentId} me={me} results={results} onLesson={lesson=>setTopic({query:requestedLesson,lesson})} onAssessment={setSelectedAssessment}/>
    </>}
  </section>;
}

function TutorSession({role,lessonId,assessmentId,me,results,onLesson,onAssessment,chatOnly=false,prompts,placeholder}:{role:TutorRole;lessonId:string;assessmentId:string;me:Me;results:OwnResult[];onLesson:(id:string)=>void;onAssessment:(id:string)=>void;chatOnly?:boolean;prompts?:{text:string;mode:GuideMode}[];placeholder?:string}) {
  const {catalog,refresh}=useAcademy();
  const persona=tutorPersona(role);
  const Icon=ICONS[role];
  const [mode,setMode]=useState<GuideMode>(persona.defaultMode);
  const [input,setInput]=useState('');
  const [messages,setMessages]=useState<Message[]>([]);
  const [busy,setBusy]=useState(false);
  const [error,setError]=useState('');
  const [errorLink,setErrorLink]=useState<{url:string;title:string}|null>(null);
  const [usageNotice,setUsageNotice]=useState('');
  const [consentChoice,setConsentChoice]=useState<boolean|null>(null);
  const bottom=useRef<HTMLDivElement>(null);
  const log=useRef<HTMLDivElement>(null);
  const stick=useRef(true);
  const audio=useRef<HTMLAudioElement|null>(null);
  const voiceUrl=useRef<string|null>(null);
  const requestController=useRef<AbortController|null>(null);
  const inFlight=useRef(false);
  const mounted=useRef(false);
  const messageId=useRef(0);
  const [voicesOn,setVoicesOn]=useState(true);
  const [speakingId,setSpeakingId]=useState<number|null>(null);
  const [voiceError,setVoiceError]=useState('');
  const demo=me.demo?.active===true||me.billing?.mode==='demo';
  const activeAssessment=typeof me.profile?.activeAssessmentId==='string'?me.profile.activeAssessmentId:null;
  const aiAvailable=!demo&&!activeAssessment&&me.tutor?.mode==='ai';
  const storedConsent=me.tutor?.externalProcessingConsent===true;
  const consent=consentChoice??(aiAvailable||storedConsent);
  const monthlyLimit=countValue(me.tutor?.monthlyLimit);
  const remaining=Math.max(0,monthlyLimit-countValue(me.tutor?.monthlyUsed));
  const extraQuestions=countValue(me.tutor?.extraQuestions);
  const aiReady=aiAvailable&&consent&&(remaining>0||extraQuestions>0);
  const bucket=typeof me.tutor?.bucket==='string'?me.tutor.bucket:'';
  const resetDate=/^\d{4}-\d{2}$/.test(bucket)?new Date(`${bucket}-01T00:00:00Z`):null;
  if(resetDate) resetDate.setUTCMonth(resetDate.getUTCMonth()+1);
  const resetLabel=resetDate&&Number.isFinite(resetDate.getTime())?new Intl.DateTimeFormat('en-AU',{day:'numeric',month:'long',timeZone:'Australia/Perth'}).format(resetDate):null;
  const latestPracticeMessage=messages.filter(message=>message.role==='guide'&&message.practice).at(-1);
  const pendingPractice=latestPracticeMessage?.practice?.stage==='question'?latestPracticeMessage.practice:null;
  const ownAssessmentTitle=(id:string)=>catalog?.modules.find(module=>module.assessmentId===id)?.title??(id==='CAP01'?'Capstone':id==='PLAN01'?'Applied planning':id);
  const current=catalog?.modules.flatMap(module=>module.lessons.map(lesson=>({lesson,module}))).find(item=>item.lesson.id===lessonId);
  const aims=(current?.lesson.objectives??[]).filter(Boolean).slice(0,2);

  useEffect(()=>{
    mounted.current=true;
    try{if(sessionStorage.getItem('fsa:voices')==='off')setVoicesOn(false);}catch{}
    const element=new Audio();
    audio.current=element;
    element.onended=()=>{if(mounted.current)setSpeakingId(null);};
    return()=>{
      mounted.current=false;
      requestController.current?.abort();
      element.pause();
      if(voiceUrl.current)URL.revokeObjectURL(voiceUrl.current);
    };
  },[]);
  useEffect(()=>{
    if(!stick.current || (!messages.length && !error)) return;
    const scroller=log.current;
    if(!scroller) return;
    const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches||document.documentElement.dataset.motion==='off';
    scroller.scrollTo({top:scroller.scrollHeight,behavior:reduced?'auto':'smooth'});
  },[messages,busy,error]);

  async function playVoice(id:number,text:string){
    const element=audio.current;
    if(!element||!text.trim())return;
    element.pause();
    if(voiceUrl.current){URL.revokeObjectURL(voiceUrl.current);voiceUrl.current=null;}
    setVoiceError('');
    setSpeakingId(id);
    try{
      const blob=await speakReply(role,text);
      if(!mounted.current)return;
      const url=URL.createObjectURL(blob);
      voiceUrl.current=url;
      element.src=url;
      await element.play();
    }catch(failure){
      if(!mounted.current)return;
      setSpeakingId(null);
      setVoiceError((failure as Error).message);
    }
  }
  function stopVoice(){
    audio.current?.pause();
    if(audio.current)audio.current.currentTime=0;
    setSpeakingId(null);
  }
  function toggleVoices(){
    setVoicesOn(current=>{
      const next=!current;
      try{sessionStorage.setItem('fsa:voices',next?'on':'off');}catch{}
      if(!next)stopVoice();
      return next;
    });
  }

  async function send(event?:FormEvent,textOverride?:string,modeOverride?:GuideMode,practiceOverride?:PracticeChoice) {
    event?.preventDefault();
    const question=(textOverride??input).trim();
    if(inFlight.current||!question) return;
    stick.current=true;
    if(question.length>1200){setError('Keep your question to 1,200 characters or fewer.');return;}
    const chosenMode=modeOverride??mode;
    if(modeOverride) setMode(modeOverride);
    const typedChoice=/^(?:option\s*)?([ab12])[.!]?$/i.exec(question);
    const practice=practiceOverride??(role==='practice_coach'&&pendingPractice&&typedChoice?{scenarioId:pendingPractice.scenarioId,choiceIndex:['a','1'].includes(typedChoice[1].toLowerCase())?0:1}:undefined);
    const history:TutorHistoryTurn[]=messages.slice(-4).map(message=>({role:message.role==='user'?'user':'assistant',content:message.text.slice(0,500)}));
    const body={message:question,role,...(role==='assessment_tutor'?{assessmentId:assessmentId||undefined}:{lessonId}),...(aiAvailable?{consentToAI:consent}:{}),mode:chosenMode,history,practice};
    // Stay within the API's byte limit, including multilingual text and JSON escaping.
    while(history.length&&new TextEncoder().encode(JSON.stringify(body)).length>5800) history.shift();
    if(new TextEncoder().encode(JSON.stringify(body)).length>6000){setError('This question is too large to send. Please shorten it a little.');return;}
    inFlight.current=true;setBusy(true);setError('');setErrorLink(null);setUsageNotice('');setInput('');
    const userMessageId=++messageId.current;
    setMessages(previous=>[...previous,{id:userMessageId,role:'user',text:question}]);
    const controller=new AbortController();requestController.current=controller;
    try {
      const data=await request<TutorResponse>('/api/tutor',{method:'POST',signal:controller.signal,body:JSON.stringify(body)});
      if(!mounted.current) return;
      if(typeof data.answer!=='string'||!data.answer.trim()) throw new Error('The tutor returned an incomplete response. Please try again.');
      if(role==='practice_coach'&&data.practice?.stage==='feedback')setMode('explain');
      setMessages(previous=>[...previous,{
        id:++messageId.current,role:'guide',text:data.answer,mode:data.mode,tutorRole:data.role,
        sources:(data.sources??[]).filter(source=>typeof source.url==='string'&&source.url.startsWith('https://')),
        lessonLinks:(data.lessonLinks??[]).filter(link=>typeof link.url==='string'&&internalLink(link.url)),
        notice:data.notice,practice:data.practice,feedback:data.assessment?.feedback,assessmentOverride:data.assessmentOverride,
      }]);
      const spokenId=messageId.current;
      if(voicesOn) void playVoice(spokenId,data.answer);
      // A saved reply and a usage refresh are separate outcomes; never invite a
      // duplicate paid question just because refreshing the totals failed.
      if(data.externalProcessing||data.allowanceReached||(aiAvailable&&consent!==storedConsent)) void refresh().catch(()=>{if(mounted.current)setUsageNotice('Your reply is ready. Usage totals could not refresh; reload the page to update the allowance.');});
    } catch(failure) {
      if(!mounted.current) return;
      const problem=failure as ApiError;
      const details=problem.data&&typeof problem.data==='object'?problem.data as {code?:string}:{};
      setMessages(previous=>previous.filter(message=>message.id!==userMessageId));setInput(question);setError(problem.message);
      if(problem.status===402)setErrorLink({url:'/pricing',title:'See membership options'});
      if(['agreement_required','onboarding_required'].includes(details.code??''))setErrorLink({url:'/onboarding',title:'Review your learner agreement'});
      if(['demo_expired','learner_session_changed'].includes(details.code??''))setErrorLink({url:'/demo',title:'Review or restart your learner session'});
    } finally {
      inFlight.current=false;
      if(mounted.current)setBusy(false);
      if(requestController.current===controller)requestController.current=null;
    }
  }

  return <div className={`tutor-layout tutor-role-${role}${chatOnly?' chat-only':''}`}>
    {!chatOnly&&<aside className="tutor-settings panel lesson-focus">
      {current&&<>
        <p className="eyebrow">{current.module.title}</p>
        <h2>{current.lesson.title}</h2>
        <p className="lesson-meta">About {current.lesson.durationMinutes} min · {persona.shortTitle}</p>
        {!!aims.length&&<ul className="lesson-aims">{aims.map(aim=><li key={aim}>{aim}</li>)}</ul>}
        <Link className="button small primary" href={`/learn/${current.lesson.id}`}>Open this lesson<ArrowUpRight size={15}/></Link>
      </>}
      {activeAssessment&&<div className="tutor-assessment-notice"><ClipboardCheck size={18}/><p>A marked assessment is open. Every tutor is limited to process guidance until you submit or close it. <Link href={`/assessment/${activeAssessment}`}>Return to assessment.</Link></p></div>}
      {role==='assessment_tutor'?<label className="field">Which submitted assessment?<select value={assessmentId} onChange={event=>onAssessment(event.target.value)}><option value="">Latest attempt / overall progress</option>{results.map(result=><option key={result.assessmentId} value={result.assessmentId}>{ownAssessmentTitle(result.assessmentId)}</option>)}</select></label>:<label className="field">Another lesson<select value={lessonId} onChange={event=>onLesson(event.target.value)}>{catalog?.modules.map(module=><optgroup key={module.id} label={module.title}>{module.lessons.map(lesson=><option value={lesson.id} key={lesson.id}>{lesson.title}</option>)}</optgroup>)}</select></label>}
      <details>
        <summary>Allowance and privacy</summary>
      <span className="mode-badge"><span className="status-dot"/>{demo?'Demo curriculum guide':activeAssessment?'Assessment process only':aiReady?'Ready · course knowledge':'Curriculum guide'}</span>
      {role!=='assessment_tutor'&&<label className="field">How would you like to learn?<select value={mode} onChange={event=>setMode(event.target.value as GuideMode)} disabled={busy}>{role==='practice_coach'&&<option value="scenario">Try a two-choice situation</option>}<option value="explain">{role==='practice_coach'?'Explore the reasoning':'Explain an idea'}</option><option value="recap">Recap the key ideas</option></select></label>}
      {aiAvailable&&<>
        <label className="check-field"><input type="checkbox" checked={consent} onChange={event=>setConsentChoice(event.target.checked)} disabled={busy}/><span>Use AI explanations when allowance is available. I agree to send my question, a short recent conversation and lesson context to the Academy AI service. I will avoid personal or sensitive details.</span></label>
        <p className="small-text">Untick this if you want the written lesson instead. Your choice is saved when you ask. Two-choice practice still uses the course’s exact options.</p>
        <div className="tutor-privacy"><MessageCircle size={18}/><p><strong>{remaining} of {monthlyLimit} included AI replies left.</strong><br/>{extraQuestions} purchased replies available.{resetLabel&&<> Monthly allowance resets {resetLabel}.</>}</p></div>
        {remaining===0&&extraQuestions===0&&<p className="small-text">Written guidance and practice remain available.</p>}
      </>}
      {role==='assessment_tutor'&&<p className="small-text">This tutor only uses your saved progress and the published rules. It will not reveal an answer key or another learner’s record.</p>}
      <div className="tutor-privacy"><ShieldCheck size={18}/><p>Conversation stays in this page’s memory and is not saved to your learner profile. A short recent context may accompany a follow-up. <Link href="/privacy">Privacy details.</Link></p></div>
      <button type="button" className="text-link" disabled={busy} onClick={()=>{setMessages([]);setError('');setErrorLink(null);setUsageNotice('');setInput('');}}><Trash2 size={14}/>Clear this conversation</button>
      <Link href="/support" className="text-link">Looking for personal support?<ArrowUpRight size={15}/></Link>
      </details>
    </aside>}
    <div className="chat-panel">
      <div className="chat-panel-header"><span><Icon size={18}/>{persona.title}</span><small>{persona.specialty}</small><button type="button" className="text-link" onClick={toggleVoices} aria-pressed={voicesOn}><Headphones size={14}/>{voicesOn?'Voices on':'Voices off'}</button></div>
      <div className="chat-history" ref={log} onScroll={event=>{const el=event.currentTarget;stick.current=el.scrollHeight-el.scrollTop-el.clientHeight<80;}} role="log" aria-label={`${persona.title} conversation`} aria-live="polite" aria-relevant="additions text">
        {!messages.length&&<div className="chat-welcome"><div className="guide-avatar"><Icon size={30}/></div><h2>{persona.welcome}</h2><p>{persona.introduction}</p><div className="prompt-grid">{(prompts?.length?prompts:persona.prompts).map(prompt=><button key={prompt.text} type="button" onClick={()=>{void send(undefined,prompt.text,prompt.mode);}} disabled={busy}>{prompt.text}<ArrowUpRight size={14}/></button>)}</div></div>}
        {messages.map(message=>{const ReplyIcon=ICONS[message.tutorRole??role];return <div key={message.id} className={`chat-message ${message.role}`}>
          <div className="chat-speaker">{message.role==='guide'?<><ReplyIcon size={14}/>{message.mode==='support-guide'?'Support information':message.assessmentOverride?'Assessment process':tutorPersona(message.tutorRole??role).title}<span className="tutor-reply-kind">{message.mode==='ai'?'AI reply':'Course guide'}</span></>:'YOU'}</div>
          <div className="chat-message-text">{message.text.split('\n').map((line,index)=><p key={index}>{line||'\u00a0'}</p>)}</div>
          {message.role==='guide'&&<button type="button" className="text-link" onClick={()=>speakingId===message.id?stopVoice():void playVoice(message.id,message.text)}>{speakingId===message.id?'Stop this voice':'Hear this reply'}</button>}
          {message.practice&&<div className={`tutor-practice ${message.practice.stage==='feedback'?'has-feedback':''}`} role="group" aria-label="Ungraded practice choices">
            {message.practice.options.map((option,index)=><button type="button" key={index} className={message.practice?.stage==='feedback'&&message.practice.selectedIndex===index?'chosen':''} disabled={busy||message.practice?.stage==='feedback'||message.id!==latestPracticeMessage?.id} onClick={()=>{void send(undefined,`I choose ${index===0?'A':'B'}.`,'scenario',{scenarioId:message.practice!.scenarioId,choiceIndex:index});}}><span>{index===0?'A':'B'}</span>{option}{message.practice?.stage==='feedback'&&message.practice.selectedIndex===index&&<Check size={15}/>}</button>)}
            <small>Fictional, optional and ungraded. No assessment or completion record changes.</small>
          </div>}
          {Boolean(message.feedback?.length)&&<details className="tutor-feedback"><summary>Approved explanations for your submitted assessment ({message.feedback!.length})</summary><p className="small-text">These are the explanations released on submission. Selected answers are not retained, so this is not a reconstruction of your item-by-item mistakes.</p>{message.feedback?.map(item=><div key={item.questionId}><strong>{item.questionId}</strong><p>{item.feedback}</p></div>)}</details>}
          {message.notice&&<p className="small-text">{message.notice}</p>}
          {Boolean(message.lessonLinks?.length)&&<div className="chat-sources">{message.lessonLinks?.map(link=><Link key={link.id} href={link.url}><BookOpen size={12}/>{link.title}<ArrowUpRight size={11}/></Link>)}</div>}
          {Boolean(message.sources?.length)&&<details className="tutor-source-details"><summary>{message.sources!.length} course {message.sources!.length===1?'source':'sources'}</summary><div className="chat-sources">{message.sources?.map(source=><a key={source.id} href={source.url} target="_blank" rel="noopener noreferrer"><BookOpen size={12}/>{source.id} · {source.title}<ExternalLink size={11}/></a>)}</div></details>}
        </div>;})}
        {busy&&<div className="guide-thinking" role="status"><span/><span/><span/>{role==='assessment_tutor'?'Checking your saved course records…':role==='practice_coach'?'Finding the practice guidance…':'Finding a clear explanation…'}</div>}
        {error&&<ErrorPanel message={error}/>}
        {errorLink&&<Link className="text-link" href={errorLink.url}>{errorLink.title}<ArrowUpRight size={14}/></Link>}
        {usageNotice&&<p className="small-text" role="status">{usageNotice}</p>}
        {voiceError&&<p className="small-text" role="status">{voiceError}</p>}<div ref={bottom}/>
      </div>
      <form className="chat-composer" onSubmit={send}>
        <label className="sr-only" htmlFor="tutor-question">Your educational question</label>
        <textarea id="tutor-question" value={input} onChange={event=>setInput(event.target.value)} rows={2} maxLength={1200} disabled={busy} placeholder={placeholder??(pendingPractice?'Choose A or B, or ask another question…':role==='assessment_tutor'?'What would you like to check?':'What would you like to understand?')} aria-describedby="tutor-input-help" onKeyDown={event=>{if(event.key==='Enter'&&!event.shiftKey&&!event.nativeEvent.isComposing){event.preventDefault();void send();}}}/>
        <button className="icon-button send-button" type="submit" disabled={busy||!input.trim()} aria-label="Send question"><ArrowUpRight size={23}/></button>
      </form>
      <p className="chat-disclaimer" id="tutor-input-help">Up to 1,200 characters. Shift + Enter for a new line. Educational guidance, not diagnosis, treatment, legal advice or emergency support. <Link href="/support">Find personal support.</Link></p>
    </div>
  </div>;
}

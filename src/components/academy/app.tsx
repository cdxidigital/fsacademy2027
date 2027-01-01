'use client';
import Link from '@/lib/next-compat';
import {lazy,Suspense,useCallback,useEffect,useMemo,useRef,useState} from 'react';
import {useRouter} from '@/lib/next-compat';
import {ArrowRight,ArrowUpRight,BookOpen,Check,CreditCard,ExternalLink,Home,Menu,MessageCircle,ShieldCheck,X} from 'lucide-react';
import {AcademyContext,Brand,ButtonLink,Modal,Loading,ErrorPanel} from './ui';
import {Landing,Library,Course,About} from './marketing';
import {MotionDirector, LiveSky} from './motion';
import {DemoPage,DemoBanner} from './demo';
import {Dashboard,Onboarding,Orientation,LessonView,Assessment,ProgressPage} from './learning';
import {TogetherPage} from './together';
import {Pricing,AuthPage,Account} from './membership';
import {LeaveSession} from './secure-account';
import {FeedbackBox} from './feedback';
import {request,post,resetLearnerExpectation,type Catalog,type Me} from '@/lib/academy/types';
const Manage=lazy(()=>import('./manage'));
const Tutor=lazy(()=>import('./tutor'));
const BusinessPlanner=lazy(()=>import('./business'));
const Resources=lazy(()=>import('./resources').then(m=>({default:m.Resources})));
const Support=lazy(()=>import('./resources').then(m=>({default:m.Support})));
const Legal=lazy(()=>import('./resources').then(m=>({default:m.Legal})));
type Purchase={product:string;label:string;amount:number};
export default function AcademyApp({route,identity}:{route:string;identity:{name:string;email:string}|null}){
 const [retryKey,setRetryKey]=useState(0);
 const [catalog,setCatalog]=useState<Catalog|null>(null);const[me,setMe]=useState<Me|null>(null);const[loading,setLoading]=useState(true);const[loadError,setLoadError]=useState('');const[meError,setMeError]=useState('');const[meErrorCode,setMeErrorCode]=useState('');const[menuOpen,setMenuOpen]=useState(false);const[academyOpen,setAcademyOpen]=useState(false);const[ageGate,setAgeGate]=useState(false);const[ageGateChecked,setAgeGateChecked]=useState(false);const menuButton=useRef<HTMLButtonElement>(null);const academyMenu=useRef<HTMLDivElement>(null);const[toastMessage,setToastMessage]=useState('');const[purchase,setPurchase]=useState<Purchase|null>(null);const[checkoutBusy,setCheckoutBusy]=useState(false);const[checkoutError,setCheckoutError]=useState('');const[renewalConsent,setRenewalConsent]=useState(false);const router=useRouter();
 const learnerEpoch=useRef(0);
 const latestMeRequest=useRef(0);
 const refresh=useCallback(async()=>{
  const epoch=learnerEpoch.current;
  const sequence=++latestMeRequest.current;
  const current=()=>epoch===learnerEpoch.current&&sequence===latestMeRequest.current;
  try {
   const data=await request<Me>('/api/me');
   if(!current())return;
   setMe({...data,progress:data.progress||{completedLessonIds:[],passedAssessmentIds:[],xp:0}});
   setMeError('');
   setMeErrorCode('');
  }catch(error){
   // Superseded failures must not replace a newer success or trigger a false
   // "save failed" notice in a caller that already received its durable result.
   if(!current())return;
   const failure=error as {message?:string;data?:{code?:unknown}};
   setMeError(failure.message||'Your progress could not load.');
   setMeErrorCode(typeof failure.data?.code==='string'?failure.data.code:'');
   throw error;
  }
 },[]);
 const toast=useCallback((message:string)=>setToastMessage(message),[]);
 const checkout=useCallback((product:string,label:string,amount:number)=>{setPurchase({product,label,amount});setRenewalConsent(false);setCheckoutError('');},[]);
 const closePurchase=useCallback(()=>{if(!checkoutBusy)setPurchase(null)},[checkoutBusy]);
 useEffect(()=>{
  const epoch=++learnerEpoch.current;
  const sequence=++latestMeRequest.current;
  resetLearnerExpectation();
  setLoading(true);setLoadError('');setMe(null);setMeError('');setMeErrorCode('');
  Promise.allSettled([request<Catalog>('/api/catalog'),request<Me>('/api/me')]).then(([course,account])=>{
   if(epoch!==learnerEpoch.current)return;
   if(course.status==='fulfilled')setCatalog(course.value);
   else setLoadError(course.reason?.message||'The course library could not load.');
   // Initial/retry reads share the same ordering as explicit refreshes.
   if(sequence===latestMeRequest.current){
    if(account.status==='fulfilled'){setMe({...account.value,progress:account.value.progress||{completedLessonIds:[],passedAssessmentIds:[],xp:0}});setMeErrorCode('');}
    else if(identity){const failure=account.reason as {message?:string;data?:{code?:unknown}}|undefined;setMeError(failure?.message||'Your progress could not load.');setMeErrorCode(typeof failure?.data?.code==='string'?failure.data.code:'');}
   }
   setLoading(false);
  });
  try{if(sessionStorage.getItem('fsa:adult:v1')!=='yes')setAgeGate(true)}catch{setAgeGate(true)}
  setAgeGateChecked(true);
  return()=>{
   // Invalidate both view writes and the request helper's learner expectation.
   learnerEpoch.current+=1;latestMeRequest.current+=1;resetLearnerExpectation();
  };
 },[identity?.email,retryKey]);
 useEffect(()=>{setMenuOpen(false);setAcademyOpen(false);setPurchase(null);setCheckoutError('');setRenewalConsent(false)},[route]);
 useEffect(()=>{
  if(!identity)return;
  const page=(route.split('?')[0].split('#')[0]||'/');
  const key=`fsa:visit:${page}`;
  try{
    const last=Number(sessionStorage.getItem(key)||0);
    if(last&&Date.now()-last<30*60*1000)return;
    sessionStorage.setItem(key,String(Date.now()));
  }catch{/* the server still ignores a repeat of the same page */}
  void post('/api/visits',{path:page}).catch(()=>{try{sessionStorage.removeItem(key)}catch{}});
 },[identity?.email,route]);
 useEffect(()=>{if(!academyOpen)return;function close(event:MouseEvent){if(!academyMenu.current?.contains(event.target as Node))setAcademyOpen(false);}function onKey(event:KeyboardEvent){if(event.key==='Escape')setAcademyOpen(false);}document.addEventListener('mousedown',close);document.addEventListener('keydown',onKey);return()=>{document.removeEventListener('mousedown',close);document.removeEventListener('keydown',onKey);}},[academyOpen]);
 useEffect(()=>{if(!menuOpen)return;function closeOnEscape(event:KeyboardEvent){if(event.key==='Escape'){setMenuOpen(false);menuButton.current?.focus();}}document.addEventListener('keydown',closeOnEscape);return()=>document.removeEventListener('keydown',closeOnEscape)},[menuOpen]);
 useEffect(()=>{if(!toastMessage)return;const id=setTimeout(()=>setToastMessage(''),5500);return()=>clearTimeout(id)},[toastMessage]);
 useEffect(()=>{if(me?.profile){try{sessionStorage.setItem('fsa:adult:v1','yes')}catch{}setAgeGate(false)}},[me?.profile]);
 const acceptAge=useCallback(()=>{try{sessionStorage.setItem('fsa:adult:v1','yes')}catch{}setAgeGate(false)},[]);
 const context=useMemo(()=>({catalog,me,identity,loading,loadError,refresh,toast,checkout}),[catalog,me,identity,loading,loadError,refresh,toast,checkout]);
 const segment=route.split('/')[1]||'';const detailId=route.split('/')[2];
 const signedIn=Boolean(identity);
 const places=[
  {href:'/',title:'Home',icon:Home,match:['']},
  {href:'/library',title:'Lessons',icon:BookOpen,match:['library','courses','learn','assessment']},
  {href:'/tutor',title:'Questions',icon:MessageCircle,match:['tutor']},
  {href:'/pricing',title:'Prices',icon:CreditCard,match:['pricing']},
 ];
 const accountHere=['account','resources','business'].includes(segment);
const isApp=['dashboard','learn','assessment','tutor','progress','resources','account','business','together'].includes(segment);const noFooter=segment===''||isApp||['onboarding','login','signup','sign-out'].includes(segment);const isSubscription=!!purchase&&/_(monthly|yearly)$/.test(purchase.product);const isYearly=purchase?.product.endsWith('_yearly');const live=me?.billing?.mode==='live'&&me?.billing?.checkoutAvailable===true;const catalogDependent=['library','courses','dashboard','progress','tutor','resources'].includes(segment);
 async function pay(){if(!purchase)return;setCheckoutBusy(true);setCheckoutError('');try{const raw=purchase.product;const product=raw.startsWith('module:')?'module':raw.startsWith('check:')?'check':raw==='tutor_booster'||raw==='tutor_pack'?'tutor_pack':raw==='worksheets'?'toolkit':raw;const result=await post<{url?:string;granted?:boolean;charged?:boolean;message?:string}>('/api/billing/checkout',{product,moduleId:raw.startsWith('module:')?raw.split(':')[1]:undefined,assessmentId:raw.startsWith('check:')?raw.split(':')[1]:undefined,renewalConsent});if(result.granted){setPurchase(null);toast(result.message||(result.charged===false?'Opened on your account. Nothing was charged.':'Saved.'));await refresh();return;}if(!result.url||!/^https:\/\//.test(result.url))throw new Error('A secure checkout link is not yet available.');window.location.assign(result.url)}catch(e){setCheckoutError((e as Error).message)}finally{setCheckoutBusy(false)}}
 let page;
 if(route==='/')page=<Landing ready={ageGateChecked&&!ageGate} retryCatalog={()=>setRetryKey(value=>value+1)}/>;
 else if(segment==='library')page=<Library/>;
 else if(segment==='pricing')page=<Pricing/>;
 else if(segment==='courses')page=<Course id={detailId||'C01'}/>;
 else if(segment==='about')page=<About/>;
 else if(segment==='demo')page=<DemoPage/>;
 else if(segment==='login'||segment==='signup')page=<AuthPage mode={segment}/>;
 else if(segment==='onboarding')page=<Onboarding/>;
 else if(segment==='dashboard')page=<Dashboard/>;
 else if(segment==='learn')page=detailId==='orientation'?<Orientation/>:<LessonView id={detailId||'C01-L01'}/>;
 else if(segment==='assessment')page=<Assessment id={detailId||'C01-TEST'}/>;
 else if(segment==='progress')page=<ProgressPage/>;
 else if(segment==='together')page=<TogetherPage/>;
 else if(segment==='tutor')page=<Tutor/>;
 else if(segment==='account')page=<Account/>;
 else if(segment==='manage')page=<Manage/>;
 else if(segment==='resources')page=<Resources/>;
 else if(segment==='support')page=<Support/>;
 else if(segment==='privacy'||segment==='terms')page=<Legal type={segment}/>;
 else if(segment==='business')page=<BusinessPlanner/>;
 else if(segment==='sign-out')page=<LeaveSession signedIn={signedIn}/>;
 else page=<Landing ready={ageGateChecked&&!ageGate} retryCatalog={()=>setRetryKey(value=>value+1)}/>;
 return <AcademyContext.Provider value={context}><div className={`academy ${isApp?'learner-app':''} route-${segment||'home'}`}><LiveSky/><a href="#main" className="skip-link">Skip to content</a><header className="site-header"><div className="header-inner"><Brand discovery href="/"/><nav className="main-nav" aria-label="Places">{places.map(place=>{const on=place.match.includes(segment);return <Link key={place.title} href={place.href} className={on?'active':''} aria-current={on?'page':undefined}>{place.title}</Link>;})}</nav><div className="header-actions">{signedIn?<Link className={`login-link${accountHere?' active':''}`} href="/account" aria-current={accountHere?'page':undefined}>Account</Link>:segment==='signup'?<Link className="login-link" href="/login">Log in</Link>:segment==='login'?<Link className="login-link" href="/signup">Join beta</Link>:<><Link className="login-link" href="/login">Log in</Link><ButtonLink href="/signup" variant="small primary"><span className="header-cta-long">Join beta</span><span className="header-cta-short">Start</span><ArrowUpRight size={15}/></ButtonLink></>}<FeedbackBox page={route||'/'}/><a className="quick-exit" href="https://www.google.com" aria-label="Quick exit: open Google" title="Opens Google. Does not clear browsing history." onClick={e=>{e.preventDefault();window.location.replace('https://www.google.com')}}><ExternalLink size={15}/><span>Quick exit</span></a><MotionDirector routeKey={route} ready={ageGateChecked&&(!ageGate||['privacy','terms','support'].includes(segment))}/><button ref={menuButton} className="icon-button mobile-menu more-button" aria-controls="academy-mobile-nav" aria-label={menuOpen?'Close menu':'More'} aria-expanded={menuOpen} onClick={()=>setMenuOpen(v=>!v)}>{menuOpen?<X size={18}/>:<Menu size={18}/>}<span className="more-label">More</span></button></div></div>{menuOpen&&<nav id="academy-mobile-nav" className="mobile-nav" aria-label="More" onClick={event=>{if((event.target as HTMLElement).closest('a'))setMenuOpen(false)}}><span className="mobile-nav-label">More</span>{signedIn&&<Link href={me?.profile?'/dashboard':'/onboarding'}>My learning</Link>}{signedIn?<Link href="/account">Account</Link>:<><Link href="/login">Log in</Link><Link href="/signup">Join beta</Link></>}<Link href="/about">About</Link><Link href="/demo">Try a lesson</Link><Link href="/support">Support</Link><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link></nav>}</header><nav className="dock" aria-label="Places">{places.map(place=>{const on=place.match.includes(segment);const Icon=place.icon;return <Link key={place.title} href={place.href} className={on?'active':''} aria-current={on?'page':undefined}><Icon size={20} aria-hidden="true"/><span>{place.title}</span></Link>;})}</nav><DemoBanner/><main id="main" tabIndex={-1}>{loadError&&catalogDependent?<section className="page-section"><ErrorPanel message={loadError} retry={()=>setRetryKey(value=>value+1)}/></section>:(isApp||segment==='onboarding')&&meError&&!me?<section className="page-section"><ErrorPanel message={meError} retry={()=>refresh().catch(()=>{})}/>{meErrorCode==='demo_expired'&&<ButtonLink href="/demo">Restart or leave the demo<ArrowRight size={18}/></ButtonLink>}</section>:<>{loadError&&!catalogDependent&&segment!==''&&<div className="page-section compact-section"><ErrorPanel message={`The course library could not load. This page remains available. ${loadError}`} retry={()=>setRetryKey(value=>value+1)}/></div>}{isApp&&meError&&me&&<div className="page-section compact-section"><ErrorPanel message={`Your last loaded learning record is still available. Totals could not refresh: ${meError}`} retry={()=>refresh().catch(()=>{})}/>{meErrorCode==='demo_expired'&&<ButtonLink href="/demo">Restart or leave the demo<ArrowRight size={18}/></ButtonLink>}</div>}<Suspense key={`${route}:${me?.user?.userId||identity?.email||'visitor'}`} fallback={<Loading/>}>{page}</Suspense></>}</main>{!noFooter&&<footer className="site-footer"><div className="footer-main"><div className="footer-brand"><Brand glossy/><p>Curiosity. Confidence. Connection.</p><small>Inclusive education for a more curious, confident and connected you.</small></div><div><strong>Stay curious</strong><Link href="/library">Lessons</Link><Link href="/pricing">Prices</Link><Link href="/about">Our approach</Link></div><div><strong>Your space</strong><Link href="/dashboard">My learning</Link><Link href="/together">Learn together</Link><Link href="/tutor">Questions</Link><Link href="/progress">My progress</Link><Link href="/demo">Try the demo</Link></div><div><strong>A little support</strong><Link href="/support">Find support</Link><Link href="/privacy">Privacy & your data</Link><Link href="/terms">Terms of learning</Link></div></div><div className="footer-bottom"><span>© 2026 fleshsesh academy.</span><p>Adult education, 18+. Non-accredited completion certificates.<br/>{me?.billing?.mode==='live'?'Lessons, films and spoken teachings · Learn at your own pace.':'Public beta · Lessons, films and spoken teachings · Specialist release reviews pending.'}</p><span className="footer-signoff">SEXUALITY<br/>CONSENT · COMMUNICATION<br/>WELLBEING</span></div></footer>}<div className={`toast ${toastMessage?'show':''}`} role="status" aria-live="polite">{toastMessage&&<><Check size={18}/><span>{toastMessage}</span><button className="icon-button" onClick={()=>setToastMessage('')} aria-label="Dismiss notification"><X size={15}/></button></>}</div>{ageGate&&!['privacy','terms','support'].includes(segment)&&<Modal title="Adult learning space" onClose={acceptAge} closeable={false}><div className="age-brand"><img src="/brand/wordmark-lockup-light.png" width={819} height={319} alt="fleshsesh academy"/><span className="age-declaration">18+</span></div><span className="eyebrow">CURIOSITY. CONFIDENCE. CONNECTION.</span><h2>Made for adults.<br/><em>Designed for you.</em></h2><p>fleshsesh academy is a consent-focused learning space about bodies, connection and sexual wellbeing. Please confirm that you’re 18 or older.</p><button className="button primary full" onClick={acceptAge}>I’m 18 or older. Let’s explore.<ArrowRight size={18}/></button><a className="age-leave" href="https://www.google.com">I’m under 18 · Leave the Academy</a><p className="microcopy">This is an age declaration, not identity verification. <Link href="/privacy">Your privacy</Link> matters here.</p></Modal>}{purchase&&<Modal title="Review Academy access" onClose={closePurchase} closeable={!checkoutBusy}><span className="eyebrow">{live?'MAKE ROOM FOR YOUR LEARNING':'PROPOSED PRICE · NO CARD'}</span><h2>{purchase.label.split(' · ')[0]}</h2><div className="checkout-total"><span>Total in AUD</span><strong>A${purchase.amount}<small>{isSubscription?` / ${isYearly?'year':'month'}`:' once'}</small></strong></div><p>{!live?'This is the proposed launch price. Nothing is billed during the beta, and no card details are collected.':isSubscription?`Billed ${isYearly?'annually':'monthly'}. Renews at A$${purchase.amount} each ${isYearly?'year':'month'} until cancelled. Manage future renewal in your account. Access continues to the end of the paid period.`:'A single purchase for the named learning benefit. No recurring charge or automatic repurchase.'}</p>{!live&&<div className="notice"><ShieldCheck size={21}/><div><strong>Nothing is charged.</strong><p>{isSubscription?'Confirming opens this plan until the period ends. Cancel renewal from your account. Close this to stay with the free chapter.':'Confirming opens this item on your account. Close this to keep learning without it.'}</p></div></div>}{live&&isSubscription&&<label className="check-field"><input type="checkbox" checked={renewalConsent} onChange={e=>setRenewalConsent(e.target.checked)}/><span>I agree to the recurring price and billing period above.</span></label>}{checkoutError&&<ErrorPanel message={checkoutError}/>}<div className="checkout-actions">{!identity?<ButtonLink href="/signup">Create my free profile<ArrowRight size={17}/></ButtonLink>:!me?.profile?<ButtonLink href="/onboarding">Set up my learner profile<ArrowRight size={17}/></ButtonLink>:live?<button className="button primary full" onClick={pay} disabled={checkoutBusy||(isSubscription&&!renewalConsent)}>{checkoutBusy?'Opening secure checkout…':'Continue to secure checkout'}<CreditCard size={18}/></button>:<button className="button primary full" onClick={pay} disabled={checkoutBusy}>{checkoutBusy?'Opening…':isSubscription?'Open this plan':'Open this in the beta'}<ArrowRight size={18}/></button>}</div><p className="microcopy">{live?'Payment handled by the connected provider. Your card details are never collected in this form.':'Proposed launch pricing. Live payments need provider connection and business acceptance.'}</p></Modal>}</div></AcademyContext.Provider>
}

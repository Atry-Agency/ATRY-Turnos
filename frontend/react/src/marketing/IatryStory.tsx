import {LibraryIcon} from '../ui/LibraryIcon';
import {ChatBubble} from '../iatry/shared/ChatBubble';
import {OperationPreview,ConfirmationReply,AgendaInterval} from '../iatry/shared/OperationCard';
import {useEffect,useRef,useState} from 'react';
import {LiquidAvatar} from '../iatry/v3/LiquidAvatar';
import {PanelIcon} from '../iatry/v3/PanelIcon';
import {useCinemaScroll} from './useCinemaScroll';
import {useCinemaPresentation} from './useCinemaPresentation';
import {demoQuestions,publishedIatry} from './iatry-demo';
import '../iatry/v2/v2.css';
import '../iatry/v3/v3.css';
import './iatry-story.css';
const examples=(price:string)=>[
 {label:'Organizar',request:'Mañana descanso de 13 a 14. Bloqueame ese horario',interpret:'Mañana · de 13:00 a 14:00',reply:'Claro. Te preparo un descanso para mañana, de 13:00 a 14:00.',detail:'Así quedaría en tu agenda. Revisalo antes de confirmar.',result:'Descanso preparado',rows:['12:00 · Corte','13:00 — 14:00 · Descanso','14:30 · Barba']},
 {label:'Crear',request:`Agregame un servicio de barba de 20 minutos a ${price}`,interpret:`Barba · 20 minutos · ${price}`,reply:`¡Dale! Preparo un servicio de barba de 20 minutos a ${price}.`,detail:'Así quedaría en tu catálogo. Confirmalo si está todo bien.',result:'Servicio creado en la simulación',rows:['Barba','20 minutos',`${price}`]},
 {label:'Resolver',request:'Me voy de vacaciones la semana que viene',interpret:'Próxima semana · fechas por confirmar',reply:'¡Vamos a dejar esas vacaciones organizadas! Primero revisemos las fechas y los turnos de esa semana.',detail:'Estos son los turnos que conviene revisar antes de cerrar esos días. Vos elegís cómo seguir.',result:'Propuesta lista para revisar',rows:['Lunes — domingo · Vacaciones propuestas','Martes · 2 reservas para revisar','Jueves · 1 reserva para revisar']}
];
function DemoIllustration({kind,confirmed,price}:{kind:number;confirmed:boolean;price:string}){
 return <div className="iatry-demo-illustration" data-kind={kind} data-confirmed={confirmed} aria-label={kind===0?'Agenda ficticia: descanso de 13 a 14':kind===1?'Servicio ficticio: Barba, 20 minutos, '+price:'Semana ficticia de vacaciones con tres reservas para revisar'}>
 {kind===0?<><div className="iatry-demo-caption">Mañana <span>{confirmed?'Descanso simulado':'Vista previa'}</span></div><div className="iatry-demo-agenda"><div><time>12:00</time><span>Corte <small>30 min</small></span></div><AgendaInterval start="13:00" end="14:00" title="Descanso" verified={confirmed}/><div><time>14:30</time><span>Barba <small>20 min</small></span></div></div></>:kind===1?<><OperationPreview status={confirmed?'Agregado en la demo':'Nuevo servicio'} facts={{title:'Barba',kind:'service',rows:[{label:'Duración',value:'20 minutos'},{label:'Precio',value:price}]}}/></>:<><div className="iatry-demo-caption">Próxima semana <span>Propuesta · Fechas por confirmar</span></div><div className="iatry-demo-week">{['L','M','M','J','V','S','D'].map((day,i)=><div key={i} style={{animationDelay:`${i*55}ms`}}><span>{day}</span><i/>{i===1||i===3?<small>{i===1?'2':'1'}</small>:null}</div>)}</div><p className="iatry-demo-vacation-label">Vacaciones propuestas · 3 reservas para revisar</p><small>Ninguna reserva se cancela automáticamente.</small></>}
 </div>;
}
const successMessages=['¡Listo! Tu descanso quedó organizado en esta demostración.','¡Listo! Barba ya aparece en el catálogo de esta demostración.','Tu propuesta de vacaciones está lista para revisar. No cancelé ninguna reserva.'];
function SuccessReply({kind}:{kind:number}){return <ConfirmationReply>{successMessages[kind]}</ConfirmationReply>}
const chapters=['Despertar','Conocernos','Organizar','Crear','Resolver','Probar','Trabajar juntos'];
export function IatryStory({country='UY'}:{country?:'UY'|'PA'}){
 const price=country==='PA'?'USD 8':'UYU 400';
 const demos=examples(price);
 const [question,setQuestion]=useState(2);
 const example=demoQuestions[question];
 const chatBody=useRef<HTMLDivElement>(null),autoScrollUntil=useRef(0),follow=useRef(true),[following,setFollowing]=useState(true);
 const section=useRef<HTMLElement>(null),[paused,setPaused]=useState(false),[reduced,setReduced]=useState(()=>matchMedia('(prefers-reduced-motion: reduce)').matches),[choice,setChoice]=useState<number|null>(null),[step,setStep]=useState(0),[consult,setConsult]=useState(false);
 const [previewChapter,setPreviewChapter]=useState<number|null>(()=>new URLSearchParams(location.search).get('iatry')==='preview'?0:null);
 const {progress,playing,presentationPaused,selectChapter,togglePresentation}=useCinemaPresentation(section,paused||reduced||previewChapter!==null);
 const chapter=previewChapter??Math.min(6,Math.floor(progress*7)),phase=previewChapter!==null?2:Math.min(4,Math.floor((progress*7-chapter)*5));
 useEffect(()=>{follow.current=true;setFollowing(true)},[chapter]);
 useEffect(()=>{if(!follow.current||previewChapter!==null)return;const el=chatBody.current;if(el){autoScrollUntil.current=performance.now()+700;el.scrollTo({top:el.scrollHeight,behavior:reduced||paused?'instant':'smooth'})}},[phase,choice,step,consult,question,chapter,paused,reduced]);
 useEffect(()=>{const m=matchMedia('(prefers-reduced-motion: reduce)'),change=()=>setReduced(m.matches);m.addEventListener('change',change);return()=>m.removeEventListener('change',change)},[]);
 useEffect(()=>{
  let frame=0;
  function enter(){
   cancelAnimationFrame(frame);
   if(location.hash!=='#iatry')return;
   selectChapter(0);
   frame=requestAnimationFrame(()=>{
    const el=section.current;
    if(el&&location.hash==='#iatry')window.scrollTo({top:window.scrollY+el.getBoundingClientRect().top+1,behavior:'instant'});
   });
  }
  enter();
  window.addEventListener('hashchange',enter);
  return()=>{cancelAnimationFrame(frame);window.removeEventListener('hashchange',enter)};
 },[]);
 function go(index:number){
  if(previewChapter!==null){setPreviewChapter(index);return}
  selectChapter(index);
 }

 const [continued,setContinued]=useState(false);
 useCinemaScroll(section,previewChapter===null&&!reduced&&!continued&&chapter<5);
 function continuePage(){
  setContinued(true);
  const next=section.current?.querySelector<HTMLElement>('.iatry-cinema-availability');
  next?.focus({preventScroll:true});
  next?.scrollIntoView({block:'start',behavior:'instant'});
 }

 const current=chapter>=2&&chapter<=4?demos[chapter-2]:null;
 const panel=!!current||chapter===5;
 return <section id="iatry" ref={section} className="iatry-story" data-preview={previewChapter!==null||undefined} aria-label="IAtry Experience" data-chapter={chapter} data-autoplay={playing} data-presentation-paused={presentationPaused} data-motion-off={paused||reduced||undefined}>
 <div className="iatry-cinema"><div className="iatry-cinema-glow" aria-hidden="true"/>
 <header className="iatry-cinema-top"><a href="#iatry" onClick={e=>{e.preventDefault();go(0)}}>ATRY <span> / IAtry Experience</span></a><div className="iatry-cinema-playback">{previewChapter!==null?<a href="./descubrir.html#iatry">Ver presentación</a>:<><button type="button" onClick={togglePresentation} aria-pressed={presentationPaused} disabled={reduced} aria-label={presentationPaused?'Reanudar presentación':'Pausar presentación'}>{presentationPaused?'Reanudar presentación':playing?'Pausar presentación':'Pausar presentación'}</button><button type="button" aria-pressed={paused} onClick={()=>setPaused(x=>!x)}>{paused?'Activar movimiento':'Pausar movimiento'}</button></>}</div></header>
 <div className="iatry-cinema-content iatry-v3" data-energy-state={chapter===0||chapter===6?'rest':chapter===5?(choice===null?'interaction':step===0?'preparation':step===1?'confirmation':'success'):phase===4?'success':phase===3?'confirmation':phase>=1?'preparation':'interaction'} data-motion-off={paused||reduced||undefined}>
 <div className="iatry-cinema-orb" hidden={panel} data-panel={panel} ><LiquidAvatar/>{chapter===1&&<span className="iatry-greeting-waves" aria-hidden="true"><i/><i/><i/></span>}</div>
 {!panel?<div className="iatry-cinema-copy" key={chapter}>
 {chapter===0?<><p className="iatry-cinema-kicker">ALGO NUEVO ESTÁ DESPERTANDO</p><h2>Tu negocio está por conocer a alguien nuevo.</h2><p>Seguí bajando. Te está esperando.</p><button type="button" className="iatry-cinema-cta" onClick={()=>go(5)}>Probar con IAtry</button></>:chapter===1?<><h2>Hola, soy IAtry.</h2><p className="iatry-cinema-question">¿Trabajamos juntos?</p><p>Contame qué necesitás y te muestro cómo quedaría antes de aplicar un cambio.</p><button type="button" className="iatry-cinema-cta" onClick={()=>go(5)}>Probar con IAtry</button></>:<><h2>Vos hacé lo que mejor sabés.<br/><em>IAtry te ayuda con el resto.</em></h2><a className="iatry-cinema-cta" href="#planes">Quiero IAtry en mi negocio </a><p>Conocé los planes y elegí cómo empezar.</p><button className="iatry-cinema-link" type="button" onClick={()=>go(5)}>Volver a la demostración</button><button className="iatry-cinema-link" type="button" onClick={()=>go(0)}>Volver al inicio</button></>}
 </div>:<div className="iatry-cinema-panel iatry-v2-panel" key={current?.label||'interactive'}><div className="iatry-v2-top"><span className="iatry-v2-eyebrow"><LiquidAvatar/>IAtry</span><span className="iatry-demo-mode">Demostración</span></div>
 {current?<div ref={chatBody} onWheel={()=>{autoScrollUntil.current=0}} onTouchStart={()=>{autoScrollUntil.current=0}} onScroll={e=>{if(performance.now()<autoScrollUntil.current)return;const el=e.currentTarget;follow.current=el.scrollHeight-el.scrollTop-el.clientHeight<90;setFollowing(follow.current)}} tabIndex={0} aria-label="Mensajes de la demostración" className="iatry-cinema-demo iatry-cinema-chat iatry-cinema-scroll"><p className="iatry-cinema-kicker">{current.label}</p><div className="iatry-dialogue-thread iatry-chat-thread" role="log" aria-label="Conversación de demostración" aria-live="off"><ChatBubble speaker="user"><p>{current.request}</p></ChatBubble>{phase===0?<div className="iatry-chat-typing"><span/><span/><span/><small>IAtry está preparando una respuesta</small></div>:null}{phase>=1&&<ChatBubble key="interpret"><p>{current.reply}</p></ChatBubble>}{phase>=2&&<div className="iatry-dialogue-latest" key="proposal"><ChatBubble><p>{current.detail}</p></ChatBubble><DemoIllustration price={price} kind={chapter-2} confirmed={phase>=3}/></div>}{phase>=3&&<ChatBubble speaker="user" key="confirm"><p>{current.label==='Resolver'?'Sí, quiero revisar esas reservas.':'Sí, confirmo esta propuesta.'}</p></ChatBubble>}{phase>=4&&<div role="status" key="result"><SuccessReply kind={chapter-2}/></div>}</div></div>:<div ref={chatBody} onWheel={()=>{autoScrollUntil.current=0}} onTouchStart={()=>{autoScrollUntil.current=0}} onScroll={e=>{if(performance.now()<autoScrollUntil.current)return;const el=e.currentTarget;follow.current=el.scrollHeight-el.scrollTop-el.clientHeight<90;setFollowing(follow.current)}} tabIndex={0} aria-label="Conversación interactiva de demostración" className="iatry-cinema-demo iatry-cinema-scroll"><h2>Ahora te toca a vos.</h2><p>Probá cómo IAtry prepara una pausa, carga un servicio o resume tus reservas.</p><div className="iatry-cinema-examples">{['Organizar mi agenda','Crear un servicio','Consultar mi negocio'].map((label,i)=><button type="button" key={label} onClick={()=>{follow.current=true;setFollowing(true);setChoice(i);setStep(0);setConsult(i===2)}} aria-pressed={choice===i}><PanelIcon name={i===0?'calendar':i===1?'service-create':'store'}/>{label}<PanelIcon name="chevron"/></button>)}</div><button type="button" className="iatry-demo-vacation-button" onClick={()=>{follow.current=true;setFollowing(true);setChoice(2);setStep(0);setConsult(false)}}>También podés probar unas vacaciones </button><div aria-live="polite" className="iatry-cinema-guided iatry-chat-interactive" data-step={step}>{choice!==null&&(consult?<><div className="iatry-sample-questions" role="group" aria-label="Consultas de ejemplo">{demoQuestions.map((item,index)=><button key={item.id} type="button" aria-pressed={index===question} onClick={()=>setQuestion(index)}>{item.question}</button>)}</div>
 <ChatBubble speaker="user"><p>{example.question}</p></ChatBubble>
 <ChatBubble key={example.id}><p>{example.id==='services.list'?`Corte · 30 min · ${country==='PA'?'USD 15':'UYU 650'}. Barba · 20 min · ${price}.`:example.answer}</p></ChatBubble>
 <small>Datos ficticios. Las estadísticas están disponibles desde Negocio.</small></>:<><ChatBubble speaker="user"><p>{demos[choice].request}</p></ChatBubble><h3 key={'step-'+step}>{step===0?'Lo que entendí':step===1?'Revisá la propuesta':choice===2?'Revisión preparada':'Simulación completada'}</h3>{step===2?<SuccessReply kind={choice}/>:<ChatBubble key={'reply-'+step}><p>{step===0?demos[choice].reply:demos[choice].detail}</p></ChatBubble>}{step>0&&<DemoIllustration price={price} kind={choice} confirmed={step===2}/>}{step<2&&<button type="button" className="btn" onClick={()=>setStep(x=>x+1)}>{step===0?'Ver propuesta':choice===2?'Terminar revisión':'Confirmar simulación'}</button>}<small>Los cambios de este ejemplo no se guardan.</small></>)}</div></div>}
 {!following&&<button type="button" className="iatry-chat-latest" onClick={()=>{follow.current=true;setFollowing(true);autoScrollUntil.current=performance.now()+700;chatBody.current?.scrollTo({top:chatBody.current.scrollHeight,behavior:reduced||paused?'instant':'smooth'})}}>Ver últimos mensajes ↓</button>}</div>}
 </div>
 <footer className="iatry-cinema-bottom"><nav aria-label="Capítulos de IAtry">{chapters.map((c,i)=><button key={c} type="button" aria-label={c} aria-current={chapter===i?'step':undefined} onClick={()=>go(i)}><span/>{c}</button>)}</nav>{previewChapter===null&&<span><button type="button" className="iatry-cinema-continue" onClick={continuePage}>Seguir explorando<span aria-hidden="true"><LibraryIcon name="arrow-right"/></span></button></span>}</footer>
 </div>
 <div className="iatry-cinema-availability" tabIndex={-1}><strong>De tu agenda al cierre del día.</strong><ul className="iatry-value-cases">
 <li><button type="button" onClick={()=>go(2)}>Organizá tu agenda</button><p>Pedile «Mañana descanso de 13 a 14». Mirá cómo queda entre tus turnos antes de confirmar.</p></li>
 <li><button type="button" onClick={()=>go(4)}>Planificá tus vacaciones</button><p>Identificá los turnos que coinciden con tu ausencia. Vos decidís cuáles reprogramar.</p></li>
 <li><a href="#finanzas">Terminá el día con las cuentas claras</a><p>En el cierre guiado, repasá qué cobraste, qué quedó pendiente y cuánto efectivo hay en caja.</p></li>
 </ul><p>{publishedIatry.availability} {publishedIatry.writes}</p></div>
 </section>;
}

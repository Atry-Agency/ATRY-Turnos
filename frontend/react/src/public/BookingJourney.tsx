import {useEffect,useRef,type ReactNode} from 'react';
import type {AppPort} from '../app/port';
import {Button} from '../ui/primitives';
import {Icon} from '../ui/Icon';
import {PublicStaffAvatar} from './StaffAvatar';
import {Theme} from '../domain/theme';
import type {PublicBusiness,PublicPerson} from './contracts';
import './booking-journey.css';
/** Presentation only: the booking components retain all choices, quotes and submission logic. */
export function JourneyProgress({steps,current,onBack,locked}:{steps:string[];current:number;onBack:()=>void;locked:boolean}){
 const heading=useRef<HTMLDivElement>(null),previous=useRef(current);
 useEffect(()=>{if(previous.current===current)return;previous.current=current;heading.current?.focus({preventScroll:true});heading.current?.scrollIntoView({block:'start',behavior:'instant'})},[current]);
 return <div className="booking-journey-progress" ref={heading} tabIndex={-1}><div>{current>0?<Button variant="secondary" type="button" disabled={locked} onClick={onBack}>Volver</Button>:<span>Tu próxima visita</span>}<span>{current+1} de {steps.length} · {steps[current]}</span></div><ol aria-label="Etapas de tu reserva">{steps.map((step,i)=><li key={step} aria-current={i===current?'step':undefined} data-complete={i<current}><span className="booking-accessible-only">{step}</span></li>)}</ol></div>
}
export function JourneyScene({active,children,name}:{active:boolean;children:ReactNode;name:string}){
 const ref=useRef<HTMLElement>(null);
 useEffect(()=>{if(!active||matchMedia('(prefers-reduced-motion: reduce)').matches)return;const animation=ref.current?.animate([{opacity:.35,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:180,easing:'ease-out'});return()=>animation?.cancel()},[active]);
 return <section ref={ref} className="card booking-scene" hidden={!active} aria-label={name}>{children}</section>
}
export function ProfessionalChoice({people,businessId,port,selected,onChoose,disabled}:{people:PublicPerson[];businessId:string;port:AppPort;selected:string;onChoose:(id:string)=>void;disabled:boolean}){
 return (
  <div className="booking-professionals">
   {people.map(person=>(
    <button type="button" key={person.id} className="booking-professional" aria-pressed={selected===person.id} disabled={disabled} onClick={()=>onChoose(person.id)}>
     <PublicStaffAvatar person={person} businessId={businessId} port={port}/>
     <span className="booking-professional-copy"><strong>{person.name}</strong></span>
     <Icon name="checkcircle" port={port}/>
    </button>
   ))}
   <button type="button" className="booking-professional booking-professional-any" aria-pressed={!selected} disabled={disabled} onClick={()=>onChoose('')}>
    <span className="booking-any-avatar"><Icon name="users" port={port}/></span>
    <span className="booking-professional-copy">
     <strong>Cualquier profesional</strong>
     <small>Según el horario disponible</small>
    </span>
    <Icon name="checkcircle" port={port}/>
   </button>
  </div>
 );
}
export function BookingHandoff({title,detail,portrait,action,business,animate=false,transitionOnly=false}:{title:string;detail?:string;portrait?:ReactNode;action?:ReactNode;business:PublicBusiness;animate?:boolean;transitionOnly?:boolean}){
 const logo=Theme.effective(business,true).logo;
 return (
  <>
   {animate&&<div className="booking-scene-transition" aria-hidden="true">
    <span className="booking-scene-transition-curve"/>
    <div className="booking-scene-transition-content">
     <span className="booking-scene-transition-title"><span>{title}</span></span>
    </div>
    <span className="booking-scene-transition-brand">
     <img data-business-logo={Boolean(logo)||undefined} src={logo||'./assets/brand/atry.png'} alt="" width={28} height={28} onError={event=>{
      if(event.currentTarget.getAttribute('src')!=='./assets/brand/atry.png')event.currentTarget.src='./assets/brand/atry.png';
     }}/>
     <span>{business.name}</span>
    </span>
   </div>}
   {!transitionOnly&&<div className="booking-selection booking-handoff">
   {portrait&&<div className="booking-handoff-portrait">{portrait}</div>}
   <div className="booking-handoff-copy">
    <strong>{title}</strong>
    {detail&&<span>{detail}</span>}
   </div>
   {action}
   </div>}
  </>
 );
}

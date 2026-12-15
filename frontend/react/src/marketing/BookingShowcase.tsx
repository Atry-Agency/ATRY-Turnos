import {BookingPreview} from './ProductPreview';
import {ConfirmationShowcase} from './ConfirmationShowcase';
type ExampleTurn={person:number;service:string;start:string;duration:number};
export type ReceiptPreview={name:string;logo:string;primary:string;professional:string;portrait:string;turn?:ExampleTurn};
import {useEffect,useRef,useState} from 'react';
import {LogoCrop} from '../settings/LogoCrop';
import {SwapLabel} from './SwapLabel';
import {LiquidAvatar} from '../iatry/v3/LiquidAvatar';
import {PanelIcon} from '../iatry/v3/PanelIcon';
import type {CommercialCountry} from './pricing';
import './booking-showcase.css';

const defaultTeam=['Mateo','Lucía','Nicolás'];
const themes=[
 {name:'Violeta',primary:'#4754e6'},
 {name:'Rosa',primary:'#9e4266'},
 {name:'Salvia',primary:'#376851'},
 {name:'Arena',primary:'#805a38'},
];

export function BookingShowcase({country}:{country:CommercialCountry}){
 const [open,setOpen]=useState(false),[custom,setCustom]=useState(false),[run,setRun]=useState(0);
 const [name,setName]=useState(''),[theme,setTheme]=useState(themes[0]),[logo,setLogo]=useState(''),[error,setError]=useState('');
 const [cropSource,setCropSource]=useState(''),[originalLogo,setOriginalLogo]=useState('');
 const [team,setTeam]=useState(()=>defaultTeam.map(name=>({name,portrait:''})));
 const [turn,setTurn]=useState<ExampleTurn>();
 const [edited,setEdited]=useState(1);
 const index=turn?.person??edited;
 const preview:ReceiptPreview={
  name:name.trim()||'Estudio Aurora',logo,primary:theme.primary,turn,
  professional:team[index].name.trim()||defaultTeam[index],
  portrait:team[index].portrait||'./assets/landing/demo-professionals/'+['mateo','lucia','empleado-2'][index]+'.jpg',
 };
 const dialog=useRef<HTMLDialogElement>(null),frame=useRef<HTMLIFrameElement>(null);
 const source='./?demo=1&plan=2&source=reserva&showcase=1&country='+country+'#/reservar/demo-negocioplan2';
 useEffect(()=>{
  const panel=dialog.current;
  if(!open||!panel)return;
  panel.showModal();
  const overflow=document.body.style.overflow;
  document.body.style.overflow='hidden';
  return()=>{panel.close();document.body.style.overflow=overflow};
 },[open]);
 useEffect(()=>{
  if(!open)return;
  const target=frame.current?.contentWindow;
  function send(){
   target?.postMessage({
    type:'atry-showcase-theme',view:'reservas',name:name.trim()||'Estudio Aurora',logo,team,
    theme_config:{version:1,primary:theme.primary},
   },location.origin);
  }
  const timer=setTimeout(send,180);
  const retry=setInterval(send,900);
  function receive(event:MessageEvent){
   if(event.origin!==location.origin||event.source!==target)return;
   if(event.data?.type==='atry-showcase-confirmed'){
    const {person,service,start,duration}=event.data;
    if(Number.isInteger(person)&&team[person]&&typeof service==='string'&&typeof start==='string'&&Number.isFinite(Date.parse(start))&&Number.isFinite(duration)&&duration>0&&duration<=1440)
     setTurn({person,service,start,duration});
   }
   if(event.data?.type==='atry-booking-showcase-close')setOpen(false);
   if(event.data?.type==='atry-showcase-ready')send();
   if(event.data?.type==='atry-showcase-applied')clearInterval(retry);
  }
  window.addEventListener('message',receive);
  return()=>{clearTimeout(timer);clearInterval(retry);window.removeEventListener('message',receive)};
 },[open,run,name,theme,logo,team]);
 function launch(personalized:boolean){
  setCropSource('');setCustom(personalized);setOpen(true);
 }
 function selectImage(file:File|undefined,apply:(src:string)=>void){
  if(!file)return;
  setError('');
  if(!['image/png','image/jpeg','image/webp'].includes(file.type)||file.size>2*1024*1024){
   setError('Elegí un PNG, JPG o WebP de hasta 2 MB.');return;
  }
  const reader=new FileReader();
  reader.onload=()=>{
   const src=String(reader.result);
   const image=new Image();
   image.onload=()=>apply(src);
   image.onerror=()=>setError('No pudimos leer esa imagen.');
   image.src=src;
  };
  reader.onerror=()=>setError('No pudimos leer esa imagen.');
  reader.readAsDataURL(file);
 }

 function editProfessional(index:number,update:Partial<(typeof team)[number]>){
  setEdited(index);
  setTeam(previous=>previous.map((person,i)=>i===index?{...person,...update}:person));
 }

 return <><section id="reserva-en-vivo" className="booking-showcase wrap" aria-labelledby="booking-showcase-title">
  <div className="booking-showcase-intro">
   <h2 id="booking-showcase-title">Reservá como lo haría tu cliente.</h2>
   <p>Elegí con quién atenderte, qué hacerte y cuándo ir. Sumá tu logo, elegí un color y mirá cómo recibe tu cliente el comprobante.</p>
   <div className="booking-story-actions"><button type="button" className="button cta-premium" aria-label="Probá una reserva" onClick={()=>launch(false)}><SwapLabel primary="Probá una reserva" secondary="Elegí tu turno"/></button><a className="text-link" href="#despues-de-reservar">Mirá qué pasa después</a>
    <a className="text-link" href={'./?demo=1&plan=2&source=visita&country='+country+'#/reservar/demo-negocioplan2'}>Combiná hasta 6 servicios en una visita</a></div>
  </div>
  <figure>
   <BookingPreview name={preview.name} logo={logo} team={team} primary={theme.primary}/>
   <figcaption><span>Demo con datos ficticios</span><button type="button" className="text-link" onClick={()=>launch(true)}>Personalizá la reserva</button></figcaption>
  </figure>
  {open&&<dialog ref={dialog} className="booking-demo-dialog iatry-v3" data-custom={custom||undefined} data-energy-state="interaction" aria-labelledby="booking-demo-title" onCancel={event=>{event.preventDefault();setOpen(false)}}>
   <header className="iatry-v2-top"><div className="iatry-v2-eyebrow"><LiquidAvatar/><div><h2 id="booking-demo-title">{custom?'Tu marca en la reserva':'Experiencia de reserva'}</h2><p>Demo con datos ficticios</p></div></div><button className="booking-demo-close" type="button" onClick={()=>setOpen(false)} aria-label="Cerrar experiencia"><PanelIcon name="close"/></button></header>
   <iframe key={run} ref={frame} title="Reserva de ejemplo en ATRY Turnos" src={source} sandbox="allow-scripts allow-same-origin allow-forms allow-downloads"/>
   <footer>
    <div className="booking-demo-actions">
     <button type="button" className="cta-premium" aria-expanded={custom} aria-label={custom?'Ocultar personalización':'Personalizar mi reserva'} onClick={()=>setCustom(show=>!show)}>
      {custom?<SwapLabel primary="Ocultar personalización" secondary="Mirá cómo quedó"/>:<SwapLabel primary="Personalizar mi reserva" secondary="Hacela tuya"/>}
     </button>
     <button type="button" onClick={()=>{setTurn(undefined);setRun(value=>value+1)}}>Empezar de nuevo</button>
    </div>
    {custom&&cropSource&&<div className="booking-demo-crop"><LogoCrop source={cropSource} onError={setError} onCancel={()=>setCropSource('')} onApply={next=>{
     setLogo(next);setOriginalLogo(cropSource);setCropSource('');
    }}/></div>}
    {custom&&!cropSource&&<div className="booking-demo-brand">
     <label>Nombre del negocio<input value={name} onChange={event=>setName(event.target.value)} placeholder="Estudio Aurora" maxLength={28}/></label>
     <div className="booking-demo-logo">
      {logo?<img alt="" src={logo}/>:<span aria-hidden="true"><PanelIcon name="store"/></span>}
      <label className="booking-demo-upload">{logo?'Cambiar logo':'Cargar logo'}<input aria-label="Logo" type="file" accept="image/png,image/jpeg,image/webp" onChange={event=>{selectImage(event.currentTarget.files?.[0],setCropSource);event.currentTarget.value=''}}/></label>
      {logo&&<button type="button" onClick={()=>{setError('');setCropSource(originalLogo||logo)}}>Ajustar</button>}
      {logo&&<button type="button" onClick={()=>{setLogo('');setOriginalLogo('')}}>Quitar</button>}
     </div>
     <div className="booking-demo-palettes" role="group" aria-label="Colores de la reserva">{themes.map(item=><button key={item.name} type="button" aria-pressed={item===theme} onClick={()=>setTheme(item)}><i style={{background:item.primary}}/>{item.name}</button>)}</div>
     <details className="booking-demo-team">
      <summary>Personalizar profesionales</summary>
      <div className="booking-demo-team-grid">{team.map((person,index)=><div className="booking-demo-person" key={index}>
       <div className="booking-demo-logo">
        {person.portrait?<img src={person.portrait} alt=""/>:<span aria-hidden="true"><PanelIcon name="users"/></span>}
        <label className="booking-demo-upload">{person.portrait?'Cambiar foto':'Cargar foto'}<input aria-label={'Foto de '+defaultTeam[index]} type="file" accept="image/png,image/jpeg,image/webp" onChange={event=>{selectImage(event.currentTarget.files?.[0],portrait=>editProfessional(index,{portrait}));event.currentTarget.value=''}}/></label>
        {person.portrait&&<button type="button" aria-label={'Restaurar foto de '+defaultTeam[index]} onClick={()=>editProfessional(index,{portrait:''})}>Restaurar</button>}
       </div>
       <label>Nombre<input aria-label={'Nombre de '+defaultTeam[index]} value={person.name} placeholder={defaultTeam[index]} maxLength={32} onChange={event=>editProfessional(index,{name:event.target.value})}/></label>
      </div>)}</div>
     </details>
    </div>}
    {custom&&error&&<p className="booking-demo-error" role="alert">{error}</p>}
    {!cropSource&&<button className="booking-see-receipt" type="button" onClick={()=>{
     setOpen(false);
     requestAnimationFrame(()=>document.querySelector('.confirmation-device-preview')?.scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'}));
    }}>{turn?'Ver mi comprobante en el celular':'Ver un comprobante de ejemplo'}</button>}
   </footer>
  </dialog>}
 </section><ConfirmationShowcase country={country} preview={preview}/></>;
}

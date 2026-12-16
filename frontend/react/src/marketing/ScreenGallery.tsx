import {useFrameSize} from './useFrameSize';
import {useEffect,useRef,useState} from 'react';
import {LibraryIcon} from '../ui/LibraryIcon';
import {FinancePreview,VisitPreview} from './ProductPreview';
const screens={panel:{label:'INICIO',title:'Inicio',icon:'house',caption:'Próximos turnos y actividad del negocio. Una primera mirada para saber por dónde empezar. Resumen y estadísticas desde Negocio.'},agenda:{label:'AGENDA',title:'Agenda',icon:'calendar-days',caption:'Día, semana y mes. Encontrá cada turno y filtrá por profesional según tu plan. Los horarios disponibles se comprueban al reservar.'},reservas:{label:'RESERVAS',title:'Reservas',icon:'calendar-check-2',caption:'Elegí con quién atenderte y seguí al próximo paso con una transición que reconoce tu elección. Si el negocio habilita visitas combinadas, podés coordinar hasta seis servicios en el mismo turno.'},finanzas:{label:'FINANZAS Y CAJA',title:'Finanzas',icon:'wallet',caption:'Compará lo que entró y lo que gastaste. Al cerrar la caja, IAtry te guía para revisar cada cobro.'}};
type Screen=keyof typeof screens;
const bookingAnchor='#pantallas-de-reservas';
function initialScreen():Screen{return location.hash===bookingAnchor?'reservas':'panel'}

export function ScreenGallery({country='UY'}:{country?:'UY'|'PA'}){const [selected,choose]=useState<Screen>(initialScreen),buttons=useRef<(HTMLButtonElement|null)[]>([]),keys=Object.keys(screens) as Screen[];
 const [expanded,setExpanded]=useState(false);
 const {ref:viewport,style}=useFrameSize(1220);
 const booking=selected==='reservas',finance=selected==='finanzas';
 const path=booking?'/reservar/demo-negocioplan2':'/app/'+(selected==='panel'?'inicio':selected);
 const base='./?demo=1&plan=2&country='+country+(booking?'&source=reserva':'');
 const frame=useRef<HTMLIFrameElement>(null);
 useEffect(()=>{
  function receive(event:MessageEvent){
   if(event.origin!==location.origin||event.source!==frame.current?.contentWindow)return;
   if(event.data?.type==='atry-booking-showcase-close'){buttons.current[2]?.focus();return}
   if(!booking&&event.data?.type==='atry-showcase-ready')frame.current?.contentWindow?.postMessage({type:'atry-showcase-theme',name:'Estudio Aurora',view:'panel',theme_config:{version:1,primary:'#4754E6'}},location.origin);
  }
  window.addEventListener('message',receive);
  return()=>window.removeEventListener('message',receive);
 },[booking]);
 useEffect(()=>{
  const showBooking=()=>{if(location.hash===bookingAnchor)void choose('reservas')};
  window.addEventListener('hashchange',showBooking);
  return ()=>window.removeEventListener('hashchange',showBooking);
 },[]);
return <><div id="pantallas-de-reservas" className="screen-tabs" role="tablist" aria-label="Explorar pantallas del producto">{keys.map((key,i)=><button key={key} ref={node=>{buttons.current[i]=node}} role="tab" id={'tab-'+key} aria-controls="screen-panel" aria-selected={selected===key} data-screen={key} tabIndex={selected===key?0:-1} onClick={()=>void choose(key)} onKeyDown={e=>{if(!['ArrowRight','ArrowLeft','Home','End'].includes(e.key))return;e.preventDefault();const index=e.key==='Home'?0:e.key==='End'?keys.length-1:(i+(e.key==='ArrowRight'?1:-1)+keys.length)%keys.length;buttons.current[index]?.focus();void choose(keys[index])}}><LibraryIcon name={screens[key].icon}/><span>{screens[key].title}</span></button>)}</div><div className="product-view" data-expanded={expanded} role="tabpanel" id="screen-panel" aria-labelledby={'tab-'+selected} tabIndex={0}><div className="browser-bar"><span aria-hidden="true">● ● ●</span><span data-screen-label>ATRY TURNOS / {screens[selected].label}</span><button className="gallery-expand" aria-expanded={expanded} aria-controls="gallery-viewport" onClick={()=>setExpanded(!expanded)}>{expanded?'Reducir':'Ampliar'}</button></div>
 <div id="gallery-viewport" ref={viewport} className="gallery-viewport">
 <div className="gallery-desktop" style={expanded?undefined:style}>
 {finance?<FinancePreview country={country}/>:<iframe className="product-demo-frame" ref={frame} key={base+path} title={'Demo interactiva de '+screens[selected].label} src={base+'&showcase=1&gallery='+selected+'#'+path} sandbox="allow-scripts allow-same-origin allow-forms" loading="lazy" referrerPolicy="no-referrer"/>}
 </div></div>
 </div><div className="screen-caption"><p data-screen-caption aria-live="polite">{screens[selected].caption}</p><div><span>Demo interactiva · Datos ficticios</span>{(finance||booking)&&<a href={finance?'#finanzas':'#reserva-en-vivo'} data-screen-full>{finance?'Ver cierre':'Personalizar'} <LibraryIcon className="marketing-icon" name="chevron-down"/></a>}</div></div>{booking&&<section className="booking-gallery-review" aria-labelledby="booking-gallery-review-title">
 <div>
  <h3 id="booking-gallery-review-title">Varios servicios, una sola visita.</h3>
  <p>Si activás las visitas combinadas, tu cliente elige hasta seis servicios distintos y decide el orden. ATRY busca horarios consecutivos con profesionales disponibles y muestra el recorrido antes de confirmar.</p>
  <div className="booking-gallery-links">
  <a className="button" href="#reserva-en-vivo">Probá la reserva completa</a>
  <a className="text-link" href={'./?demo=1&plan=2&source=visita'+(country==='PA'?'&country=PA':'')+'#/reservar/demo-negocioplan2'}>Probá una visita combinada</a>
  <a className="text-link" href="#despues-de-reservar">Mirá el comprobante</a>
  </div>
 </div>
 <VisitPreview/>
 </section>}</>}

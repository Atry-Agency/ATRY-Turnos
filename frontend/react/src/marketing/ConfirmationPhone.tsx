import type {ReceiptPreview} from './BookingShowcase';
import type {CSSProperties} from 'react';
import {useLayoutEffect,useRef} from 'react';
import {CalendarIcon} from '../calendar/CalendarIcon';
import googleLogo from '../calendar/assets/google-calendar.svg';
import appleLogo from '../calendar/assets/apple-calendar.jpg';
/** Display-only editorial fixture. No booking, export, or authenticated operations. */
export function ConfirmationPhone({active,country='UY',preview}:{active:number;country?:'UY'|'PA';preview?:ReceiptPreview}){
 const {name='Estudio Aurora',professional='Lucía',logo,portrait,primary,turn}=preview??{};
 const timeZone=country==='PA'?'America/Panama':'America/Montevideo';
 const date=turn?new Date(turn.start):null;
 const day=date?.toLocaleDateString('es',{timeZone,day:'2-digit'})??'01';
 const month=date?.toLocaleDateString('es',{timeZone,month:'short'}).replace('.','').toUpperCase()??'NOV';
 const clock=new Intl.DateTimeFormat('es',{timeZone,hour:'2-digit',minute:'2-digit',hourCycle:'h23'});
 const hours=date&&turn?clock.format(date)+' – '+clock.format(date.getTime()+turn.duration*60000):'10:00 – 10:30';
 const service=turn?.service??'Corte de pelo';
 const frame=useRef<HTMLDivElement>(null);useLayoutEffect(()=>{const el=frame.current;if(!el)return;const update=()=>el.style.setProperty('--receipt-scale',String(el.getBoundingClientRect().width/390));update();const observer=new ResizeObserver(update);observer.observe(el);return()=>observer.disconnect()},[]);return <div ref={frame} className="receipt-phone" role="img" style={{'--receipt-accent':primary} as CSSProperties} aria-label={`Reserva de ejemplo en ${name}. ${service} con ${professional}, ${day} ${month}, ${hours}. Calendario y ubicación.`}>
<div className="receipt-phone-island" aria-hidden="true"/><div className="receipt-phone-screen" aria-hidden="true">
<div className="receipt-brand">ATRY TURNOS</div><div className="receipt-status"><span>✓</span> TU RESERVA ESTÁ CONFIRMADA</div>
<h3>Todo listo para tu<br/>próxima visita.</h3><p className="receipt-intro">Te esperamos en {name}.<br/>Aquí tenés los detalles de tu turno.</p>
<div className={'receipt-card'+(active===0?' receipt-highlight':'')}><div className="receipt-business"><div><small>TU TURNO</small><h4>{name}</h4><p>{service}</p><span className="receipt-professional"><i>{portrait?<img src={portrait} alt=""/>:<CalendarIcon name="user"/>}</i>con {professional}</span></div><div className="receipt-business-logo"><img src={logo||'./assets/brand/atry.png'} data-custom={logo?'true':undefined} alt="" width="38" height="38"/></div></div>
<div className="receipt-date"><div><strong>{day}</strong><span>{month}</span></div><div><small>HORARIO</small><b> {hours}</b><span>Hora de {country==='PA'?'Panamá':'Uruguay'}</span></div></div>
<div className={'receipt-location'+(active===2?' receipt-highlight':'')}><div className="receipt-address"><CalendarIcon name="pin"/><div><small>UBICACIÓN</small><p>{country==='PA'?'Ciudad de Panamá':<>Plaza Independencia,<br/>Montevideo</>}</p></div><span className="receipt-directions">Cómo llegar</span></div>{country==='UY'&&<div className="receipt-map"><img src="./assets/landing/confirmacion-mapa.png" alt="" width="316" height="51" loading="lazy"/><span>© OpenStreetMap</span></div>}</div></div>
<div className={'receipt-calendars'+(active===1?' receipt-highlight':'')}><header><CalendarIcon name="calendar"/><div><small>SUMALO A TU CALENDARIO</small><p>No te olvides de tu turno.</p></div></header><div className="receipt-providers">{[[googleLogo,'Google Calendar'],[appleLogo,'Apple Calendar']].map(([logo,name])=><div key={name}><img src={logo} alt="" width="26" height="26"/><span>{name}</span><CalendarIcon name="calendar"/></div>)}</div></div>
<div className="receipt-done">Listo, gracias</div><div className="receipt-home-indicator"/></div></div>}

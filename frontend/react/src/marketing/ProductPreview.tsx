import {useState,type CSSProperties} from 'react';
import {LibraryIcon} from '../ui/LibraryIcon';
import {LiquidAvatar} from '../iatry/v3/LiquidAvatar';
import {regionalDay} from '../domain/region';
import {financeMoney} from '../finance/model';
import {exampleJobs} from './example-jobs';
import type {CommercialCountry} from './pricing';
import '../public/booking-cards.css';
import './product-preview.css';

const photos=['mateo','lucia','empleado-2'].map(file=>'./assets/landing/demo-professionals/'+file+'.jpg');
const professionals=['Mateo','Lucía','Nicolás'];
function Portrait({index,src}:{index:number;src?:string}){
 return <span className="staff-avatar staff-photo-avatar"><img src={src||photos[index]} alt="" width={48} height={48}/></span>;
}

export function BalancePreview({country}:{country:CommercialCountry}){
 const pa=country==='PA',region={country,timezone:pa?'America/Panama':'America/Montevideo',currency:pa?'USD' as const:'UYU' as const};
 const jobs=exampleJobs(country,regionalDay(new Date(),region));
 const [selected,setSelected]=useState([true,true,false]);
 const total=jobs.reduce((sum,job,i)=>sum+(selected[i]?Number(job.pending_minor):0),0);
 return <div className="product-sample">
  <div className="sample-title">
   <span className="iatry-v3"><LiquidAvatar/></span>
   <div><strong>Cerremos la caja</strong>
   <small>Marcá los cobros para probar el balance.</small></div>
  </div>
  {jobs.map((job,i)=>{

   const detail=<span><strong>{job.customer_name.split(' ·')[0]}</strong><small>{job.service_name} · {job.staff_name}</small></span>;
   return <label key={job.id} className="sample-row">
    <input type="checkbox" checked={selected[i]} onChange={()=>setSelected(old=>old.map((value,j)=>j===i?!value:value))}/>
    {detail}<b>{financeMoney(job.pending_minor,region)}</b></label>;
  })}
  <div className="sample-balance"><span>Balance de esta revisión</span><output>{financeMoney(String(total),region)}</output></div>
 </div>;
}

type Person={name:string;portrait:string};
export function BookingPreview({name,logo,team,primary}:{name:string;logo:string;team:Person[];primary:string}){
 return <div className="product-sample booking-scene" style={{'--panel-action':primary} as CSSProperties}>
  <div className="sample-title">{logo?<img src={logo} alt=""/>:<LibraryIcon name="calendar-days"/>}<div><strong>{name}</strong><small>Profesionales disponibles</small></div></div>
  <div className="booking-professionals">{team.map((person,i)=><div className="booking-professional" key={i}><Portrait index={i} src={person.portrait}/><span className="booking-professional-copy"><strong>{person.name.trim()||professionals[i]}</strong></span></div>)}</div>
 </div>;
}

export function VisitPreview(){
 return <div className="product-sample booking-editorial-summary">
  <div className="sample-title"><LibraryIcon name="calendar-days"/><div><strong>Una visita, dos servicios</strong><small>10:00 – 10:55 · 55 min</small></div></div>
  {['Diseño de cejas','Depilación'].map((service,i)=><div className="sample-row" key={service}><time>{i?'10:20':'10:00'}</time><Portrait index={i}/><span><strong>{service}</strong><small>{professionals[i]} · {i?35:20} min</small></span></div>)}
 </div>;
}

export function FinancePreview({country}:{country:CommercialCountry}){
 const [week,setWeek]=useState(false);
 const pa=country==='PA';
 const region={country,timezone:pa?'America/Panama':'America/Montevideo',currency:pa?'USD' as const:'UYU' as const};
 const money=(minor:number)=>financeMoney(String(minor),region);
 const today=new Date();
 const dayName=new Intl.DateTimeFormat('es',{weekday:'short',timeZone:region.timezone});
 // Fictional daily totals in minor currency units, oldest first.
 const days=(pa?[[4500,800],[6800,1400],[0,0],[5300,1100],[7600,1200],[9200,1800],[3300,500]]:
  [[210000,35000],[340000,70000],[0,0],[260000,55000],[380000,60000],[460000,90000],[150000,25000]])
  .map(([received,spent],i)=>({received,spent,label:dayName.format(new Date(today.getTime()-(6-i)*86400000)).replace('.','')}));
 const shown=days.slice(week?0:-1);
 const receipts=shown.reduce((sum,d)=>sum+d.received,0);
 const expenses=shown.reduce((sum,d)=>sum+d.spent,0);
 const maximum=Math.max(...days.map(d=>d.received));
 return <section className="gallery-finance" aria-label="Resumen financiero de ejemplo">
  <header><strong>Resumen financiero</strong>
   <div role="group" aria-label="Período del resumen">
    <button aria-pressed={!week} onClick={()=>setWeek(false)}>Hoy</button>
    <button aria-pressed={week} onClick={()=>setWeek(true)}>Últimos 7 días</button>
   </div>
  </header>
  <div className="gallery-totals">
   <div aria-live="polite" aria-atomic="true">
    <span>Entradas menos salidas</span><strong>{money(receipts-expenses)}</strong>
    <dl><div><dt>Cobros recibidos</dt><dd>{money(receipts)}</dd></div>
    <div><dt>Gastos</dt><dd>{money(expenses)}</dd></div></dl>
   </div>
   <figure><figcaption>Cobros por día</figcaption>
    <ol>{days.map((d,i)=><li key={i} data-active={week||i===6} aria-label={d.label+' '+money(d.received)}>
     <div><i style={{height:d.received/maximum*100+'%'}}/></div>{d.label}
    </li>)}</ol>
   </figure>
  </div>
 </section>;
}

import {Component,lazy,Suspense,useEffect,useRef,useState,type ReactNode} from 'react';
import {SwapLabel} from './SwapLabel';
import type {CommercialCountry} from './pricing';
import {Reveal} from './Reveal';
import {LibraryIcon} from '../ui/LibraryIcon';
import './finance-story.css';
const FinanceDemo=lazy(()=>import('./FinanceDemo'));
class FinanceDemoBoundary extends Component<{onClose:()=>void;children:ReactNode},{failed:boolean}>{
 state={failed:false};
 static getDerivedStateFromError(){return{failed:true}}
 render(){return this.state.failed?<div className="finance-demo-loading" role="alert"><p>No pudimos abrir el ejemplo. Podés volver a intentarlo al recargar.</p><button type="button" className="button" onClick={this.props.onClose}>Volver a la página</button></div>:this.props.children}
}
export function FinanceStory({country}:{country:CommercialCountry}){
 const [open,setOpen]=useState(false),trigger=useRef<HTMLButtonElement>(null);
 useEffect(()=>{if(!open)return;const old=document.body.style.overflow;document.body.style.overflow='hidden';return()=>{document.body.style.overflow=old;trigger.current?.focus({preventScroll:true})}},[open]);
 return <Reveal as="section" className="finance-story wrap reveal" id="finanzas" aria-labelledby="finance-story-title"><div className="finance-story-copy"><p className="eyebrow">DE TU PRIMER TURNO AL ÚLTIMO COBRO.</p><h2 id="finance-story-title">Atendé tu día.<br/>Terminá con claridad.</h2><p className="finance-story-lead">Tus cobros, tus gastos y lo que falta cobrar. Todo encuentra su lugar.</p><p>Abrí tu caja y registrá mientras trabajás, o revisá los cobros al final con IAtry. Sumá trabajos extra, anotá gastos y contá el efectivo. Vos revisás y confirmás.</p><a className="text-link" href="#planes">Finanzas y Caja en los tres planes</a></div><figure className="finance-story-preview"><div className="browser-bar"><span aria-hidden="true">● ● ●</span><span>ATRY TURNOS / EL CIERRE DEL DÍA</span></div><img src="./assets/landing/cierre.webp" width={1280} height={900} alt="Recorrido real Cerremos la caja, con IAtry y trabajos ficticios para revisar" loading="lazy" decoding="async"/><figcaption><span>Pantalla real · Datos ficticios</span><button ref={trigger} type="button" className="button cta-premium" aria-label="Probá un cierre de jornada" aria-haspopup="dialog" onClick={()=>setOpen(true)}><LibraryIcon name="arrow-right" className="marketing-icon"/><SwapLabel primary="Probá un cierre de jornada" secondary="Cerrá un día de ejemplo"/></button></figcaption></figure><div className="finance-story-footnote"><span><LibraryIcon name="wallet" className="marketing-icon"/>Pagos parciales, descuentos y pendientes.</span><span>Una tarea completada y un pago recibido son cosas distintas.</span></div>{open&&<FinanceDemoBoundary onClose={()=>setOpen(false)}><Suspense fallback={<div className="finance-demo-loading" role="status"><p>Preparando tu ejemplo…</p><button className="button" type="button" onClick={()=>setOpen(false)}>Volver a la página</button></div>}><FinanceDemo key={country} country={country} onClose={()=>setOpen(false)}/></Suspense></FinanceDemoBoundary>}</Reveal>;
}

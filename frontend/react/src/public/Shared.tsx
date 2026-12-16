import {galleryRoute} from '../app/gallery';
import {region} from '../domain/region';
import {recordMoney} from '../domain/format';
import {ConfirmationExperience} from '../calendar/ConfirmationExperience';
import {PublicStaffAvatar} from './StaffAvatar';
import {locationText} from '../location/model';
import {ReservationSummary} from '../calendar/ReservationSummary';
import {useState} from 'react';
import {Brand} from '../app/Shell';
import type {AppPort} from '../app/port';
import {Icon} from '../ui/Icon';
import {Button,Modal} from '../ui/primitives';
import {Theme} from '../domain/theme';
import {money,statusLabels} from '../domain/format';
import type {PublicBusiness,Receipt} from './contracts';
export function PublicBrand(){return <a href="#/" className="logo" aria-label="Atry Turnos, inicio"><Brand/></a>}
export function PublicHeader({port,back=false}:{port:AppPort;back?:boolean}){
 const inBookingDemo=port.demo()&&Boolean(window.ATRY_DEMO?.showcase);
 const landing=port.demo()?'./descubrir.html#reserva-en-vivo':'./descubrir.html';
 if(galleryRoute())return null;
 return <header className="public-nav"><PublicBrand/>{back&&(inBookingDemo
  ?<button type="button" className="public-return small muted" onClick={()=>parent.postMessage({type:'atry-booking-showcase-close'},location.origin)}><Icon name="back" port={port}/> Volver a Atry</button>
  :<a href={landing} className="public-return small muted"><Icon name="back" port={port}/> Volver a Atry</a>)}</header>;
}
export function BusinessIdentity({business:b,port}:{business:PublicBusiness;port:AppPort}){const value=Theme.effective(b,true),branded=Boolean(value.rank&&value.logo),place=locationText(b)||[b.city,b.department].filter((v,i,a)=>v&&a.indexOf(v)===i).join(', ');return <aside className={'book-identity pb-identity '+(branded?'pb-identity--branded':'pb-identity--atry')}><div className="pb-identity-art" aria-hidden="true"><i/><i/><i/></div><div className="pb-signature"><span>{branded?'EL ESPACIO DE TU NEGOCIO':'UNA EXPERIENCIA ATRY'}</span><Icon name="spark" port={port}/></div><div className="book-logo pb-logo"><img src={branded?value.logo:'./assets/brand/atry.png'} alt={branded?'Logo de '+b.name:'Símbolo oficial ATRY'}/></div><span className="eyebrow">RESERVAS ONLINE</span><h1>{b.name}</h1>{b.description&&<p className="pb-description">{b.description}</p>}<div className="pb-facts">{b.sector&&<span><Icon name="shop" port={port}/>{b.sector}</span>}{place&&<span><Icon name="map-pin" port={port}/>{place}</span>}</div><div className="pb-local-time"><Icon name="clock" port={port}/> {'Horarios en '+region(b).name}</div><footer><span>Reservar, así de simple.</span><a href="https://atryturnos.com/" target="_blank" rel="noopener noreferrer">Con ATRY Turnos</a></footer></aside>}
export function BookingStep({number,title}:{number:number;title:string}){return <div className="book-step"><div className="num">{number}</div><h2>{title}</h2></div>}
/** recordMoney already identifies USD; legacy Uruguay amounts retain their UYU label. */
function ReceiptPrice({receipt}:{receipt:Receipt}){return <div className="receipt-price"><span>Valor del servicio<small>El pago se coordina con el negocio.</small></span><strong>{recordMoney(receipt)}{receipt.currency!=='USD'&&<small> UYU</small>}</strong></div>}
export function ReceiptDetails({receipt:b,port}:{receipt:Receipt;port:AppPort}){return <><ReservationSummary booking={b} professionalAvatar={b.business_id&&b.staff_id?<PublicStaffAvatar photoOnly person={{id:b.staff_id,name:b.staff_name||'',service_ids:[]}} businessId={b.business_id} port={port}/>:undefined}/><ReceiptPrice receipt={b}/></>}
export function ReceiptBadge({status}:{status:string}){return <span className={'badge '+status}>{statusLabels[status]||'Estado sin identificar'}</span>}
export function CopyPrivateLink({port,value,label='Copiar enlace',variant='',small=false}:{port:AppPort;value:string;label?:string;variant?:'secondary'|'';small?:boolean}){const [manual,setManual]=useState(false);return <><Button variant={variant} small={small} onClick={()=>void navigator.clipboard.writeText(value).then(()=>port.notify('Enlace copiado')).catch(()=>setManual(true))}><Icon name="copy" port={port}/> {label}</Button>{manual&&<Modal title="Copiar enlace" onClose={()=>setManual(false)} closeIcon={<Icon name="x" port={port}/>}><input aria-label="Enlace privado" value={value} readOnly onFocus={e=>e.currentTarget.select()}/></Modal>}</>}
export function BookingReceipt({receipt:b,port,management}:{receipt:Receipt;port:AppPort;management:string}){return <ConfirmationExperience booking={b} logo={b.business_logo_url} mode={b.business_appearance_mode||'light'} customerName={b.customer_name} personalized management={'#/gestionar/'+b.manage_token} avatar={b.business_id&&b.staff_id?<PublicStaffAvatar photoOnly person={{id:b.staff_id,name:b.staff_name||'',service_ids:[]}} businessId={b.business_id} port={port}/>:undefined}><ReceiptPrice receipt={b}/><div className="receipt-footer"><h3><Icon name="lock" port={port}/> Tu enlace, siempre a mano</h3><p>Guardalo para consultar, reprogramar o cancelar tu turno. Es privado; compartilo solo con quien vos elijas.</p><div className="actions"><CopyPrivateLink port={port} value={management}/><a className="btn secondary" href={'#/gestionar/'+b.manage_token}>Ver mi reserva</a></div><details className="receipt-link"><summary>Mostrar enlace privado</summary><div className="preview-url">{management}</div></details><p className="tiny muted">La entrega de un correo depende de la configuración del negocio.</p></div></ConfirmationExperience>}

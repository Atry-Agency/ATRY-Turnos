import type {AppPort} from '../app/port';
import {ConfirmationExperience} from '../calendar/ConfirmationExperience';
import {Timeline} from '../visits/Timeline';
import type {Visit} from '../visits/contracts';
import type {PublicBusiness} from './contracts';
import {recordMoney} from '../domain/format';
import {Theme} from '../domain/theme';
import {PublicStaffAvatar} from './StaffAvatar';
import {CopyPrivateLink} from './Shared';
export function VisitReceipt({visit,token,business,port}:{visit:Visit;token:string;business:PublicBusiness;port:AppPort}){
 const theme=Theme.effective(business,true),booking={...visit,service_name:visit.legs.map(leg=>leg.service_name).join(' + '),staff_name:[...new Set(visit.legs.map(leg=>leg.staff_name))].join(' y ')},management='#/gestionar/'+token,link=new URL('./',location.href).href+(port.demo()?'?demo=1&plan='+window.ATRY_DEMO!.number:'')+management;
 return <ConfirmationExperience booking={booking} customerName={visit.customer_name} personalized avatar={<span className="booking-receipt-people">{[...new Map(visit.legs.map(leg=>[leg.staff_id,leg])).values()].map(leg=><PublicStaffAvatar key={leg.staff_id} photoOnly person={{id:leg.staff_id,name:leg.staff_name,service_ids:[]}} businessId={business.id} port={port}/>)}</span>} logo={theme.logo} mode={theme.mode} management={management}><Timeline business={business} legs={visit.legs}/><div className="visit-total"><span>Tu visita completa</span><strong>{recordMoney(visit)}</strong></div><div className="actions"><CopyPrivateLink port={port} value={link} label="Copiar enlace de mi visita"/><a className="btn secondary" href={management}>Gestionar mi visita</a></div></ConfirmationExperience>
}

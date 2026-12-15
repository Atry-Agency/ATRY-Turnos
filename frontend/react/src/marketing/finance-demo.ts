import {exampleJobs} from './example-jobs';
import type {CloseoutPort} from '../finance/closeout-port';
import type {CloseoutDraftStore} from '../finance/CashCloseout';
import type {CloseoutDraft,CloseoutPage} from '../finance/closeout-model';
import type {FinanceData} from '../finance/model';
import type {CommercialCountry} from './pricing';
import {regionalDay} from '../domain/region';
import {icon} from '../domain/icons';
/** Entirely fictional, per-opening memory. No auth, storage, fetch or financial command transport. */
export function createFinanceDemonstration(country:CommercialCountry,notify:(message:string)=>void){
 const pa=country==='PA',business={id:'marketing-finance-example',name:'Estudio Aurora · Ejemplo',slug:'ejemplo-sin-reservas',role:'owner' as const,plan:'negocio',country,currency:pa?'USD' as const:'UYU' as const,locale:pa?'es-PA' as const:'es-UY' as const,timezone:pa?'America/Panama':'America/Montevideo'},day=regionalDay(new Date(),business);
 const cash='example-cash',bank='example-bank',method='example-cash-method',transfer='example-transfer';
 const rows=exampleJobs(country,day);
 const opening=pa?'500':'20000',prior=pa?'500':'20000';
 const data:FinanceData={draft_scope:'public-demonstration',initialized:true,started_at:day+'T00:00:00Z',revision:'1',currency:business.currency,timezone:business.timezone,from:day,to:day,can_write:true,permissions:['read','collect','cash','refund','settings'],totals:{receipts_minor:prior,income_minor:'0',expenses_minor:'0',refunds_minor:'0',net_minor:prior},pending_minor:rows.reduce((n,r)=>n+BigInt(r.pending_minor),0n).toString(),completed_minor:'0',events:[],next_cursor:null,accounts:[{id:cash,name:'Caja principal',kind:'cash',balance_minor:opening},{id:bank,name:'Banco y otros medios',kind:'bank',balance_minor:prior}],methods:[{id:method,name:'Efectivo',account_id:cash,cash:true},{id:transfer,name:'Transferencia',account_id:bank,cash:false}],sessions:[{id:'example-session',account_id:cash,account_name:'Caja principal',opened_at:day+'T12:00:00Z',closed_at:null,revision:'1',opening_minor:opening,expected_minor:opening,counted_minor:null,difference_minor:null,close_note:null,opened_by_name:'Profesional de ejemplo'}],charges:[],bookings:rows.map(r=>({...r,charge_id:null})),daily:[],checked_at:day+'T20:00:00Z'};
 const page:CloseoutPage={finance:data,revision:'1',date:day,currency:business.currency,rows,next_cursor:null,day_meta:{last_end_at:null,last_review:null}};
 const services=[['example-corte','Corte',pa?1500:650],['example-barba','Barba',pa?800:400]].map(([id,name,price])=>({id,name,active:1,description:'Servicio ficticio',price_uyu:pa?0:price,price_minor:pa?price:Number(price)*100,currency:business.currency,duration_min:30,deposit_percent:0,buffer_before_min:0,buffer_after_min:0}));
 const memory=new Map<string,CloseoutDraft>();
 const drafts:CloseoutDraftStore={read:key=>memory.has(key)?structuredClone(memory.get(key)!):null,save:(key,draft)=>{memory.set(key,structuredClone(draft));memory.set(key+':'+draft.day,structuredClone(draft))},clear:(key,date)=>{memory.delete(key);if(date)memory.delete(key+':'+date)}};
 const scope={userId:'marketing-example-owner',businessId:business.id,sector:'barberia',accessEnabled:true,sessionVersion:1,...business};
 const port:CloseoutPort={business:()=>business,user:()=>({id:scope.userId,name:'Usuario de ejemplo',email:'ejemplo@example.invalid',platform_admin:false}),session:()=>({userId:scope.userId,version:1}),scope:()=>scope,icon,serviceIcon:()=> 'scissors',notify,request:async()=>{throw Error('Esta demostración no tiene conexión con un negocio.')},agendaPreferences:()=>({mode:'dia',date:day,staff:'',resource:'',status:'',search:'',mobileDate:day,mobileStaff:'',attention:false,toolsOpen:false,filtersOpen:false,density:'comfortable'}),navigate:()=>notify('Este ejemplo conserva su recorrido. En tu negocio, esta acción abre Agenda.')};
 const api={async read<T>(tail:string,decode:(value:unknown)=>T){if(tail==='/services')return decode(structuredClone(services));if(tail.startsWith('/finance/closeout?')){const date=new URLSearchParams(tail.split('?')[1]).get('date');if(date!==day)return decode({...structuredClone(page),date,rows:[]});return decode(structuredClone(page))}throw Error('Consulta no disponible en la demostración.')}};
 return {port,data,api,drafts,day};
}

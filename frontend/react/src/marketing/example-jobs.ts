import type {CommercialCountry} from './pricing';
export function exampleJobs(country:CommercialCountry,day:string){
 const pa=country==='PA';
 return [{id:'example-ana',customer_name:'Ana · Ejemplo',service_name:'Corte',staff_name:'Lucía',staff_id:'example-lucia',price_minor:pa?'1500':'65000',pending_minor:pa?'1000':'45000'},{id:'example-leo',customer_name:'Leo · Ejemplo',service_name:'Barba',staff_name:'Lucía',staff_id:'example-lucia',price_minor:pa?'800':'40000',pending_minor:pa?'800':'40000'},{id:'example-mara',customer_name:'Mara · Ejemplo',service_name:'Corte',staff_name:'Mateo',staff_id:'example-mateo',price_minor:pa?'1500':'65000',pending_minor:pa?'1500':'65000'}].map((r,i)=>({...r,status:'confirmed',currency:pa?'USD' as const:'UYU' as const,starts_at:day+'T'+String(13+i).padStart(2,'0')+':00:00Z'}));
}

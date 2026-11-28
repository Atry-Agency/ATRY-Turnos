import {useMemo,useState} from 'react';
import {CashCloseout} from '../finance/CashCloseout';
import {CloseoutCompanion} from '../finance/CloseoutCompanion';
import {Modal,Button} from '../ui/primitives';
import {LibraryIcon} from '../ui/LibraryIcon';
import {createFinanceDemonstration} from './finance-demo';
import type {CommercialCountry} from './pricing';
import '../../../../web/buttons.css';
import '../finance/finance.css';
import '../ui/dialog.css';
import '../ui/fields.css';
import './finance-demo.css';
export default function FinanceDemo({country,onClose}:{country:CommercialCountry;onClose:()=>void}){
 const [message,setMessage]=useState(''),[state,setState]=useState<'running'|'paused'|'complete'>('running');
 const example=useMemo(()=>createFinanceDemonstration(country,setMessage),[country]);
 const mask='finance-marketing-scope';
 return <>{state==='running'?<CashCloseout {...example} maskClassName={mask} notice="Demostración · Datos ficticios · Sin registros reales" draftDescription="Podés seguir después mientras este ejemplo esté abierto. Cerrar la demostración o recargar la página lo reinicia." busy={false} locked={false} error={message} onDirty={()=>{}} onClose={onClose} onPause={()=>setState('paused')} onSave={async payload=>{if(payload.confirmed!==true)throw Error('Revisá el ejemplo antes de confirmar.');setState('complete');return true}}/>:<Modal title={<CloseoutCompanion state={state==='complete'?'success':'rest'} title={state==='complete'?'Así termina tu jornada':'Seguimos cuando quieras'} message="IAtry · Demostración ficticia"/>} maskClassName={mask} className="finance-dialog" onClose={onClose} closeIcon={<LibraryIcon name="x"/>}><div className="finance-demo-result"><p>{state==='complete'?'Revisaste tus cobros, lo pendiente y el efectivo. En tu negocio, este último paso guarda la jornada con tu confirmación.':'Tu ejemplo sigue acá. Podés retomar desde donde lo dejaste.'}</p><p className="muted">Esta simulación no registró dinero, reservas ni cambios en ningún negocio.</p><div className="actions">{state==='paused'&&<Button onClick={()=>setState('running')}>Retomar el ejemplo</Button>}<Button variant="secondary" onClick={onClose}>Volver a la página</Button></div></div></Modal>}</>;
}

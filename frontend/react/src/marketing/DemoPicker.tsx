import {LiquidAvatar} from '../iatry/v3/LiquidAvatar';
import {useEffect,useState} from 'react';
import {LibraryIcon} from '../ui/LibraryIcon';
import {Reveal} from './Reveal';
import './demo-picker.css';

const demos = [
  {
    name:'Individual', icon:'user-round', size:1, capacity:'1 profesional',
    tip:'¿Armamos tu día de mañana? Te sugiero empezar por tu primer turno.',
    tasks:['Ajustá horarios y servicios.', 'Revisá el historial de visitas.']
  },
  {
    name:'Negocio', icon:'users-round', size:3, capacity:'Hasta 4 profesionales',
    tip:'¿Te piden un turno para hoy? Miremos juntos quién de tu equipo tiene lugar.',
    tasks:['Programá un turno fijo.', 'Probá la lista de espera.']
  },
  {
    name:'Pro', icon:'sparkles', size:5, capacity:'Hasta 10 profesionales',
    tip:'¿Querés sumar una visita más? Busquemos un hueco en tu agenda de esta semana.',
    tasks:['Asigná recursos compartidos.', 'Personalizá tu página.']
  }
];
const portraits = ['lucia','mateo','empleado-2'];

export function DemoPicker({country='UY'}:{country?:'UY'|'PA'}){
  const [selected,setSelected] = useState(1);
  const d = demos[selected];
  useEffect(()=>{
    if(location.hash!=='#demo') return;
    const frame = requestAnimationFrame(()=>{
      if(location.hash==='#demo') document.getElementById('demo')?.scrollIntoView({behavior:'instant'});
    });
    return ()=>cancelAnimationFrame(frame);
  },[]);
  return <section className="demo-section" id="demo" aria-labelledby="picker-title">
    <Reveal as="div" className="wrap picker-layout reveal">
      <div className="picker-intro">
        <p className="eyebrow">Demo interactiva</p>
        <h2 id="picker-title">No nos creas.<br/><em>Probalo.</em></h2>
        <p>Elegí un plan y explorá el panel a tu ritmo, sin registrarte.</p>
        <div className="picker-options" role="group" aria-label="Elegir demostración">
          {demos.map((demo,i)=><button key={demo.name} type="button" data-demo-plan={i+1}
            aria-pressed={selected===i} onClick={()=>setSelected(i)}>
            <LibraryIcon name={demo.icon}/>{demo.name}
          </button>)}
        </div>
      </div>
      <div className="picker-preview">
        <div aria-live="polite" aria-atomic="true">
          <div key={d.name} className="picker-content">
            <div className="picker-plan">
              <div><strong data-demo-tag>Plan {d.name}</strong><small>{d.capacity}</small></div>
              <div className="picker-team" aria-hidden="true">
                {portraits.slice(0,d.size).map(name=><img key={name} alt="" width="44" height="44" src={'./assets/landing/demo-professionals/'+name+'.jpg'}/>)}
                {d.size>portraits.length && <span>+{d.size-portraits.length}</span>}
              </div>
            </div>
            <div className="picker-tip">
              <span className="iatry-v3"><LiquidAvatar/></span>
              <div><h3 data-demo-title>IAtry</h3><p>{d.tip}</p></div>
            </div>
            <ul data-demo-tasks>{d.tasks.map(task=><li key={task}><LibraryIcon name="check"/>{task}</li>)}</ul>
          </div>
        </div>
        <a className="button trial-link" data-demo-link aria-label={'Probar '+d.name+' sin cuenta'}
          href={'./?demo=1&plan='+(selected+1)+(country==='PA'?'&country=PA':'')+'#/app/inicio'}>
          Probar {d.name} sin cuenta <LibraryIcon name="arrow-right"/>
        </a>
      </div>
      <p className="picker-note">Demo con datos ficticios, sin reservas reales, mensajes ni cargos. Los cambios se borran al recargar.</p>
    </Reveal>
  </section>
}

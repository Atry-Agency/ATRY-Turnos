import {useEffect,useRef,useState} from 'react';
import type {RefObject} from 'react';

const introDwell=[4500,2700];
// Request, initial reply, proposal review, confirmation, result.
const messageDwell=[1100,2100,4200,380,1800];
const phasesPerChapter=5;
const totalPhases=35;

export function useCinemaPresentation(section:RefObject<HTMLElement|null>,motionOff:boolean){
 const [scene,setScene]=useState(0);
 const [visible,setVisible]=useState(false);
 const [reading,setReading]=useState(false);
 const [presentationPaused,setPresentationPaused]=useState(false);
 const [pageVisible,setPageVisible]=useState(()=>!document.hidden);
 const chapter=Math.floor(scene/phasesPerChapter);
 const phase=scene%phasesPerChapter;
 const playing=visible&&pageVisible&&!motionOff&&!presentationPaused&&!reading&&chapter<5;

 useEffect(()=>{
  const el=section.current;
  if(!el)return;
  const stage=el.querySelector('.iatry-cinema');
  if(!stage)return;
  const observer=new IntersectionObserver(([entry])=>setVisible(entry.intersectionRatio>=.65),{threshold:.65});
  observer.observe(stage);
  const visibility=()=>setPageVisible(!document.hidden);
  const read=(event:Event)=>{
   if(event.target instanceof Element&&event.target.closest('.iatry-cinema-scroll'))setReading(true);
  };
  el.addEventListener('focusin',read);
  el.addEventListener('wheel',read,{passive:true});
  el.addEventListener('touchstart',read,{passive:true});
  document.addEventListener('visibilitychange',visibility);
  return()=>{
   observer.disconnect();
   el.removeEventListener('focusin',read);
   el.removeEventListener('wheel',read);
   el.removeEventListener('touchstart',read);
   document.removeEventListener('visibilitychange',visibility);
  };
 },[section]);

 useEffect(()=>{
  if(!playing)return;
  const duration=chapter<2?introDwell[chapter]:messageDwell[phase];
  const next=chapter<2?(chapter+1)*phasesPerChapter:scene===24?30:scene+1;
  const timer=setTimeout(()=>setScene(next),duration);
  return()=>clearTimeout(timer);
 },[chapter,phase,playing,scene]);

 function selectChapter(index:number){
  setScene(index*phasesPerChapter);
  setReading(false);
 }
 function togglePresentation(){
  if(reading){setReading(false);setPresentationPaused(false);return}
  setPresentationPaused(value=>!value);
 }
 return {progress:(scene+.05)/totalPhases,playing,presentationPaused:presentationPaused||reading,selectChapter,togglePresentation};
}

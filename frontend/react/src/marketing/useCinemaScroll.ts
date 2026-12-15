import {useEffect} from 'react';
import type {RefObject} from 'react';

export function useCinemaScroll(section:RefObject<HTMLElement|null>,enabled:boolean){
 useEffect(()=>{
  const el=section.current;
  if(!enabled||!el)return;
  let previousTop=el.getBoundingClientRect().top;
  let lastForwardGesture=-Infinity;
  let touchY:number|undefined;

  const hold=(event:Event)=>{
   lastForwardGesture=performance.now();
   const top=el.getBoundingClientRect().top;
   const insideChat=event.target instanceof Element&&event.target.closest('.iatry-cinema-scroll');
   // Let the transcript scroll independently while the stage is pinned.
   if(!insideChat&&top<=1&&top>=-3&&event.cancelable)event.preventDefault();
  };
  const wheel=(event:WheelEvent)=>{
   if(event.ctrlKey)return;
   if(event.deltaY>0)hold(event);
   else if(event.deltaY<0)lastForwardGesture=-Infinity;
  };
  const touchStart=(event:TouchEvent)=>{
   touchY=event.touches.length===1?event.touches[0].clientY:undefined;
   lastForwardGesture=-Infinity;
  };
  const touchMove=(event:TouchEvent)=>{
   const y=event.touches.length===1?event.touches[0].clientY:undefined;
   if(y!==undefined&&touchY!==undefined){
    if(y<touchY)hold(event);
    else if(y>touchY)lastForwardGesture=-Infinity;
   }
   touchY=y;
  };
  const scroll=()=>{
   const top=el.getBoundingClientRect().top;
   // Catch momentum that crosses the entrance between two scroll frames.
   if(previousTop>=-3&&top< -3&&performance.now()-lastForwardGesture<750){
    window.scrollBy({top,behavior:'instant'});
    previousTop=0;
    return;
   }
   previousTop=top;
  };
  window.addEventListener('wheel',wheel,{passive:false});
  window.addEventListener('touchstart',touchStart,{passive:true});
  window.addEventListener('touchmove',touchMove,{passive:false});
  window.addEventListener('scroll',scroll,{passive:true});
  return()=>{
   window.removeEventListener('wheel',wheel);
   window.removeEventListener('touchstart',touchStart);
   window.removeEventListener('touchmove',touchMove);
   window.removeEventListener('scroll',scroll);
  };
 },[section,enabled]);
}

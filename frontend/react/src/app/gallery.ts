// Only the embedded landing gallery is scoped. Full demos and the brand studio keep their navigation.
export function galleryRoute(){
 if(typeof window==='undefined'||!window.ATRY_DEMO?.showcase||window.parent===window)return '';
 const section=new URLSearchParams(window.location.search).get('gallery');
 return section==='panel'?'/app/inicio':section==='agenda'?'/app/agenda':section==='reservas'?'/reservar/demo-negocioplan2':'';
}

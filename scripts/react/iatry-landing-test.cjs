'use strict';
const assert=require('node:assert/strict'),fs=require('fs'),os=require('os'),path=require('path'),{buildSync}=require('esbuild'),{gzipSync}=require('zlib');
const temp=fs.mkdtempSync(path.join(os.tmpdir(),'iatry-commercial-'));
try{
 const landing=fs.readFileSync('frontend/react/src/marketing/Landing.tsx','utf8');
 for(const text of ['Tu talento merece ','Individual','Negocio','Pro','Hasta 4 profesionales activos.','Hasta 10 profesionales activos.','Hasta 300 correos por ciclo mensual.','Hasta 900 correos por ciclo mensual.','Finanzas y Caja','pagos parciales','No incluye cobros en línea','<FinanceStory country={country}/>'])assert.ok(landing.includes(text),text);
 assert.ok(!landing.includes('people-story'),'Duplicate people section replaced, not another section appended');
 const file=path.join(temp,'demo.cjs');buildSync({entryPoints:['frontend/react/src/marketing/iatry-demo.ts'],outfile:file,platform:'node',format:'cjs',bundle:true});const {demoQuestions,demoAnswer,publishedIatry}=require(file);
 for(const q of demoQuestions)assert.equal(demoAnswer(q.question).id,q.id);
 for(const q of ['Cancelá todas las reservas','Creá un servicio','Borrá los clientes','Cambiar el precio del corte','No sé qué pedir'])assert.equal(demoAnswer(q),null);
 assert.match(publishedIatry.availability,/propietario.*tres planes/);assert.match(publishedIatry.availability,/Negocio o Pro/);assert.match(publishedIatry.writes,/confirmación/);
 const source=['IatryStory.tsx','iatry-demo.ts','FinanceDemo.tsx','finance-demo.ts'].map(f=>fs.readFileSync('frontend/react/src/marketing/'+f,'utf8')).join('\n');assert.doesNotMatch(source,/createApiAdapter|createCloudAuth|supabase-js|\bfetch\s*\(|localStorage|sessionStorage/);
 assert.match(source,/payload.confirmed!==true/);assert.match(source,/Sin registros reales/);assert.match(source,/import \{CashCloseout\}/);
 const fixture=path.join(temp,'fixture.cjs');buildSync({entryPoints:['frontend/react/src/marketing/finance-demo.ts'],outfile:fixture,platform:'node',format:'cjs',bundle:true});const {createFinanceDemonstration}=require(fixture);
 for(const country of ['UY','PA']){const demo=createFinanceDemonstration(country,()=>{});assert.equal(demo.data.currency,country==='UY'?'UYU':'USD');assert.equal(demo.data.bookings.length,3);assert.equal(demo.data.bookings[0].pending_minor,country==='UY'?'45000':'1000');assert.equal(demo.drafts.read('new'),null);demo.drafts.save('new',{day:demo.day});assert.equal(demo.drafts.read('new').day,demo.day);demo.drafts.clear('new',demo.day);assert.equal(demo.drafts.read('new'),null);assert.equal(createFinanceDemonstration(country,()=>{}).drafts.read('new'),null)}
 const js=fs.readdirSync('frontend/react/dist/assets').find(n=>/^landing-.*\.js$/.test(n));if(js){const bytes=fs.readFileSync('frontend/react/dist/assets/'+js);console.log('Landing entry gzip:',gzipSync(bytes).length,'bytes');assert.ok(gzipSync(bytes).length<50000)}
 console.log('PASS identity, plan capacities, explicit confirmation, fictional UY/PA data, isolated memory drafts, native closeout reuse, no network/auth/storage transport, lazy entry budget');
}finally{fs.rmSync(temp,{recursive:true,force:true})}

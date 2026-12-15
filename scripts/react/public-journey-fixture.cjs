'use strict';
const path=require('node:path');
const {createPreview}=require('../international/preview.cjs');
/** Disposable data for the real existing public gateway; no hosted connections or delivery worker. */
async function createJourneyFixture(port=0){const fixture=await createPreview(port,{journeyPortraits:{
 b1:{'journey-mateo':'mateo',s1:'lucia',s2:'empleado-2'},
 pa:{ps:'panama'},
},journeyPortraitDirectory:path.join(__dirname,'fixtures/journey-portraits')});try{await fixture.db.exec(`RESET ROLE;
UPDATE businesses SET name='Estudio Aurora · Prueba',description='Un espacio para vos. Elegí tu próxima visita.',multi_service_enabled=0,auto_confirm=1 WHERE id='b1';
UPDATE businesses SET name='Aurora Panamá · Prueba',multi_service_enabled=1,auto_confirm=0 WHERE id='pa';
UPDATE staff SET name='Lucía' WHERE id='s1';
UPDATE staff SET name='Nicolás' WHERE id='s2';
INSERT INTO staff(id,business_id,name,created_at) VALUES('journey-mateo','b1','Mateo',now());
INSERT INTO staff_services SELECT 'journey-mateo',service_id FROM staff_services WHERE staff_id='s1';
INSERT INTO working_hours SELECT 'journey-mateo',d,540,1080 FROM generate_series(0,6)d;
INSERT INTO services SELECT (jsonb_populate_record(NULL::services,to_jsonb(s)||jsonb_build_object('id','journey-barba','name','Barba y perfilado','duration_min',20,'price_uyu',400,'price_minor',40000))).* FROM services s WHERE id='v1';
INSERT INTO staff_services VALUES('s1','journey-barba'),('journey-mateo','journey-barba');
INSERT INTO services SELECT (jsonb_populate_record(NULL::services,to_jsonb(s)||jsonb_build_object('id','journey-pa-extra','name','Perfilado','duration_min',20,'price_minor',800))).* FROM services s WHERE id='pv';
INSERT INTO staff_services VALUES('ps','journey-pa-extra');
SET ROLE authenticated;`);fixture.slugs={single:(await fixture.db.query("SELECT slug FROM businesses WHERE id='b1'")).rows[0].slug,visit:'panama-local'};return fixture}catch(e){await fixture.close();throw e}}
module.exports={createJourneyFixture};
if(require.main===module)createJourneyFixture(Number(process.env.ATRY_PUBLIC_PORT)||3396).then(f=>{console.log(JSON.stringify({single:f.base+'/#/reservar/'+f.slugs.single,multiple:f.base+'/#/reservar/'+f.slugs.visit,notice:'Datos ficticios en memoria. Sin Supabase, correos ni WhatsApp.'}));for(const signal of ['SIGINT','SIGTERM'])process.once(signal,()=>void f.close().finally(()=>process.exit()))}).catch(e=>{console.error(e);process.exitCode=1});

/* Nusa Politik — tools/ujian-pejabat-pm.js (v14.36): Perdana Menteri di Pejabat PM: sub-tab Istana (titah, pelantikan, menghadap), Negeri (tuntutan, peruntukan),
   Menteri (KPI, arahan khas, ganti), Bajet (tema, laras, luluskan), Kuasa. EN tanpa BM bocor. Guna: node tools/ujian-pejabat-pm.js */
const fs=require('fs'),path=require('path'),http=require('http');const PW=require('playwright');const ROOT=path.join(__dirname,'..');const P=require('./persekitaran');
const g=P.muat();P.daftar({nama:'Uji PM',umur:55,tahunAhli:30});P.tetap({parti:'UMNO',tahun:2027,bulan:9,ap:20,myr:50000,kerusiNasional:{parti:70,rakan:52,pembangkang:95,bebas:5,kerajaan:true,tahun:2026,bulan:11}});{const k=g.MyPolitikKabinet.getKabinet(g.MyPolitikSave.loadPlayer());Object.assign(k,{hasGovernmentRole:true,roleLevel:'PERDANA_MENTERI',portfolioName:'Perdana Menteri',lobi:null,acara:null});g.MyPolitikSave.applyEffects({},{kiraTindakan:false,patch:{kabinet:k}});const x=g.MyPolitikPejabatPM.getPPM(g.MyPolitikSave.loadPlayer());x.istana.titah={id:'kos',bulan:2027*12+9};x.istana.lantik={id:'kpn',bulan:2027*12+9};x.negeri.tuntutan={negeri:'Sabah',bulan:2027*12+9};P.tetap({ppm:x});}
const BEKAL={};g.localStorage._peta.forEach((v,k)=>{BEKAL[k]=v;});BEKAL.nusaLang=process.env.BM?'BM':'EN';
const MIME={'.html':'text/html','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.json':'application/json','.png':'image/png','.csv':'text/csv'};
const srv=http.createServer((q,r)=>{const u=decodeURIComponent(q.url.split('?')[0]),f=path.join(ROOT,u==='/'?'index.html':u);if(!fs.existsSync(f)||!fs.statSync(f).isFile()){r.writeHead(404);return r.end();}r.writeHead(200,{'Content-Type':MIME[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(r);});
(async()=>{await new Promise(r=>srv.listen(0,r));const base='http://127.0.0.1:'+srv.address().port;const br=await PW.chromium.launch();
const pg=await br.newPage({viewport:{width:420,height:900}});await pg.route('**/*',rt=>rt.request().url().startsWith(base)?rt.continue():rt.abort());
await pg.addInitScript(d=>{if(sessionStorage.getItem('__b'))return;sessionStorage.setItem('__b','1');Object.keys(d).forEach(k=>localStorage.setItem(k,d[k]));},BEKAL);
const err=[];pg.on('pageerror',e=>err.push(e.message));const gagal=[];const semak=(ok,m)=>{if(!ok){gagal.push(m);}};
await pg.goto(base+'/dashboard.html');await pg.waitForSelector('#kandungan:not([hidden])');await pg.evaluate(()=>{try{MyPolitikTutorial.skip()}catch(e){}});
await pg.addStyleTag({content:'.tut-kad,.tut-blok,.tut-sorot,.tut-fab,#mpa-bar,.toast-stack{display:none!important}'});
for(let i=0;i<5;i++){const b=await pg.$('#modal.is-open button');if(!b)break;await b.click();await pg.waitForTimeout(300);}
await pg.evaluate(()=>{NusaUI.gotoTab('tindakan');NusaUI.subTindakan('kerajaan',true);});await pg.waitForTimeout(500);
await pg.click('[data-pru="exco-tab"][data-id="pm"]');await pg.waitForTimeout(400);
const tabs=await pg.$$eval('[data-ppm="tab"]',x=>x.length);semak(tabs===10,'sub-tab: '+tabs);
const bmRe=/\b(yang|dan|untuk|dengan|anda|kepada|tidak|sudah|dalam|pada|atau|boleh|setiap|bulan|tahun|sebulan|setahun|Hubungan|Kestabilan|Populariti|Tadbir Urus|Kecekapan|Menghadap|Junjung|Ambil maklum|Tunai|Tangguh|Sekutu|Pembangkang|Pilih|Lantik|Luluskan|Rizab|Kesan|Negeri|Istiadat|Majlis|Mesyuarat|Pengerusi|Calon|Titah|Nasihat|Arahan|Teguran|Ganti|Jemaah|Draf|kementerian|bilion|Anjur|Adakan)\b/;
const bocor=async(nm)=>{if(process.env.BM)return;const out=await pg.evaluate((src)=>{const re=new RegExp(src),o=[];const s=document.querySelector('.ppm-isi');const w=document.createTreeWalker(s,4);let n;while((n=w.nextNode())){if(n.parentElement.closest('[data-i18n-skip]'))continue;const t=n.textContent.trim();if(t&&re.test(t))o.push(t);}return o;},bmRe.source);if(process.env.DUMP)console.log('=== '+nm+'\n'+(await pg.$eval('.ppm-isi',e=>e.innerText)));semak(!out.length,nm+' BM bocor:\n    '+out.slice(0,process.env.DUMP?99:10).join('\n    '));};
const shot=async(n)=>{if(process.env.SHOT){await (await pg.$('.ppm-isi')).evaluate(e=>{e.closest('section').id='skr-ppm';});await (await pg.$('#skr-ppm')).screenshot({path:process.env.SHOT.replace('.png','-'+n+'.png')});}};
const klik=async(s)=>{await pg.click(s);await pg.waitForTimeout(350);};
await bocor('Ringkasan');
await klik('[data-ppm="tab"][data-id="istana"]');await bocor('Istana');await shot('istana');
await klik('[data-ppm="titah"][data-id="junjung"]');await klik('[data-ppm="lantik"][data-id="wibawa"]');await klik('[data-ppm="hadap"]');
let st=await pg.evaluate(()=>MyPolitikPejabatPM.getPPM(MyPolitikSave.loadPlayer()).istana);semak(!st.titah&&!st.lantik&&st.hub===65+5+3+4,'Istana: '+JSON.stringify(st));
await klik('[data-ppm="tab"][data-id="negeri"]');await bocor('Negeri');await shot('negeri');
await klik('[data-ppm="negeri"][data-id="tangguh"]');await klik('[data-ppm="peruntukan"][data-id="Kelantan"]');
st=await pg.evaluate(()=>MyPolitikPejabatPM.getPPM(MyPolitikSave.loadPlayer()).negeri);semak(!st.tuntutan&&st.hub.Kelantan===50&&st.hub.Sabah===45,'Negeri: '+JSON.stringify(st.hub));
await klik('[data-ppm="tab"][data-id="menteri"]');await bocor('Menteri');
const port=await pg.$eval('[data-ppm="mod"][data-id^="arahan|"]',e=>e.getAttribute('data-id').split('|')[1]);
await klik('[data-ppm="mod"][data-id="arahan|'+port+'"]');await bocor('Menteri arahan');await shot('menteri');await klik('[data-ppm="arahan"][data-id="pelaburan"]');
st=await pg.evaluate(()=>MyPolitikPejabatPM.getPPM(MyPolitikSave.loadPlayer()).menteri.arahan);semak(st&&st.portfolio===port&&st.fokus==='pelaburan','arahan: '+JSON.stringify(st));
semak(await pg.$eval('[data-ppm="mod"][data-id^="ganti|"]',e=>e.disabled),'ganti dikunci tanpa Jemaah');
await klik('[data-ppm="tab"][data-id="bajet"]');await bocor('Bajet');await klik('[data-ppm="tema"][data-id="berhemat"]');await klik('[data-ppm="laras"][data-id="pendidikan|1"]');await shot('bajet');
await klik('[data-ppm="lulus"]');st=await pg.evaluate(()=>MyPolitikPejabatPM.getPPM(MyPolitikSave.loadPlayer()).bajet);semak(st.lulus===2027&&st.tema==='berhemat'&&st.laras.pendidikan===5,'Bajet: '+JSON.stringify(st));await bocor('Bajet lulus');
await klik('[data-ppm="tab"][data-id="kuasa"]');semak(!!(await pg.$('[data-pm="darurat"]')),'Kuasa: darurat');
semak(!err.length,'Ralat JavaScript: '+err.join(' | '));
await br.close();srv.close();if(gagal.length){console.log('GAGAL:\n - '+gagal.join('\n - '));process.exit(1);}else{console.log('Ujian Pejabat PM lulus.');}})();

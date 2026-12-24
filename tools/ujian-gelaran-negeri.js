/* Nusa Politik — tools/ujian-gelaran-negeri.js (v14.55): tangga gelaran sebenar setiap negeri, gelaran disimpan setiap negeri
   (kekal selepas pindah cawangan), Gelaran Utama (automatik tertinggi / pilih sendiri), gelaran pasangan. EN tanpa BM bocor.
   Guna: node tools/ujian-gelaran-negeri.js  (SHOT=/tmp/x.png untuk tangkap skrin, BM=1 untuk Bahasa Melayu) */
const fs=require('fs'),path=require('path'),http=require('http');const PW=require('playwright');const ROOT=path.join(__dirname,'..');const P=require('./persekitaran');
const g=P.muat();P.daftar({nama:'Rahim bin Kassim',umur:50,tahunAhli:20,sayap:'utama',jantina:'L'});P.tetap({negeri:'Perak'});
const x={tahun:2031,bulan:3};
P.tetap({tahun:2036,bulan:2,integriti:{skor:80},keluarga:{kaum:'Melayu',pasangan:{nama:'Aminah binti Yusof',j:'P',lahir:1980,tahun:2005},anak:[]},
  gelaran:{dato:x,negeriN:{'Melaka':{t1:x,t2:{tahun:2033,bulan:5},b1:60,b2:40,b3:0,b4:0},'Perak':{b1:10,b2:0,b3:0,b4:0}},luar:[{negeri:'Perak',nama:"Dato'",sebab:'fed',tahun:2034,bulan:1}]}});
const BEKAL={};g.localStorage._peta.forEach((v,k)=>{BEKAL[k]=v;});BEKAL.nusaLang=process.env.BM?'BM':'EN';BEKAL.myPolitik_tutorial=JSON.stringify({selesai:true,pemilik:'x',petuaMati:true});
const MIME={'.html':'text/html','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.json':'application/json','.png':'image/png','.csv':'text/csv'};
const srv=http.createServer((q,r)=>{const u=decodeURIComponent(q.url.split('?')[0]),f=path.join(ROOT,u==='/'?'index.html':u);if(!fs.existsSync(f)||!fs.statSync(f).isFile()){r.writeHead(404);return r.end();}r.writeHead(200,{'Content-Type':MIME[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(r);});
(async()=>{await new Promise(r=>srv.listen(0,r));const base='http://127.0.0.1:'+srv.address().port;const br=await PW.chromium.launch();
const pg=await br.newPage({viewport:{width:420,height:900},deviceScaleFactor:process.env.SHOT?2:1});await pg.route('**/*',rt=>rt.request().url().startsWith(base)?rt.continue():rt.abort());
await pg.addInitScript(d=>{if(sessionStorage.getItem('__b'))return;sessionStorage.setItem('__b','1');sessionStorage.setItem('nusa_ingat_simpan','1');Object.keys(d).forEach(k=>localStorage.setItem(k,d[k]));},BEKAL);
const err=[];pg.on('pageerror',e=>err.push(e.message));const gagal=[];const semak=(ok,m)=>{if(!ok){gagal.push(m);}};
await pg.goto(base+'/dashboard.html');await pg.waitForSelector('#kandungan:not([hidden])');await pg.evaluate(()=>{try{MyPolitikTutorial.skip()}catch(e){}});
await pg.addStyleTag({content:'.tut-kad,.tut-blok,.tut-sorot,.tut-fab,#mpa-bar,.toast-stack{display:none!important}'});
for(let i=0;i<6;i++){const b=await pg.$('#modal.is-open button');if(!b)break;await b.click();await pg.waitForTimeout(300);}
const bmRe=/\b(yang|dan|untuk|dengan|anda|kepada|tidak|dalam|pada|atau|boleh|setiap|bulan|tahun|kehormat|dikurniakan|Gelaran|Saya|Utama|nama|Automatik|tertinggi|pasangan|Negeri|Ahli|Parlimen|kerusi|Timbalan|hukuman|disiplin|tiada)\b/;
const bocor=async(sel,nm)=>{if(process.env.BM)return;const out=await pg.evaluate(([src,sel])=>{const re=new RegExp(src),o=[];const s=document.querySelector(sel);if(!s)return['(tiada '+sel+')'];const w=document.createTreeWalker(s,4);let n;while((n=w.nextNode())){if(n.parentElement.closest('[data-i18n-skip]'))continue;const t=n.textContent.trim();if(t&&re.test(t))o.push(t);}return o;},[bmRe.source,sel]);semak(!out.length,nm+' bocor dalam EN: '+out.length+' '+JSON.stringify(out.slice(0,8)));};
const nama=async()=>(await pg.$eval('#p-nama',e=>e.textContent)).trim();
/* 1. pindah ke Perak: Datuk Wira Melaka kekal dan menjadi gelaran utama (tertinggi) */
semak(/^Datuk Wira Rahim/.test(await nama()),'nama profil Datuk Wira: '+await nama());
const buka=async()=>{await pg.evaluate(()=>{try{NusaUI.subTindakan('media')}catch(e){}document.querySelectorAll('details').forEach(d=>{if(d.querySelector('[data-gelaran-utama]'))d.open=true;});});await pg.waitForTimeout(400);};
await buka();
const kad=await pg.evaluateHandle(()=>{const b=document.querySelector('[data-gelaran-utama]');return b&&b.closest('section');});
semak(!!(await kad.evaluate(e=>!!e)),'kad gelaran dengan pilihan Gelaran Utama');
const teks=await kad.evaluate(e=>e?e.innerText:'');
if(process.env.DBG)console.log(teks);semak(/Dato' Pahlawan/.test(teks)&&/DPTS/.test(teks)&&/Dato' Seri Diraja/.test(teks)&&/SPSN/.test(teks),'tangga Perak dengan darjah');
semak(/DCSM/.test(teks)&&/Melaka/.test(teks),'Gelaran Saya: Datuk Wira (DCSM) Melaka');
semak(/Datin Wira/.test(teks),'gelaran pasangan Datin Wira');
await bocor('[data-gelaran-utama]','Kad gelaran (chip)');await kad.evaluate(e=>e&&e.setAttribute('data-uji-gelaran','1'));await bocor('[data-uji-gelaran]','Kad gelaran');
if(process.env.SHOT){await kad.asElement().screenshot({path:process.env.SHOT.replace('.png','-kad.png')});}
/* v16.05: Persekutuan sahaja; sebab belum dikurnia; jubin Profil -> kad Gelaran */
await pg.click('[data-gelaran-utama="FED"]');await pg.waitForTimeout(500);semak(/^Datuk Rahim/.test(await nama()),'Persekutuan sahaja: '+await nama());
await pg.evaluate(()=>{const S=MyPolitikSave,p=S.loadPlayer();p.gelaran.negeriN.Perak={b1:60,b2:50,b3:0,b4:0};p.gelaran.luar=[];p.reputasi=30;p.integriti={skor:50};S.savePlayer(p);NusaUI.gotoTab('profil');NusaUI.subProfil('ringkasan');NusaUI.render();});await pg.waitForTimeout(400);
await pg.evaluate(()=>document.querySelector('[data-gl-ke]').setAttribute('data-uji-jubin','1'));await bocor('[data-uji-jubin]','Jubin gelaran');
await pg.click('[data-gl-ke]');await pg.waitForTimeout(700);
semak(await pg.evaluate(()=>{const k=document.getElementById('kad-gelaran'),r=k&&k.getBoundingClientRect();return !!k&&k.offsetParent!==null&&r.top<300&&k.querySelectorAll('.gl-sebab').length===2&&/50 \/ 65/.test(k.textContent)&&/30 \/ 55/.test(k.textContent);}),'jubin Profil membuka kad; sebab dipapar');await bocor('#kad-gelaran','Kad gelaran (sebab)');if(process.env.SHOT){await pg.screenshot({path:process.env.SHOT});}
await pg.evaluate(()=>{const S=MyPolitikSave,p=S.loadPlayer();p.gelaran.negeriN.Perak={b1:10,b2:0,b3:0,b4:0};p.gelaran.luar=[{negeri:'Perak',nama:"Dato'",sebab:'fed',tahun:2034,bulan:1}];S.savePlayer(p);NusaUI.render();});await buka();
/* 2. pilih gelaran Perak sebagai utama */
await pg.click('[data-gelaran-utama="Perak|t1"]');await pg.waitForTimeout(500);
semak(/^Dato' Rahim/.test(await nama()),'pilih Dato\' Perak: '+await nama());
await buka();await pg.click('[data-gelaran-utama=""]');await pg.waitForTimeout(500);
semak(/^Datuk Wira Rahim/.test(await nama()),'kembali automatik: '+await nama());
/* 3. Perak T4 -> automatik menjadi Dato' Seri Diraja */
await pg.evaluate(()=>{const S=MyPolitikSave,p=S.loadPlayer();p.gelaran.negeriN.Perak.t1={tahun:2036,bulan:1};p.gelaran.negeriN.Perak.t3={tahun:2036,bulan:1};p.gelaran.negeriN.Perak.t4={tahun:2036,bulan:2};S.savePlayer(p);});
await pg.waitForTimeout(500);semak(/^Dato' Seri Diraja Rahim/.test(await nama()),'T4 Perak menjadi utama: '+await nama());
semak(!err.length,'Ralat JavaScript: '+err.join(' | '));
await br.close();srv.close();if(gagal.length){console.log('GAGAL:\n - '+gagal.join('\n - '));process.exit(1);}else{console.log('Ujian Gelaran lulus.');}})();

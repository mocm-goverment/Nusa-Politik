/* Nusa Politik — tools/ujian-pencapaian.js (v14.48): panel Pencapaian (kategori, tahap, penapis, kemajuan) dan trofi dalam Rumusan Kerjaya; EN tanpa BM bocor.
   Guna: node tools/ujian-pencapaian.js  (SHOT=/tmp/x.png untuk tangkap skrin) */
const fs=require('fs'),path=require('path'),http=require('http');const PW=require('playwright');const ROOT=path.join(__dirname,'..');const P=require('./persekitaran');
const g=P.muat();P.daftar({nama:'Uji Trofi',umur:45,tahunAhli:20});
{const S=g.MyPolitikSave,PRU=g.MyPolitikPRU,KB=g.MyPolitikKabinet,PC=g.MyPolitikPencapaian;
 P.tetap({tahun:2041,bulan:3,jawatanList:[{kod:'ketua_cawangan',jawatan:'Ketua Cawangan',peringkat:'cawangan',pangkat:3},{kod:'ketua_bahagian',jawatan:'Ketua Bahagian',peringkat:'bahagian',pangkat:7}],dr:{speaker:{jawatan:'speaker',penggal:'x'}},
   kw:{bank:{simpanan:0,pinjaman:null},saham:{pegang:{telekom:20000}}},riwayat:{pr:[{i:1,j:'PRU',kr:'P.1',h:'menang'},{i:2,j:'PRU',kr:'P.1',h:'menang'},{i:3,j:'PRU',kr:'P.1',h:'menang'}]}});
 P.tetap({kabinet:Object.assign({},KB.getKabinet(S.loadPlayer()),{hasGovernmentRole:true,roleLevel:'PERDANA_MENTERI',portfolioName:'Perdana Menteri',portfolioId:'pm'})});
 PC.proses({});}
const BEKAL={};g.localStorage._peta.forEach((v,k)=>{BEKAL[k]=v;});BEKAL.nusaLang=process.env.BM?'BM':'EN';
const MIME={'.html':'text/html','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.json':'application/json','.png':'image/png','.csv':'text/csv'};
const srv=http.createServer((q,r)=>{const u=decodeURIComponent(q.url.split('?')[0]),f=path.join(ROOT,u==='/'?'index.html':u);if(!fs.existsSync(f)||!fs.statSync(f).isFile()){r.writeHead(404);return r.end();}r.writeHead(200,{'Content-Type':MIME[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(r);});
(async()=>{await new Promise(r=>srv.listen(0,r));const base='http://127.0.0.1:'+srv.address().port;const br=await PW.chromium.launch();
const pg=await br.newPage({viewport:{width:420,height:900},deviceScaleFactor:process.env.SHOT?2:1});await pg.route('**/*',rt=>rt.request().url().startsWith(base)?rt.continue():rt.abort());
await pg.addInitScript(d=>{if(sessionStorage.getItem('__b'))return;sessionStorage.setItem('__b','1');Object.keys(d).forEach(k=>localStorage.setItem(k,d[k]));},BEKAL);
const err=[];pg.on('pageerror',e=>err.push(e.message));const gagal=[];const semak=(ok,m)=>{if(!ok){gagal.push(m);}};
await pg.goto(base+'/dashboard.html');await pg.waitForSelector('#kandungan:not([hidden])');await pg.evaluate(()=>{try{MyPolitikTutorial.skip()}catch(e){}});
await pg.addStyleTag({content:'.tut-kad,.tut-blok,.tut-sorot,.tut-fab,#mpa-bar,.toast-stack{display:none!important}'});
for(let i=0;i<6;i++){const b=await pg.$('#modal.is-open button');if(!b)break;await b.click();await pg.waitForTimeout(300);}
await pg.locator('#tab-profil').first().evaluate((e)=>e.click()).catch(()=>{});await pg.waitForTimeout(300);
await pg.evaluate(()=>{try{NusaUI.subProfil('pencapaian',true);}catch(e){}const d=document.querySelector('details[data-lipat="pf-pencapaian"]');if(d){d.open=true;}});await pg.waitForTimeout(400);
const sel='details[data-lipat="pf-pencapaian"]';
semak(await pg.$$eval(sel+' .pc-kad',x=>x.length)===48,'48 kad (v16.41: + 2 Bebas; v15.03: + 4 Veteran UMNO)');semak(await pg.$$eval(sel+' .pc-kat',x=>x.length)===6,'6 kategori');
const buka=await pg.$$eval(sel+' .pc-kad.is-buka',x=>x.length);semak(buka>=2,'trofi dibuka: '+buka);
const bmRe=/\b(yang|dan|untuk|dengan|anda|kepada|tidak|dalam|pada|atau|bulan|Pencapaian|Dibuka|dibuka|Kemajuan|Pingat|Gangsa|Perak|Emas|Menang|Dilantik|Pegang|kerusi|jawatan|Semua|Belum|Trofi|watak|penggal|peringkat)\b/;
const bocor=async(s,nm)=>{if(process.env.BM)return;const out=await pg.evaluate(([src,s])=>{const re=new RegExp(src),o=[];const r=document.querySelector(s);if(!r)return['(tiada)'];const w=document.createTreeWalker(r,4);let n;while((n=w.nextNode())){if(n.parentElement.closest('[data-i18n-skip]'))continue;const t=n.textContent.trim();if(t&&re.test(t))o.push(t);}return o;},[bmRe.source,s]);semak(!out.length,nm+' BM bocor:\n    '+out.slice(0,15).join('\n    '));};
await bocor(sel,'Pencapaian');if(process.env.SHOT){await (await pg.$(sel)).screenshot({path:process.env.SHOT});}
await pg.click(sel+' [data-pc-kat="parlimen"]');await pg.waitForTimeout(400);await pg.evaluate(()=>{const d=document.querySelector('details[data-lipat="pf-pencapaian"]');if(d){d.open=true;}});
semak(await pg.$$eval(sel+' .pc-kat',x=>x.length)===1,'penapis Parlimen: 1 kategori');
await pg.click(sel+' [data-pc-kat="kunci"]');await pg.waitForTimeout(400);await pg.evaluate(()=>{const d=document.querySelector('details[data-lipat="pf-pencapaian"]');if(d){d.open=true;}});
semak(await pg.$$eval(sel+' .pc-kad.is-buka',x=>x.length)===0,'penapis Belum dibuka');
const rk=await pg.evaluate(()=>NusaPencapaian_UI.ringkas(MyPolitikSave.loadPlayer()));semak(/lg-trofi/.test(rk)&&/⭐/.test(rk),'trofi untuk Rumusan Kerjaya');
semak(!err.length,'Ralat JavaScript: '+err.join(' | '));
await br.close();srv.close();if(gagal.length){console.log('GAGAL:\n - '+gagal.join('\n - '));process.exit(1);}else{console.log('Ujian Pencapaian lulus.');}})();

/* Nusa Politik — tools/ujian-kewangan.js (v14.39): tab Harta sub-tab Bank (simpan, simpanan tetap, pinjaman), Saham (beli, jual, maklumat dalaman),
   Pendapatan (ceramah, buku, pengarah). EN tanpa BM bocor. Guna: node tools/ujian-kewangan.js */
const fs=require('fs'),path=require('path'),http=require('http');const PW=require('playwright');const ROOT=path.join(__dirname,'..');const P=require('./persekitaran');
const g=P.muat();P.daftar({nama:'Uji Kewangan',umur:45,tahunAhli:20});P.tetap({tahun:2027,bulan:2,ap:20,myr:90000,ip:1500,kabinet:{hasGovernmentRole:true,roleLevel:'MENTERI_PENUH',portfolioName:'Menteri Kerja Raya',portfolioId:'x'}});{const K=g.MyPolitikKewangan;K.prosesBulan({rng:()=>0.01});}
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
const buka=async()=>{await pg.locator('#tab-profil').first().evaluate((e)=>e.click()).catch(()=>{});await pg.waitForTimeout(300);await pg.evaluate(()=>{try{NusaUI.subProfil('peribadi',true);}catch(e){}const d=document.querySelector('details[data-lipat="pf-harta"]');if(d){d.open=true;}});await pg.waitForTimeout(400);};
await buka();
const bmRe=/\b(yang|dan|untuk|dengan|anda|kepada|tidak|dalam|pada|atau|boleh|setiap|bulan|tahun|sebulan|setahun|Simpan|Keluar|Buka|Pinjam|Lunaskan|Tunai|Akaun|Simpanan|Pinjaman|Ansuran|Kaunter|Harga|Pegangan|Jual|Nilai|Ceramah|Terbitkan|Terima|Berhenti|Pengarah|Perunding|Pendapatan|Sewa|Maklumat|ansuran|yuran|dividen|kaunter|rekaan|Saham|Elaun|Risiko|Rasuah|Tolak|Terima|Lapor|Tawaran|Kes|Siasatan|reman|Didakwa|Perbicaraan|Keputusan|Pilih|pembelaan|Peguam|Sahkan|Dipenjara|tahun|Rayuan|Failkan|Pengampunan|Mohon|Memoir|Tulis|Teruskan|Bukti|Hilang|kelayakan)\b/;
const bocor=async(nm)=>{if(process.env.BM)return;const out=await pg.evaluate((src)=>{const re=new RegExp(src),o=[];const s=document.querySelector('.kw-isi');const w=document.createTreeWalker(s,4);let n;while((n=w.nextNode())){if(n.parentElement.closest('[data-i18n-skip]'))continue;const t=n.textContent.trim();if(t&&re.test(t))o.push(t);}return o;},bmRe.source);if(process.env.DUMP)console.log('=== '+nm+'\n'+(await pg.$eval('.kw-isi',e=>e.innerText)));semak(!out.length,nm+' BM bocor:\n    '+out.slice(0,process.env.DUMP?99:12).join('\n    '));};
const shot=async(n)=>{if(process.env.SHOT){await (await pg.$('.kw-isi')).screenshot({path:process.env.SHOT.replace('.png','-'+n+'.png')});}};
const klik=async(s)=>{await pg.click(s);await pg.waitForTimeout(350);await pg.evaluate(()=>{const d=document.querySelector('details[data-lipat="pf-harta"]');if(d){d.open=true;}});};
await klik('[data-kw="tab"][data-id="bank"]');await bocor('Bank');
await pg.fill('.kw-borang >> nth=0 >> .kw-n','20000');await klik('[data-kw="simpan"]');
let st=await pg.evaluate(()=>MyPolitikKewangan.getKW(MyPolitikSave.loadPlayer()).bank);semak(st.simpanan===20000,'simpan: '+JSON.stringify(st));
await pg.fill('.kw-borang >> nth=1 >> .kw-n','5000');await klik('[data-kw="tetap"]');await pg.fill('.kw-borang >> nth=-1 >> .kw-n','10000');await klik('[data-kw="pinjam"]');
st=await pg.evaluate(()=>MyPolitikKewangan.getKW(MyPolitikSave.loadPlayer()).bank);semak(st.tetap&&st.tetap.jumlah===5000&&st.pinjaman&&st.pinjaman.baki>10000,'tetap/pinjam: '+JSON.stringify(st));await bocor('Bank aktif');await shot('bank');
await klik('[data-kw="tab"][data-id="saham"]');await bocor('Saham');semak(!!(await pg.$('.kw-tip')),'maklumat dalaman ditanda');
const tip=await pg.evaluate(()=>MyPolitikKewangan.keadaan(MyPolitikSave.loadPlayer()).tip.id);await klik('[data-kw="beli"][data-id="'+tip+'"]');await klik('[data-kw="beli"][data-id="telekom"]');
st=await pg.evaluate(()=>MyPolitikKewangan.getKW(MyPolitikSave.loadPlayer()).saham);semak(st.pegang[tip]===100&&st.pegang.telekom===100&&st.dalam&&st.dalam.id===tip,'saham: '+JSON.stringify(st.pegang));await bocor('Saham pegang');await shot('saham');
await klik('[data-kw="jual"][data-id="telekom"]');st=await pg.evaluate(()=>MyPolitikKewangan.getKW(MyPolitikSave.loadPlayer()).saham.pegang);semak(!st.telekom,'jual');
await klik('[data-kw="tab"][data-id="pendapatan"]');await bocor('Pendapatan');await klik('[data-kw="ceramah"]');await klik('[data-kw="buku"]');await klik('[data-kw="togol"][data-id="pengarah"]');
st=await pg.evaluate(()=>MyPolitikKewangan.getKW(MyPolitikSave.loadPlayer()).pendapatan);semak(st.ceramah>0&&st.buku&&st.pengarah,'pendapatan: '+JSON.stringify(st));await bocor('Pendapatan aktif');await shot('pendapatan');
await klik('[data-kw="tab"][data-id="aset"]');semak(!!(await pg.$('[data-act="harta-beli"]')),'Aset: katalog sedia ada');
/* v14.40 SPRM */
semak((await pg.$$eval('[data-kw="tab"]',x=>x.length))===5,'5 sub-tab (SPRM)');
await pg.evaluate(()=>{const p=MyPolitikSave.loadPlayer(),x=MyPolitikSPRM.getSPRM(p);x.tawaran={id:'balak',nilai:420000,bulan:p.tahun*12+p.bulan};MyPolitikSave.applyEffects({},{kiraTindakan:false,patch:{sprm:x}});NusaUI.render();});await pg.waitForTimeout(300);
await klik('[data-kw="tab"][data-id="sprm"]');await bocor('SPRM tawaran');await shot('sprm-tawaran');await klik('[data-kw="tawaran"][data-id="lapor"]');
st=await pg.evaluate(()=>MyPolitikSPRM.getSPRM(MyPolitikSave.loadPlayer()));semak(!st.tawaran&&st.sejarah.some(x=>/Lapor/.test(x.teks)),'lapor: '+JSON.stringify(st.sejarah));
await pg.evaluate(()=>{const p=MyPolitikSave.loadPlayer(),x=MyPolitikSPRM.getSPRM(p),i=p.tahun*12+p.bulan;x.kes={tahap:'dakwa',mula:i-2,dakwa:i};MyPolitikSave.applyEffects({},{kiraTindakan:false,patch:{sprm:x}});NusaUI.render();});await pg.waitForTimeout(300);
await bocor('SPRM dakwa');await shot('sprm-dakwa');await pg.check('input[name=kw-bela][value=politik]');await klik('[data-kw="bela"]');
st=await pg.evaluate(()=>MyPolitikSPRM.getSPRM(MyPolitikSave.loadPlayer()).kes);semak(st&&st.tahap==='bicara'&&st.bela==='politik','bela: '+JSON.stringify(st));await bocor('SPRM bicara');
await pg.evaluate(()=>{const p=MyPolitikSave.loadPlayer(),x=MyPolitikSPRM.getSPRM(p),i=p.tahun*12+p.bulan;x.kes=null;x.penjara={mula:i,hingga:i+36,tahun:3,rayuan:false,ampun:0,memoir:false};x.hilangLayak={hingga:i+96};MyPolitikSave.applyEffects({},{kiraTindakan:false,patch:{sprm:x}});NusaUI.render();});await pg.waitForTimeout(400);
await bocor('SPRM penjara');await shot('sprm-penjara');semak(await pg.evaluate(()=>{const b=document.getElementById('p-gantung');return !!b&&!b.hidden&&/🔒/.test(b.textContent);}),'banner penjara');
if(!process.env.BM){const bt=await pg.$eval('#p-gantung',e=>e.innerText);semak(!/sedang menjalani|Tiada AP|bebas /.test(bt),'banner BM bocor: '+bt);}
await klik('[data-kw="memoir"]');semak(await pg.evaluate(()=>MyPolitikSPRM.getSPRM(MyPolitikSave.loadPlayer()).penjara.memoir),'memoir');
/* v14.47 Papan Integriti: surat & Audit SPRM */
await pg.evaluate(()=>{const p=MyPolitikSave.loadPlayer(),x=MyPolitikSPRM.getSPRM(p),i=p.tahun*12+p.bulan;x.penjara=null;x.hilangLayak=null;x.kes=null;x.risiko=63;x.sumber={rasuah:30,aset:15,kabinet:12,konflik:6};x.surat=null;x.audit={bulan:i};x.tenang=0;
  const h=MyPolitikHarta.getHarta(p);h.cukaiElak=13500;MyPolitikSave.applyEffects({},{kiraTindakan:false,patch:{sprm:x,harta:h,myr:500000}});NusaUI.render();});await pg.waitForTimeout(300);
await klik('[data-kw="tab"][data-id="sprm"]');semak(/Integri/.test(await pg.$eval('[data-kw="tab"][data-id="sprm"]',e=>e.textContent)),'label sub-tab Integriti');
semak(await pg.$$eval('.kw-isi .ht-jadual tr',x=>x.length)>=4,'pecahan sumber Risiko SPRM');await bocor('Integriti audit');if(process.env.SHOT){await (await pg.$('.kw-isi')).screenshot({path:process.env.SHOT.replace('.png','-integriti.png')});}
await klik('[data-kw="audit"][data-id="kerjasama"]');st=await pg.evaluate(()=>MyPolitikSPRM.keadaan(MyPolitikSave.loadPlayer()));semak(!st.audit&&st.risiko===38&&st.tenang===12,'audit kerjasama: '+JSON.stringify({a:st.audit,r:st.risiko,t:st.tenang}));
await pg.evaluate(()=>{const p=MyPolitikSave.loadPlayer(),x=MyPolitikSPRM.getSPRM(p);x.surat={bulan:p.tahun*12+p.bulan};MyPolitikSave.applyEffects({},{kiraTindakan:false,patch:{sprm:x,ap:5}});NusaUI.render();});await pg.waitForTimeout(300);
await pg.evaluate(()=>{const d=document.querySelector('details[data-lipat="pf-harta"]');if(d){d.open=true;}});await bocor('Integriti surat');await klik('[data-kw="surat"][data-id="kerjasama"]');
st=await pg.evaluate(()=>MyPolitikSPRM.keadaan(MyPolitikSave.loadPlayer()));semak(!st.surat&&st.risiko===28,'surat kerjasama: '+st.risiko);
/* v16.30 Halang siasatan */
await pg.evaluate(()=>{const p=MyPolitikSave.loadPlayer(),x=MyPolitikSPRM.getSPRM(p);x.risiko=60;x.sumber={rasuah:60};x.bukti=[{nilai:500000,tahun:p.tahun,bulan:p.bulan}];x.kes=null;x.surat=null;MyPolitikSave.applyEffects({},{kiraTindakan:false,patch:{sprm:x}});MyPolitikSPRM.setRng(()=>0.9);NusaUI.render();});await pg.waitForTimeout(300);
await pg.evaluate(()=>{const d=document.querySelector('details[data-lipat="pf-harta"]');if(d){d.open=true;}});await bocor('Halang siasatan');await shot('halang');await klik('[data-kw="halang"][data-id="musnah"]');
if(!process.env.BM){const mh=await pg.$eval('#modal.is-open',e=>e.innerText);semak(!/ditahan|tahun|Teruskan/.test(mh),'modal BM: '+mh);}
await pg.click('#modal.is-open .btn--gold');await pg.waitForTimeout(400);semak(await pg.evaluate(()=>(MyPolitikSPRM.getSPRM(MyPolitikSave.loadPlayer()).kes||{}).tahap)==='reman','halang gagal: reman');
semak(!err.length,'Ralat JavaScript: '+err.join(' | '));
await br.close();srv.close();if(gagal.length){console.log('GAGAL:\n - '+gagal.join('\n - '));process.exit(1);}else{console.log('Ujian Kewangan + SPRM lulus.');}})();

/* Nusa Politik — tools/ujian-pendapatan.js (v14.42): Penyata Pendapatan (Harta › Pendapatan + tetingkap Teruskan bulan), sejarah 12 bulan,
   semua sumber (elaun, bank, saham, royalti, pengarah, sewa, kos). EN tanpa BM bocor. Guna: node tools/ujian-pendapatan.js  (SHOT=/tmp/x.png untuk tangkap skrin) */
const fs=require('fs'),path=require('path'),http=require('http');const PW=require('playwright');const ROOT=path.join(__dirname,'..');const P=require('./persekitaran');
const g=P.muat();P.daftar({nama:'Uji Pendapatan',umur:45,tahunAhli:20});
P.tetap({tahun:2027,bulan:2,ap:20,myr:90000,ip:1500,pendidikan:{tahap:'ijazah'},kabinet:{hasGovernmentRole:true,roleLevel:'MENTERI_PENUH',portfolioName:'Menteri Kerja Raya',portfolioId:'x'}});
{const S=g.MyPolitikSave,PRU=g.MyPolitikPRU,KW=g.MyPolitikKewangan;
 P.tetap({pru:Object.assign({},PRU.getPRU(S.loadPlayer()),{status:{jenis:'MP',kerusi:'Y',sejakTahun:2026,sejakBulan:1,kerajaan:true}})});
 const kw=KW.getKW(S.loadPlayer());kw.bank.simpanan=40000;kw.bank.pinjaman={baki:10000,ansuran:337,tunggak:0};kw.pendapatan.pengarah=true;kw.pendapatan.buku={baki:14};kw.saham.pegang.telekom=500;
 const sj=[];for(let i=0;i<10;i++){const m=8000+i*700,k=i===3?12000:3000+i*100;sj.push({b:((i+4)%12)+1,t:2026,masuk:m,keluar:k,bersih:m-k});}
 P.tetap({kw:kw,harta:Object.assign({},g.MyPolitikHarta.getHarta(S.loadPlayer()),{aset:{rumah:true}}),pendapatan:{semasa:{masuk:0,keluar:0},sejarah:sj,bulanKerja:60}});}
const BEKAL={};g.localStorage._peta.forEach((v,k)=>{BEKAL[k]=v;});BEKAL.nusaLang=process.env.BM?'BM':'EN';
const MIME={'.html':'text/html','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.json':'application/json','.png':'image/png','.csv':'text/csv'};
const srv=http.createServer((q,r)=>{const u=decodeURIComponent(q.url.split('?')[0]),f=path.join(ROOT,u==='/'?'index.html':u);if(!fs.existsSync(f)||!fs.statSync(f).isFile()){r.writeHead(404);return r.end();}r.writeHead(200,{'Content-Type':MIME[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(r);});
(async()=>{await new Promise(r=>srv.listen(0,r));const base='http://127.0.0.1:'+srv.address().port;const br=await PW.chromium.launch();
const pg=await br.newPage({viewport:{width:420,height:900},deviceScaleFactor:process.env.SHOT?2:1});await pg.route('**/*',rt=>rt.request().url().startsWith(base)?rt.continue():rt.abort());
await pg.addInitScript(d=>{if(sessionStorage.getItem('__b'))return;sessionStorage.setItem('__b','1');Object.keys(d).forEach(k=>localStorage.setItem(k,d[k]));},BEKAL);
const err=[];pg.on('pageerror',e=>err.push(e.message));const gagal=[];const semak=(ok,m)=>{if(!ok){gagal.push(m);}};
await pg.goto(base+'/dashboard.html');await pg.waitForSelector('#kandungan:not([hidden])');await pg.evaluate(()=>{try{MyPolitikTutorial.skip()}catch(e){}});
await pg.addStyleTag({content:'.tut-kad,.tut-blok,.tut-sorot,.tut-fab,#mpa-bar,.toast-stack{display:none!important}'});
for(let i=0;i<5;i++){const b=await pg.$('#modal.is-open button');if(!b)break;await b.click();await pg.waitForTimeout(300);}
await pg.locator('#tab-profil').first().evaluate((e)=>e.click()).catch(()=>{});await pg.waitForTimeout(300);
await pg.evaluate(()=>{try{NusaUI.subProfil('peribadi',true);}catch(e){}const d=document.querySelector('details[data-lipat="pf-harta"]');if(d){d.open=true;}});await pg.waitForTimeout(400);
await pg.click('[data-kw="tab"][data-id="pendapatan"]');await pg.waitForTimeout(350);await pg.evaluate(()=>{const d=document.querySelector('details[data-lipat="pf-harta"]');if(d){d.open=true;}});
const bmRe=/\b(yang|dan|untuk|dengan|anda|kepada|tidak|dalam|pada|atau|boleh|setiap|bulan|tahun|sebulan|Elaun|Gaji|Pendapatan|Penyata|Kerjaya|Pelaburan|Kos|potongan|Royalti|Faedah|akaun|simpanan|Dividen|Disember|Ansuran|pinjaman|Sewa|Penyelenggaraan|Cukai|Masuk|Keluar|Bersih|Sebenar|Purata|lepas|baki|dihentikan|pengalaman|pendidikan|anggaran|Pengarah|Perunding|Caruman|Bonus|Pulangan)\b/;
const bocor=async(sel,nm)=>{if(process.env.BM)return;const out=await pg.evaluate(([src,sel])=>{const re=new RegExp(src),o=[];const s=document.querySelector(sel);if(!s)return['(tiada '+sel+')'];const w=document.createTreeWalker(s,4);let n;while((n=w.nextNode())){if(n.parentElement.closest('[data-i18n-skip]'))continue;const t=n.textContent.trim();if(t&&re.test(t))o.push(t);}return o;},[bmRe.source,sel]);semak(!out.length,nm+' BM bocor:\n    '+out.slice(0,15).join('\n    '));};
const pn=await pg.evaluate(()=>MyPolitikPendapatan.penyata(MyPolitikSave.loadPlayer()));
const nama=pn.kumpulan.reduce((a,k)=>a.concat(k.item.map(i=>i.nama)),[]);
['Gaji Ahli Parlimen','Gaji Menteri Penuh','Cukai pendapatan','Kos pusat khidmat rakyat','Caruman gaji kepada parti','Pendapatan kerjaya','Pengarah syarikat','Royalti buku','Faedah akaun simpanan','Dividen saham','Ansuran pinjaman peribadi','Sewa hartanah','Penyelenggaraan aset','Kos operasi jawatan pusat'].forEach(n=>semak(nama.indexOf(n)>=0||n==='Kos operasi jawatan pusat','penyata tiada '+n+': '+nama.join(', ')));
semak(await pg.$$eval('.kw-isi .pn-ln',x=>x.length)>=9,'baris penyata Harta › Pendapatan');
semak(await pg.$$eval('.kw-isi .pn-kotak',x=>x.length)===1&&await pg.$$eval('.kw-isi .pn-dana',x=>x.length)===1,'v15.02: kotak dana bersih & baris Dana di Harta › Pendapatan');
semak(await pg.$$eval('.kw-isi .pn-bar',x=>x.length)===10,'10 bar sejarah');semak(await pg.$$eval('.kw-isi .pn-bar.is-rugi',x=>x.length)===1,'1 bulan rugi');
await bocor('.kw-isi','Harta › Pendapatan');
if(process.env.SHOT){await (await pg.$('.kw-isi')).screenshot({path:process.env.SHOT.replace('.png','-harta.png')});}
/* tetingkap Teruskan bulan */
await pg.evaluate(()=>document.getElementById('btn-tahun').click());await pg.waitForSelector('#modal.is-open .pn-modal',{timeout:5000}).catch(()=>{});
semak(!!(await pg.$('#modal.is-open .pn-modal[open]')),'penyata dalam tetingkap Teruskan');
semak(await pg.$$eval('#modal.is-open .pn-ln',x=>x.length)===await pg.$$eval('.kw-isi .pn-ln',x=>x.length),'baris sama dengan Harta › Pendapatan');
const jum=await pg.$eval('#modal.is-open .pn-kotak strong',e=>e.textContent).catch(()=>'');semak(jum.replace(/[^0-9]/g,'')===String(Math.abs(pn.bersih)),'jumlah bersih tetingkap = penyata: '+jum+' vs '+pn.bersih);
/* v15.02 (baris 83): kotak dana bersih + baki sekarang → selepas */
const myr0=await pg.evaluate(()=>MyPolitikSave.loadPlayer().myr);
const kt=await pg.$eval('#modal.is-open .pn-kotak b',e=>e.textContent).catch(()=>'');semak(kt.replace(/[^0-9→]/g,'')===String(Math.round(myr0))+'→'+String(Math.round(myr0+pn.bersih)),'v15.02: tetingkap Dana sekarang → selepas: '+kt);
semak(!(await pg.$('#modal.is-open .pn-dana')),'v15.02: tetingkap tanpa baris Dana berganda');
await bocor('#modal.is-open','Tetingkap Teruskan');
if(process.env.SHOT){await (await pg.$('#modal.is-open .modal__box, #modal.is-open')).screenshot({path:process.env.SHOT.replace('.png','-modal.png')});}
const m0=await pg.evaluate(()=>{window.__teks=[];new MutationObserver(ms=>ms.forEach(m=>m.addedNodes.forEach(n=>{if(n.textContent)window.__teks.push(n.textContent);}))).observe(document.body,{childList:true,subtree:true});return MyPolitikSave.loadPlayer().myr;});
await pg.click('#modal.is-open button.btn--gold');await pg.waitForTimeout(800);
for(let i=0;i<6;i++){const b=await pg.$('#modal.is-open button');if(!b)break;await b.click();await pg.waitForTimeout(250);}
const st=await pg.evaluate(()=>{const p=MyPolitikSave.loadPlayer();return {sj:p.pendapatan.sejarah,myr:p.myr,bk:p.pendapatan.bulanKerja};});
semak(st.sj.length===11&&st.sj[10].b===2&&st.sj[10].t===2027,'bulan 2/2027 direkod: '+JSON.stringify(st.sj.slice(-1)));
semak(await pg.evaluate(()=>window.__teks.some(t=>/(Dana|Funds) [+−]RM [\d,]+ \(RM/.test(t))),'v15.02: toast menyebut perubahan dana: '+(await pg.evaluate(()=>window.__teks.filter(t=>/RM/.test(t)).slice(0,2).join(' || '))));
semak(st.sj[10].bersih===st.myr-m0,'bersih sebenar = perubahan dana: '+st.sj[10].bersih+' vs '+(st.myr-m0));
semak(st.bk===60,'Menteri: bulan bekerja tidak bertambah');
semak(pn.bersih===st.myr-m0,'v15.02: jangkaan bersih penyata = perubahan dana sebenar: '+pn.bersih+' vs '+(st.myr-m0));
semak(!err.length,'Ralat JavaScript: '+err.join(' | '));
await br.close();srv.close();if(gagal.length){console.log('GAGAL:\n - '+gagal.join('\n - '));process.exit(1);}else{console.log('Ujian Pendapatan lulus.');}})();

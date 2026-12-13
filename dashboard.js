const sb=CFG.url&&CFG.key&&window.supabase?supabase.createClient(CFG.url,CFG.key):null;
let U=null,masalah='';
const $id=id=>document.getElementById(id);
const baca=k=>{try{return JSON.parse(localStorage.getItem(k)||'null')}catch(e){return null}};
const tulis=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
function gabung(a,b){const o={};for(const src of [a,b])for(const k in src||{}){const m=new Map([...(o[k]||[]),...src[k]].map(x=>[x.d,x]));o[k]=[...m.values()].sort((x,y)=>x.d-y.d)}return o}
async function sinkron(){tulis('skd:'+U.id,R);if(!sb)return;
 const {data,error}=await sb.from('progress').select('data').eq('user_id',U.id).maybeSingle();
 if(!error){R=gabung(data?.data,R);tulis('skd:'+U.id,R)}
 const e=error||(await sb.from('progress').upsert({user_id:U.id,nama:U.nama,data:R,updated_at:new Date().toISOString()})).error;
 masalah=e?'Progres belum tersimpan ke server, baru di perangkat ini.':''}
async function masuk(u){U=u;R=baca('skd:'+u.id)||{};await sinkron();document.body.classList.remove('tamu');$id('siapa').textContent=u.nama;home()}
async function keluar(){if(sb)await sb.auth.signOut();else tulis('skd:user',null);location.reload()}
function layarMasuk(){document.body.classList.add('tamu');
 $.innerHTML=`<div class="card" style="max-width:24rem;margin:2rem auto"><h2>Masuk ke SKD Prep</h2><input id="nm" placeholder="Nama (untuk daftar)">${sb?'<input id="em" type="email" placeholder="Email"><input id="pw" type="password" placeholder="Kata sandi (min. 6 karakter)">':'<p><small>Mode lokal: progres hanya tersimpan di perangkat ini.</small></p>'}<p id="psn" class="no"></p></div>`;
 const c=$.firstChild,nm=()=>$id('nm').value.trim();
 if(!sb){c.append(btn('Mulai belajar',()=>{if(!nm())return;const u={id:'lokal-'+nm().toLowerCase(),nama:nm()};tulis('skd:user',u);masuk(u)},'pri'));return}
 const kirim=async daftar=>{const cred={email:$id('em').value.trim(),password:$id('pw').value};
  if(daftar&&!nm()){$id('psn').textContent='Isi nama terlebih dahulu.';return}
  const {data,error}=daftar?await sb.auth.signUp({...cred,options:{data:{nama:nm()},emailRedirectTo:location.href}}):await sb.auth.signInWithPassword(cred);
  if(error)$id('psn').textContent=error.message;else if(!data.session)$id('psn').textContent='Cek email untuk konfirmasi, lalu masuk.';else pakai(data.session)};
 c.append(btn('Masuk',()=>kirim(false),'pri'),btn('Daftar akun baru',()=>kirim(true)))}
const pakai=s=>masuk({id:s.user.id,nama:s.user.user_metadata.nama||s.user.email});
const riwayat=()=>Object.values(R).flat().sort((a,b)=>b.d-a.d);
const tgl=d=>new Date(d).toLocaleString('id-ID',{dateStyle:'medium',timeStyle:'short'});
const baris=h=>h.map(x=>`<p><b>${esc(x.nama||'Latihan')}</b> · ${x.p}%<br><small>${tgl(x.d)}</small></p>`).join('')||'<p><small>Belum ada aktivitas.</small></p>';
function buka(v){clearInterval(timer);document.body.classList.remove('kuis');document.querySelectorAll('aside button').forEach(b=>b.classList.toggle('aktif',b.dataset.v===v));$.innerHTML='';scrollTo(0,0)}
function kartuTopik(c){const g=document.createElement('div');g.className='grid';const ikon={TWK:'🏛️',TIU:'🧮',TKP:'🤝'};
 for(const t of new Set(BANK.filter(x=>x.c==c).map(x=>x.t))){const l=BANK.filter(x=>x.c==c&&x.t==t),r=R[c+t],p=r?r.at(-1).p:0;
  g.append(btn(`<span class="ic">${ikon[c]}</span><strong>${esc(t)}</strong><small>${l.length} soal · ${r?'terbaik '+Math.max(...r.map(x=>x.p))+'%':'belum dicoba'}</small><span class="bar"><i class="${p<70?'low':''}" style="width:${p}%"></i></span>`,()=>mulai(l,c+t,t),'top'))}return g}
function tabs(ulang){const d=document.createElement('div');d.className='tabs';for(const k of ['TWK','TIU','TKP'])d.append(btn(k,()=>{TAB=k;ulang()},k==TAB?'aktif':''));return d}
const sim=c=>mulai(acak(BANK.filter(x=>x.c==c)).slice(0,c=='TWK'?30:c=='TIU'?35:45),c+'sim','Simulasi '+c);
function home(){buka('home');const h=riwayat(),jum=k=>h.reduce((a,x)=>a+(x[k]||0),0),m=jum('m');
 const topik=[...new Set(BANK.filter(x=>x.c==TAB).map(x=>x.t))],lulus=Math.round(topik.filter(t=>(R[TAB+t]||[]).some(x=>x.p>=70)).length/topik.length*100);
 $.innerHTML=`<h2>👋 Selamat datang, ${esc(U.nama)}!</h2>${masalah?`<p class="no">${masalah}</p>`:''}<div class="stats"><div class="card">Total dikerjakan<b>${jum('n')}</b>soal</div><div class="card">Akurasi<b>${m?Math.round(jum('s')/m*100):0}%</b>dari skor</div><div class="card">Waktu belajar<b>${(jum('w')/3600).toFixed(1)}</b>jam</div></div><div class="hero"><h2>Siap taklukkan<br><em>SKD CPNS 2026?</em></h2><p>Tingkatkan kemampuanmu lewat latihan.</p></div><div class="dash"><section></section><div><div class="card" style="text-align:center"><b>Target Belajar</b><p><small>Lulus (≥70%) minimal 80% topik ${TAB}</small></p><div class="ring" style="--p:${lulus};--c:var(--ok)"><div><b>${lulus}%</b></div></div></div><div class="card"><b>Aktivitas Terbaru</b>${baris(h.slice(0,3))}</div></div></div>`;
 $.querySelector('.hero').append(btn('▶ Mulai Simulasi',()=>sim(TAB)));
 $.querySelector('.dash section').append(tabs(home),btn('▶ Mulai simulasi campuran',()=>sim(TAB),'pri'),kartuTopik(TAB))}
function bank(){buka('bank');$.append(tabs(bank),kartuTopik(TAB))}
function cat(){buka('cat');$.innerHTML='<h2>Simulasi CAT</h2>';for(const c of ['TWK','TIU','TKP'])$.append(btn('Mulai simulasi '+c,()=>sim(c),'pri'))}
function log(){buka('log');$.innerHTML=`<h2>Riwayat</h2><div class="card">${baris(riwayat())}</div>`}
function bahas(){buka('bahas');const q=new Set(riwayat().flatMap(x=>x.x||[])),l=BANK.filter(x=>q.has(x.q));
 $.innerHTML='<h2>Pembahasan soal yang pernah keliru</h2>'+(l.map(x=>`<article><p class="q">${esc(x.q)}</p><p class="ok">${esc(x.o[x.a])}</p><small>${esc(x.e)}</small></article>`).join('')||'<p>Belum ada.</p>')}
if(sb)sb.auth.getSession().then(({data})=>data.session?pakai(data.session):layarMasuk());else{const u=baca('skd:user');u?masuk(u):layarMasuk()}

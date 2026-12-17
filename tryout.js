const mul=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
function paketTO(c){const r=mul(674+c.charCodeAt(2)),a=BANK.filter(x=>x.c==c).map(x=>[r(),x]).sort((p,q)=>p[0]-q[0]).map(p=>p[1]);return [0,1,2].map(i=>a.slice(i*110,i*110+110))}
function batas(d){S.batas=d;clearInterval(timer);timer=setInterval(()=>{const s=Math.max(0,d-((Date.now()-S.t0)/1000|0)),e=document.getElementById('jam');if(e)e.textContent=`sisa ${s/60|0}:${String(s%60).padStart(2,'0')}`;if(!s){clearInterval(timer);siap=Date.now();selesai()}},1000)}
function tryout(){buka('tryout');$.innerHTML='<h2>Try Out</h2><p>Tiap paket berisi 110 soal dengan waktu 100 menit. Soal kosong dihitung salah, dan ujian selesai otomatis saat waktu habis.</p>';
 for(const c of ['TWK','TIU','TKP']){$.insertAdjacentHTML('beforeend',`<h2>Try Out ${c}</h2>`);const g=document.createElement('div');g.className='grid';
  paketTO(c).forEach((l,i)=>{const k=`TO-${c}-${i+1}`,r=R[k],p=r?r.at(-1).p:0;
   g.append(btn(`<span class="ic">📝</span><strong>Try Out ${c} ${i+1}</strong><small>${l.length} soal · ${r?r.length+'x dicoba, terbaik '+Math.max(...r.map(x=>x.p))+'%':'belum dicoba'}</small><span class="bar"><i class="${p<70?'low':''}" style="width:${p}%"></i></span>`,()=>{mulai(l,k,`Try Out ${c} ${i+1}`);batas(6000)},'top'))});$.append(g)}}

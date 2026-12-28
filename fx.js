(()=>{const $=id=>document.getElementById(id),b=document.body,rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
/* splash */
if(b.classList.contains('p-splash')){const h=$('hadith'),c=$('count');
 b.style.setProperty('--dur',(parseInt(c&&c.textContent)||6)+'s');
 if(h){h.innerHTML=h.textContent.trim().split(/\s+/).map((w,i)=>`<span style="animation-delay:${.35+i*.13}s">${w}</span>`).join(' ')}
 const s=document.createElement('a');s.className='skip';s.href='page1.html';s.textContent='تخطي';b.appendChild(s);
 if(!rm){const cv=document.createElement('canvas');cv.id='sky';b.prepend(cv);const x=cv.getContext('2d');let W,H,P=[];
  const rs=()=>{W=cv.width=innerWidth;H=cv.height=innerHeight;P=Array.from({length:Math.round(W*H/16000)},()=>({x:Math.random()*W,y:Math.random()*H,r:Math.random()*1.8+.4,v:Math.random()*.35+.08,p:Math.random()*6.28,l:Math.random()<.35}))};rs();addEventListener('resize',rs);
  (function f(t){x.clearRect(0,0,W,H);for(const p of P){p.y-=p.v;p.x+=Math.sin(t/2000+p.p)*.25;if(p.y<-5){p.y=H+5;p.x=Math.random()*W}x.globalAlpha=.25+.55*Math.abs(Math.sin(t/900+p.p));x.fillStyle=p.l?'#e8c776':'#f4f6f1';x.beginPath();x.arc(p.x,p.y,p.r,0,6.283);x.fill()}requestAnimationFrame(f)})(0)}}
/* home */
const hj=$('hijri'),ck=$('clock'),gr=$('greet');
if(hj||ck){const t=()=>{const d=new Date();try{hj&&(hj.textContent=new Intl.DateTimeFormat('ar-EG-u-ca-islamic-umalqura',{day:'numeric',month:'long',year:'numeric'}).format(d))}catch(e){}
 ck&&(ck.textContent=d.toLocaleTimeString('ar-EG',{hour:'2-digit',minute:'2-digit'}));gr&&(gr.textContent=d.getHours()<12?'صباح الخير':d.getHours()<18?'نهارك سعيد':'مساء الخير')};t();setInterval(t,20000)}
/* zikr */
const zc=document.querySelector('.zikr-container');
if(zc){const cards=[...zc.querySelectorAll('.zikr')],n=cards.length;
 cards.forEach((c,i)=>{const g=c.querySelector('.count-badge,.count'),tt=parseInt(g.textContent)||1;c.style.animationDelay=Math.min(i,8)*.05+'s';
  new MutationObserver(()=>g.style.setProperty('--p',(parseInt(g.textContent)||0)/tt)).observe(g,{childList:true,characterData:true,subtree:true})});
 const m=document.createElement('div');m.className='meter';m.innerHTML=`<span><b id="mD">0</b> / ${n}</span><i><u id="mU"></u></i>`;zc.parentNode.insertBefore(m,zc);
 const f=document.createElement('div');f.className='fin';f.innerHTML='<div><div class="ck"></div><h2>تقبّل الله طاعتك</h2><p>أتممت الأذكار كاملة</p><a href="azkar.html">رجوع</a><button type="button">إغلاق</button></div>';b.appendChild(f);f.querySelector('button').onclick=()=>f.classList.remove('on');
 let fin=false;const up=()=>{const d=cards.filter(c=>c.classList.contains('done')).length;$('mD').textContent=d;$('mU').style.width=d/n*100+'%';if(d===n&&n&&!fin){fin=true;setTimeout(()=>{f.classList.add('on');navigator.vibrate&&navigator.vibrate([60,40,60])},350)}};
 new MutationObserver(up).observe(zc,{subtree:true,attributes:true,attributeFilter:['class']});up()}
/* ebtehalat */
const au=$('mainAudio'),fp=$('fullPlayer');
if(fp&&au){au.addEventListener('play',()=>b.classList.add('playing'));['pause','ended'].forEach(e=>au.addEventListener(e,()=>b.classList.remove('playing')));
 const im=$('fullPlayingImg');new MutationObserver(()=>fp.style.setProperty('--art',`url("${im.src}")`)).observe(im,{attributes:true,attributeFilter:['src']});
 new MutationObserver(()=>b.classList.toggle('pexp',fp.classList.contains('open'))).observe(fp,{attributes:true,attributeFilter:['class']});
 document.addEventListener('click',e=>{if(b.classList.contains('pexp')&&!e.target.closest('.full-player,.mini-player'))closeFullPlayer()})}

/* next prayer on home */
const np=$('nextP');if(np){const N={Fajr:'الفجر',Dhuhr:'الظهر',Asr:'العصر',Maghrib:'المغرب',Isha:'العشاء'},tm=(s,add)=>{const[h,m]=s.split(' ')[0].split(':'),d=new Date();d.setDate(d.getDate()+add);d.setHours(+h,+m,0,0);return d};
 const u=()=>{try{let c=JSON.parse(localStorage.getItem('pz_cache'));if(window.Android){const p=JSON.parse(localStorage.getItem('pz_pos'))||{lat:30.0444,lon:31.2357};c={t:JSON.parse(Android.timings(p.lat,p.lon,+localStorage.getItem('pz_m')||5))}}if(!c)return;const now=new Date();let nx=null;for(const k in N){const d=tm(c.t[k],0);if(d>now){nx={k,d};break}}if(!nx)nx={k:'Fajr',d:tm(c.t.Fajr,1)};const s=Math.round((nx.d-now)/1000),p=n=>String(n).padStart(2,'0');np.textContent=`${N[nx.k]} بعد ${p(Math.floor(s/3600))}:${p(Math.floor(s%3600/60))}:${p(s%60)}`}catch(e){}};u();setInterval(u,1000)}
})();
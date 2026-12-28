(function(){if(!window.Android)return;
var els=[],cur=null,meta=null,acts={},timer=0,op=HTMLMediaElement.prototype.play;
function push(){clearTimeout(timer);timer=setTimeout(function(){if(!cur)return;var d=cur.duration;
 Android.media(JSON.stringify({playing:!cur.paused&&!cur.ended&&!cur.muted,title:(meta&&meta.title)||'خالص لله',artist:(meta&&meta.artist)||'',
 pos:Math.round((cur.currentTime||0)*1000),dur:isFinite(d)&&d>0?Math.round(d*1000):-1}))},250)}
window.MediaMetadata=function(o){Object.assign(this,o)};
var session={playbackState:'none',setActionHandler:function(n,f){acts[n]=f},setPositionState:function(){},
 get metadata(){return meta},set metadata(v){meta=v;push()}};
try{Object.defineProperty(navigator,'mediaSession',{configurable:true,value:session})}catch(e){}
HTMLMediaElement.prototype.play=function(){var m=this;if(m.id!=='bgAudio'){if(els.indexOf(m)<0){els.push(m);
 ['playing','pause','ended','error','seeked','durationchange','volumechange'].forEach(function(e){m.addEventListener(e,function(){if(e==='playing')cur=m;if(m===cur)push()})})}}
 return op.apply(m,arguments)};
window.__media=function(c){
 if(c==='pause'){els.forEach(function(m){m.pause()});return}
 if(!cur)return;
 if(c==='play')cur.play();
 else if(c==='back')cur.currentTime=Math.max(0,cur.currentTime-10);
 else if(c==='fwd')cur.currentTime+=10;
 else if(c.indexOf('seek:')===0)cur.currentTime=+c.slice(5);
 else{var h=acts[c==='next'?'nexttrack':'previoustrack'];h&&h()}};
})();
window.__back=function(){var q=function(s){return document.querySelector(s)};
if(q('#playerWrap.expanded')){minimizePlayer();return true}
if(q('#fullPlayer.open')){closeFullPlayer();return true}
var m=q('#libraryModal');if(m&&getComputedStyle(m).display!=='none'){var k=q('#modal-dynamic-header button');k?k.click():toggleLibraryModal();return true}
if(q('#sheet.on')){closeSheet();return true}
var f=q('.fin.on');if(f){f.classList.remove('on');return true}
var r=q('#ruq');if(r&&!r.hidden){q('.pz-tabs button[data-t=times]').click();return true}
return false};

(function(){var root=document.documentElement;
function dark(){try{return localStorage.getItem('app_theme')==='dark'}catch(e){return false}}
function apply(){var d=dark();root.setAttribute('data-theme',d?'dark':'light');window.Android&&Android.setTheme&&Android.setTheme(d);
 var b=document.getElementById('themeBtn');if(b)b.textContent=d?'☀️ الوضع النهاري':'🌙 الوضع الليلي'}
apply();addEventListener('pageshow',apply);
addEventListener('DOMContentLoaded',function(){var body=document.body,p=location.pathname;
 if(/page1\.html/.test(p)){var row=document.querySelector('.hero1 .row');if(row){var b=document.createElement('button');b.id='themeBtn';b.type='button';b.onclick=function(){try{localStorage.setItem('app_theme',dark()?'light':'dark')}catch(e){}apply()};row.appendChild(b)}}
 setTimeout(function(){if(body.classList.contains('p-splash')||/(prayer|ruqya|widget)\.html/.test(p)||document.querySelector('.hero1,header.hero'))return;
  var h=document.createElement('header');h.className='dn-hero';var t=document.querySelector('h1');if(t){t.before(h);h.appendChild(t);return}
  t=document.createElement('h1');t.textContent=document.title.split('|')[0].trim();h.appendChild(t);
  var c=document.querySelector('body>.home-chip,body>.back-btn,body>.back-link');c?c.after(h):body.prepend(h)},0);apply()})})();

/* browser version: provides what the Android app does natively */
if(!window.Android){window.isWeb=true;(function(){
var R=Math.PI/180,sin=function(d){return Math.sin(d*R)},cos=function(d){return Math.cos(d*R)},tan=function(d){return Math.tan(d*R)},fix=function(a,m){a%=m;return a<0?a+m:a};
function sun(jd){var D=jd-2451545,g=fix(357.529+.98560028*D,360),q=fix(280.459+.98564736*D,360),L=fix(q+1.915*sin(g)+.02*sin(2*g),360),e=23.439-.00000036*D,
 ra=fix(Math.atan2(cos(e)*sin(L),cos(L))/R/15,24),eq=q/15-ra;if(eq>12)eq-=24;if(eq<-12)eq+=24;return[Math.asin(sin(e)*sin(L))/R,eq]}
function timings(lat,lon,m){var n=new Date(),mid=Date.UTC(n.getFullYear(),n.getMonth(),n.getDate()),jd=mid/864e5+2440587.5-lon/360;
 var noon=function(t){return fix(12-sun(jd+t/24)[1],24)},ang=function(alt,t,dir){var d=sun(jd+t/24)[0],c=(sin(alt)-sin(d)*sin(lat))/(cos(d)*cos(lat));return c<-1||c>1?NaN:noon(t)+dir*Math.acos(c)/R/15};
 var a={4:[18.5,0],3:[18,17],2:[15,15]}[m]||[19.5,17.5],rise=ang(-.833,6,-1),set=ang(-.833,18,1),decl=sun(jd+13/24)[0],
 asr=ang(Math.atan(1/(1+tan(Math.abs(lat-decl))))/R,13,1),fajr=ang(-a[0],5,-1),isha=a[1]?ang(-a[1],18,1):NaN,night=24-(set-rise);
 if(isNaN(fajr))fajr=rise-night*a[0]/60;
 if(m===4){var mo=+new Intl.DateTimeFormat('en-u-ca-islamic-umalqura',{month:'numeric'}).format(n);isha=set+(mo===9?2:1.5)}else if(isNaN(isha))isha=set+night*a[1]/60;
 var o={};['Fajr','Sunrise','Dhuhr','Asr','Maghrib','Isha'].forEach(function(k,i){var h=[fajr,rise,noon(12),asr,set,isha][i],d=new Date(mid+Math.round((h-lon/15)*60)*6e4);o[k]=('0'+d.getHours()).slice(-2)+':'+('0'+d.getMinutes()).slice(-2)});
 return JSON.stringify(o)}
window.Android={timings:timings,save:function(){},askNotifications:function(){},stopAdhan:function(){}};})();}

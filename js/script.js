
const $=s=>document.querySelector(s),a=$('#a'),pt=$('#pt'),pl=$('#player'),h=$('.hero'),lite=matchMedia('(pointer:coarse)').matches,locked=()=>document.body.classList.contains('lock');
const lab=()=>{const on=!a.paused;pt.textContent=on?'Stop music':'Play music';pl.classList.toggle('on',on)};
a.onplay=a.onpause=lab;
pt.onclick=()=>a.paused?a.play():a.pause();
$('#enter').onclick=()=>{a.volume=.85;a.play().catch(lab);document.body.classList.remove('lock');document.body.classList.add('in');$('#gate').classList.add('open');pl.classList.add('show');setTimeout(()=>$('#gate').remove(),1900)};
{let lp=-1,q=0;addEventListener('scroll',()=>{if(q)return;q=1;requestAnimationFrame(()=>{q=0;const v=Math.min(scrollY,900)*.25;if(v!==lp){lp=v;h.style.setProperty('--py',v+'px')}})},{passive:true})}
h.addEventListener('pointermove',e=>{if(lite)return;const r=h.getBoundingClientRect();h.style.setProperty('--mx',((e.clientX-r.left)/r.width-.5).toFixed(3));h.style.setProperty('--my',((e.clientY-r.top)/r.height-.5).toFixed(3))});
if(!matchMedia('(prefers-reduced-motion:reduce)').matches){
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const t=e.target;io.unobserve(t);t.classList.add('on');
  const em=t.querySelector('.n em');if(em){const v=+em.textContent.replace(/,/g,''),t0=performance.now();(function f(n){const p=Math.min((n-t0)/1400,1);em.textContent=Math.round(v*(1-Math.pow(1-p,3))).toLocaleString('en-US');if(p<1)requestAnimationFrame(f)})(t0)}
  setTimeout(()=>{t.classList.remove('rv','on');t.style.transitionDelay=''},1500)}),{threshold:.15});
 document.querySelectorAll('section h2,.tracks li,.disc a,.up-show,.socials a,.ab-q,.ab-t p,.phone').forEach((el,i)=>{el.classList.add('rv');el.style.transitionDelay=(i%5)*80+'ms';io.observe(el)});
}
const cf=$('#cf'),cs=$('#cs');
cf.addEventListener('submit',e=>{e.preventDefault();if(!cf.reportValidity())return;
 const f=new FormData(cf),n=f.get('n').trim(),em=f.get('e').trim(),t=f.get('t'),m=f.get('m').trim();
 const url='mailto:'+(window.SITE&&SITE.contact?String(SITE.contact.email).replace(/[\s<>"']/g,''):'nilruksheran17@gmail.com')+'?subject='+encodeURIComponent(t+' enquiry from '+n)+'&body='+encodeURIComponent(m+'\n\nName: '+n+'\nReply to: '+em+'\nEnquiry type: '+t);
 const a=document.createElement('a');a.href=url;a.target='_blank';a.rel='noopener';document.body.appendChild(a);a.click();a.remove();
 cs.textContent='Opening your email app. Press send there to deliver your message. ';
 const l=document.createElement('a');l.href=url;l.target='_blank';l.rel='noopener';l.textContent='Did not open? Tap here.';cs.appendChild(l)});
const red=matchMedia('(prefers-reduced-motion:reduce)').matches,lightUI=false;
function particles(c,o){const x=c.getContext('2d'),P=[],dpr=Math.min(devicePixelRatio||1,lite?1:2);let W,H,mx=-999,my=-999,vis=true,on=false;
 const rs=()=>{W=c.clientWidth;H=c.clientHeight;c.width=W*dpr;c.height=H*dpr;x.setTransform(dpr,0,0,dpr,0,0);const n=Math.min(lite?Math.round(o.max*.6):o.max,Math.round(W*H/(o.den*(lite?1.6:1))));while(P.length<n)P.push({x:Math.random()*W,y:Math.random()*H,vx:red?0:(Math.random()-.5)*.35,vy:red?0:(Math.random()-.5)*.35,r:Math.random()*1.5+.6});P.length=n;if(red)draw()};
 const L=o.link*o.link,K=lite?2:1;
 function draw(){x.clearRect(0,0,W,H);for(let i=0;i<P.length;i++){const p=P[i];p.x+=p.vx*K;p.y+=p.vy*K;if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1;
  const dx=p.x-mx,dy=p.y-my,d=dx*dx+dy*dy;if(d<16900){const k=(1-d/16900)*2;p.x+=dx*.02*k;p.y+=dy*.02*k}
  x.fillStyle=o.dot;x.beginPath();x.arc(p.x,p.y,p.r,0,6.283);x.fill();
  for(let j=i+1;j<P.length;j++){const q=P[j],ex=p.x-q.x,ey=p.y-q.y,e=ex*ex+ey*ey;if(e<L){x.strokeStyle='rgba(226,35,31,'+(.32*(1-e/L)).toFixed(3)+')';x.beginPath();x.moveTo(p.x,p.y);x.lineTo(q.x,q.y);x.stroke()}}}}
 let sk=0;function f(){if(!vis){on=false;return}on=true;requestAnimationFrame(f);if((lite&&(sk^=1))||locked())return;draw()}
 new ResizeObserver(rs).observe(c);rs();
 addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top},{passive:true});
 if(!red)new IntersectionObserver(es=>{vis=es[0].isIntersecting;if(vis&&!on)f()}).observe(c)}
const bgOpts={den:15000,max:95,link:135,dot:'rgba(243,233,228,.5)'};
particles($('#bgp'),bgOpts);
particles($('.hp'),{den:12000,max:75,link:120,dot:'rgba(243,233,228,.55)'});
if(!red){
 document.querySelectorAll('.tracks li').forEach(e=>e.classList.add('rv-l'));
 document.querySelectorAll('.disc a').forEach(e=>e.classList.add('rv-s'));
 document.querySelectorAll('.up-show').forEach(e=>e.classList.add('rv-c'));
}
const so=new IntersectionObserver((es,ob)=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('seen');ob.unobserve(e.target)}}),{threshold:.2});
document.querySelectorAll('main section').forEach(e=>so.observe(e));

const wm={'#music':'Music','#shows':'Soon','#follow':'Follow','#about':'Story'};
for(const k in wm){const el=document.querySelector(k);if(el)el.dataset.word=wm[k]}
const rel=document.querySelector('main section:not([id])');if(rel)rel.dataset.word='Releases';
const words=[...document.querySelectorAll('section[data-word]')];
if(!red){let tk=false;const up=()=>{tk=false;const v=words.map(el=>{const r=el.getBoundingClientRect();return[el,(r.top+r.height/2-innerHeight/2)/innerHeight]});v.forEach(([el,p])=>el.style.setProperty('--sx',(-p*14-2).toFixed(2)+'vw'))};
 addEventListener('scroll',()=>{if(!tk){tk=true;requestAnimationFrame(up)}},{passive:true});up()}
function scramble(el){const t=el.dataset.t,ch='#%&*?/<>+=',t0=performance.now();(function f(n){const p=Math.min((n-t0)/1500,1),k=Math.floor(p*t.length);el.textContent=p<1?t.slice(0,k)+[...t.slice(k)].map(c=>c===' '?' ':ch[Math.random()*ch.length|0]).join(''):t;if(p<1)requestAnimationFrame(f)})(t0)}
const sp=$('.surprise');
if(sp){if(red)sp.classList.add('go');else{const h3=sp.querySelector('h3');h3.textContent='';new IntersectionObserver((es,ob)=>{if(es[0].isIntersecting){ob.disconnect();sp.classList.add('go');scramble(h3)}},{threshold:.4}).observe(sp)}}
const tx=document.createElement('div');tx.className='tx';tx.setAttribute('aria-hidden','true');
tx.innerHTML=Array.from({length:8},(_,k)=>'<i style="--k:'+k+'"></i>').join('')+'<b></b>';document.body.appendChild(tx);
let busy=false;
document.querySelectorAll('nav a[href^="#"],.btns a[href="#shows"],.logo').forEach(a=>a.addEventListener('click',e=>{
 const t=document.querySelector(a.getAttribute('href'));if(!t||red)return;e.preventDefault();if(busy)return;busy=true;
 tx.lastChild.textContent=a.classList.contains('logo')?'Sheran Nilruk':a.textContent.trim();
 tx.className='tx in';
 setTimeout(()=>scrollTo({top:t.id==='top'?0:t.getBoundingClientRect().top+scrollY-(t.id==='top'?0:40),behavior:'instant'}),750);
 setTimeout(()=>{tx.className='tx out';if(t.tagName==='SECTION'){t.classList.add('arrive');setTimeout(()=>t.classList.remove('arrive'),1100)}},900);
 setTimeout(()=>{tx.className='tx rst'},1700);
 setTimeout(()=>{tx.className='tx';busy=false},1760)}));
const tg=$('.tag');
if(tg){tg.innerHTML=tg.textContent.trim().split(/\s+/).map((w,i)=>'<span class="tw'+(/^(SHERA|Spotify)/.test(w)?' hl':'')+'" style="--w:'+i+'">'+w+'</span>').join(' ')}
if(!red&&matchMedia('(hover:hover)').matches){const ls=[...document.querySelectorAll('.hw i')];
 h.addEventListener('pointermove',e=>{ls.forEach(l=>{const r=l.getBoundingClientRect(),d=Math.hypot(e.clientX-(r.left+r.width/2),e.clientY-(r.top+r.height/2)),k=Math.max(0,1-d/260);l.style.translate='0 '+(-k*k*.12).toFixed(3)+'em'})});
 h.addEventListener('pointerleave',()=>ls.forEach(l=>l.style.translate=''))}
document.body.insertAdjacentHTML('beforeend','<svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="heat" x="-5%" y="-8%" width="110%" height="116%"><feTurbulence type="fractalNoise" baseFrequency="0.012 0.06" numOctaves="2" seed="3" result="n"><animate attributeName="baseFrequency" dur="6s" values="0.012 0.06;0.018 0.1;0.012 0.06" repeatCount="indefinite"/></feTurbulence><feDisplacementMap in="SourceGraphic" in2="n" scale="9"/></filter></svg>');
function fire(c,k){const x=c.getContext('2d');let W,H,P=[],S=[],vis=true,on=false,sk=0;const D=lite?2:1;
 const rs=()=>{const d=Math.min(devicePixelRatio||1,lite?1:1.5);W=c.clientWidth;H=c.clientHeight;c.width=W*d;c.height=H*d;x.setTransform(d,0,0,d,0,0)};
 new ResizeObserver(rs).observe(c);rs();
 function spawn(){let n=W/650*k*D;n=Math.floor(n)+(Math.random()<n%1?1:0);
  for(let i=0;i<n;i++){const px=Math.random()*W,mid=1-Math.abs(px/W-.5)*1.4;P.push({x:px,y:H+10,vx:(Math.random()-.5)*.8,vy:-(1.5+Math.random()*2.6)*(.6+mid*.7),r:(18+Math.random()*34)*(.7+mid*.6),l:0,m:50+Math.random()*40})}
  if(Math.random()<.45*k*D)S.push({x:Math.random()*W,y:H,vx:(Math.random()-.5)*1.2,vy:-(2+Math.random()*3.5),l:0,m:70+Math.random()*60,r:.8+Math.random()*1.6})}
 function f(){if(!c.isConnected||!vis){on=false;return}on=true;requestAnimationFrame(f);if((lite&&(sk^=1))||(!c.closest('.gate')&&locked()))return;
  x.globalCompositeOperation='source-over';x.clearRect(0,0,W,H);x.globalCompositeOperation='lighter';spawn();
  for(let i=P.length-1;i>=0;i--){const p=P[i];p.l+=D;p.x+=(p.vx+Math.sin((p.y+p.l*3)/40)*.5)*D;p.y+=p.vy*D;const t=p.l/p.m;if(t>=1){P.splice(i,1);continue}
   const r=p.r*(1-t*.7),a=(1-t)*.2,hu=55*(1-t),g=x.createRadialGradient(p.x,p.y,0,p.x,p.y,r);
   g.addColorStop(0,'hsla('+hu+',100%,55%,'+a*2+')');g.addColorStop(.5,'hsla('+hu*.6+',100%,45%,'+a+')');g.addColorStop(1,'hsla(0,100%,30%,0)');x.fillStyle=g;x.fillRect(p.x-r,p.y-r,r*2,r*2)}
  for(let i=S.length-1;i>=0;i--){const s=S[i];s.l+=D;s.x+=(s.vx+Math.sin(s.l/9)*.6)*D;s.y+=s.vy*D;s.vy*=D>1?.99:.995;const t=s.l/s.m;if(t>=1){S.splice(i,1);continue}
   x.fillStyle='hsla('+(45-t*30)+',100%,'+(70-t*20)+'%,'+(1-t)+')';x.beginPath();x.arc(s.x,s.y,s.r*(1-t*.5),0,6.283);x.fill()}}
 new IntersectionObserver(es=>{vis=es[0].isIntersecting;if(vis&&!on)f()}).observe(c)}
if(!red)document.querySelectorAll('canvas.fire').forEach(c=>fire(c,c.closest('.gate')?1.2:1));
(function(){if(red)return;const c=document.createElement('canvas');c.id='em';c.setAttribute('aria-hidden','true');document.body.appendChild(c);const x=c.getContext('2d');let W,H,E=[],sk=0;const K=lite?2:1;
 const rs=()=>{W=c.width=innerWidth;H=c.height=innerHeight};rs();addEventListener('resize',rs);
 const mk=a=>({x:Math.random()*W,y:a?Math.random()*H:H+10,vx:(Math.random()-.5)*.5,vy:-(.4+Math.random()*1.1),r:.8+Math.random()*1.8,ph:Math.random()*6.28,m:0,l:0});
 for(let i=0,n=Math.min(45,Math.round(W/28));i<n;i++)E.push(mk(true));
 if(matchMedia('(hover:hover)').matches)addEventListener('pointermove',e=>{for(let i=0;i<2;i++)E.push({x:e.clientX+(Math.random()-.5)*8,y:e.clientY,vx:(Math.random()-.5)*1.2,vy:-(.6+Math.random()*1.6),r:.8+Math.random()*1.6,ph:Math.random()*6.28,m:40+Math.random()*30,l:0})},{passive:true});
 (function f(){requestAnimationFrame(f);if(lite&&(sk^=1))return;x.clearRect(0,0,W,H);x.globalCompositeOperation='lighter';
  for(let i=E.length-1;i>=0;i--){const p=E[i];p.ph+=.08*K;p.x+=(p.vx+Math.sin(p.ph)*.4)*K;p.y+=p.vy*K;let a=.55+Math.sin(p.ph*1.7)*.35;
   if(p.m){p.l+=K;const t=p.l/p.m;if(t>=1){E.splice(i,1);continue}a*=1-t}else if(p.y<-10){E[i]=mk(false);continue}
   const R=p.r*5,g=x.createRadialGradient(p.x,p.y,0,p.x,p.y,R);g.addColorStop(0,'rgba(255,190,90,'+a+')');g.addColorStop(.35,'rgba(255,90,20,'+a*.5+')');g.addColorStop(1,'rgba(255,40,0,0)');x.fillStyle=g;x.fillRect(p.x-R,p.y-R,R*2,R*2)}})()})();

/* running rows: Discography and Watch */
(function(){
  const rows=[...document.querySelectorAll('.disc,.vids')];
  if(!rows.length)return;
  const state=rows.map(el=>{
    const box=document.createElement('div');box.className='marq';
    el.parentNode.insertBefore(box,el);box.appendChild(el);el.classList.add('track');
    const base=[...el.children];
    base.forEach(n=>{n.classList.remove('rv','rv-s','on');n.style.transitionDelay=''}); /* no scroll-reveal here: it would leave the copies invisible */
    let t;
    const hold=()=>{clearTimeout(t);box.classList.add('hold')};
    const rel=()=>{clearTimeout(t);t=setTimeout(()=>box.classList.remove('hold'),1400)};
    box.addEventListener('touchstart',hold,{passive:true});
    box.addEventListener('touchend',rel);box.addEventListener('touchcancel',rel);
    return {el,box,base};
  });
  const copy=n=>{const c=n.cloneNode(true);c.classList.remove('rv','rv-s','on');c.style.transitionDelay='';c.dataset.c='1';c.setAttribute('aria-hidden','true');if(c.tagName==='A')c.tabIndex=-1;c.querySelectorAll('a,button').forEach(a=>a.tabIndex=-1);return c};
  const build=()=>state.forEach(({el,box,base})=>{
    el.querySelectorAll('[data-c]').forEach(n=>n.remove());
    el.style.animation='none';
    const first=el.children[0];
    /* exact pixel width of one set of items (including the gap after the last one) */
    const probe=copy(base[0]);el.appendChild(probe);
    const one=probe.offsetLeft-first.offsetLeft;probe.remove();
    const need=box.clientWidth+80;
    let reps=1;while(one*reps<need&&reps<10)reps++;
    for(let r=1;r<reps;r++)base.forEach(n=>el.appendChild(copy(n)));
    const items=[...el.children];
    items.forEach(n=>el.appendChild(copy(n)));
    /* distance from the first item to its twin = one full loop */
    const shift=el.children[items.length].offsetLeft-first.offsetLeft;
    el.style.setProperty('--shift',shift+'px');
    el.style.setProperty('--dur',Math.max(14,shift/50)+'s');
    el.style.animation='';
  });
  build();
  let rt;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(build,250)});
})();

/* previous / next arrows for the running rows (Discography and Watch) */
(function(){
  document.querySelectorAll('.marq').forEach(box=>{
    const el=box.querySelector('.track');
    if(!el)return;
    const wrap=document.createElement('div');
    wrap.className='marq-wrap';
    box.parentNode.insertBefore(wrap,box);
    wrap.appendChild(box);

    const go=dir=>{
      const kids=el.children;
      const step=kids.length>1?kids[1].offsetLeft-kids[0].offsetLeft:260;      /* width of one card */
      const anim=el.getAnimations().find(a=>a.animationName==='marq');
      if(!anim||anim.currentTime==null){box.scrollBy({left:dir*step,behavior:'smooth'});return}   /* reduced-motion fallback */
      const D=anim.effect.getComputedTiming().duration;
      const shift=parseFloat(el.style.getPropertyValue('--shift'))||1;
      const ms=step/shift*D;                                                    /* time that equals one card */
      if(dir<0&&anim.currentTime<ms)anim.currentTime+=D;                        /* keep time positive when going back */
      const t0=performance.now(),dur=450;let done=0;
      const tick=now=>{
        const p=Math.min(1,(now-t0)/dur),e=1-Math.pow(1-p,3);                  /* smooth ease-out */
        anim.currentTime+=dir*ms*(e-done);done=e;
        if(p<1)requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };

    [['prev',-1,'Previous','M15 5l-7 7 7 7'],['next',1,'Next','M9 5l7 7-7 7']].forEach(([cls,dir,label,d])=>{
      const b=document.createElement('button');
      b.type='button';b.className='marq-btn '+cls;b.setAttribute('aria-label',label);
      b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+d+'"/></svg>';
      b.addEventListener('click',()=>go(dir));
      wrap.appendChild(b);
    });
  });
})();

/* mobile menu button */
(function(){const h=document.querySelector('header'),b=document.getElementById('menu');if(!h||!b)return;const set=o=>{h.classList.toggle('open',o);b.setAttribute('aria-expanded',o)};b.addEventListener('click',()=>set(!h.classList.contains('open')));document.addEventListener('click',e=>{if(h.classList.contains('open')&&!h.contains(e.target))set(false)});h.querySelectorAll('nav a').forEach(a=>a.addEventListener('click',()=>set(false)));document.addEventListener('keydown',e=>{if(e.key==='Escape')set(false)});addEventListener('resize',()=>{if(innerWidth>760)set(false)})})();

/* performance: pause animations in parts of the page that are off screen */
(function(){if(!('IntersectionObserver' in window))return;const io=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('pz',!e.isIntersecting)),{rootMargin:'120px 0px'});document.querySelectorAll('.hero,.ticker,main section,footer').forEach(el=>io.observe(el))})();
/* performance: fetch the song after the page has finished loading (not while it is still drawing) */
addEventListener('load',()=>setTimeout(()=>{if(locked()&&a.paused&&!a.currentTime){a.preload='auto';a.load()}},2000));

/* music: stop when the visitor leaves the page (other app, other tab, screen off); resume when they come back, unless they stopped it themselves */
(function(){let was=false;const stop=()=>{if(!a.paused){was=true;a.pause()}},back=()=>{if(was){was=false;a.play().catch(()=>{})}};
 document.addEventListener('visibilitychange',()=>document.hidden?stop():back());
 addEventListener('pagehide',stop);addEventListener('pageshow',e=>{if(e.persisted)back()})})();

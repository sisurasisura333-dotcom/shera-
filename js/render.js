/* Fills the page from content.js so the site can be edited from the admin panel. */
(function(){
let S=window.SITE;if(!S)return;
const pv=/[?&]preview/.test(location.search);
if(pv){try{const d=localStorage.getItem('shera_draft');if(d)S=JSON.parse(d)}catch(x){}}
window.SITE=S;
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const e=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const okHref=s=>/^\s*(https?:\/\/|mailto:|tel:|#)/i.test(s||'');
const okImg=s=>!/^\s*(javascript|vbscript|file):/i.test(s||'')&&!/^\s*data:(?!image\/(png|jpe?g|gif|webp);base64,)/i.test(s||'');
const u=s=>okHref(s)?e(s):'#',im=s=>okImg(s)?e(s):'';
const T=(sel,v)=>{const x=$(sel);if(x&&v!=null)x.textContent=v};
const A=(sel,at,v)=>{const x=$(sel);if(!x||!v)return;if(at==='href'&&!okHref(v))v='#';if(at==='src'&&!okImg(v))return;x.setAttribute(at,v)};
const X='target="_blank" rel="noopener"';
const g=S.general||{};if(g.title)document.title=g.title;A('meta[name=description]','content',g.description);
if(S.ticker){const h=S.ticker.map(t=>'<span>'+e(t.text)+(t.si?'<b class="si">'+e(t.si)+'</b>':'')+'</span>').join('');$('.ticker>div').innerHTML=h+h+h+h}
const G=S.gate;if(G){const gn=$('.gate-name');if(gn&&G.name){gn.setAttribute('aria-label',G.name);gn.innerHTML=[...String(G.name).slice(0,12)].map((c,i)=>'<span style="--i:'+i+'">'+e(c)+'</span>').join('')}T('.gate>div>p',G.sub);T('#enter',G.button)}
const H=S.hero||{};T('.hero .tag',H.tagline);T('.hero .stat',H.stat);A('.hero .btn.main','href',H.spotify);A('.portrait>img','src',H.portrait);
const L=S.latest;if(L)$('.latest').innerHTML='<a class="cov" href="'+u(L.yt)+'" '+X+' aria-label="Watch '+e(L.title)+' on YouTube"><img src="'+im(L.cover)+'" alt="'+e(L.title)+' cover art"><span class="play" aria-hidden="true"></span></a><span class="l-txt"><em>'+e(L.badge)+'</em><b>'+e(L.title)+'</b>'+(L.si?'<i class="si2">'+e(L.si)+'</i>':'')+'<small>'+e(L.meta)+'</small><span class="l-btns"><a class="lb yt" href="'+u(L.yt)+'" '+X+'>Watch on YouTube</a><a class="lb sp" href="'+u(L.spotify)+'" '+X+'>Listen on Spotify</a></span></span>';
if(S.tracks)$('.tracks').innerHTML=S.tracks.map(t=>'<li><img loading="lazy" decoding="async" src="'+im(t.cover)+'" alt="'+e(t.title)+' cover"><div><b>'+e(t.title)+'</b><small>'+e(t.artists)+'</small></div><div class="n s"><em>'+(parseInt(String(t.streams).replace(/\D/g,''))||0).toLocaleString('en-US')+'</em>streams</div><div class="n">'+e(t.time)+'</div></li>').join('');
if(S.disc)$('.disc').innerHTML=S.disc.map(d=>'<a href="'+u(d.link)+'" '+X+'><img loading="lazy" decoding="async" src="'+im(d.cover)+'" alt=""><b>'+e(d.title)+'</b><small>'+e(d.meta)+'</small></a>').join('');
if(S.vids)$('.vids').innerHTML=S.vids.map(v=>'<a class="vid" href="'+u(v.link)+'" '+X+'><span class="th"><img loading="lazy" decoding="async" src="'+im(v.thumb)+'" alt="'+e(v.title)+' video thumbnail"><span class="play" aria-hidden="true"></span></span><b>'+e(v.title)+'</b><small>'+e(v.sub)+'</small></a>').join('');
const U=S.upcoming||{};
const now=new Date(),iso=now.getFullYear()+'-'+String(now.getMonth()+1).padStart(2,'0')+'-'+String(now.getDate()).padStart(2,'0');
const MO=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const shows=(S.shows||[]).filter(x=>x.title&&x.on!==false&&(!x.date||x.date>=iso)).sort((a,b)=>(a.date||'9999').localeCompare(b.date||'9999'));
if(shows.length){
 const sp=$('.surprise');if(sp)sp.style.display='none';
 const list=document.createElement('div');list.className='shows-list';
 list.innerHTML=shows.map(x=>{const m=/^(\d{4})-(\d\d)-(\d\d)$/.exec(x.date||'');
  const d=m?'<div class="date"><span>'+MO[+m[2]-1]+(+m[1]!==now.getFullYear()?' '+m[1]:'')+'</span><strong>'+(+m[3])+'</strong></div>':'<div class="date"><span>Date</span><strong>TBA</strong></div>';
  const where=[x.venue,x.city].filter(Boolean).map(e).join(', '),meta=[where,x.time?e(x.time):''].filter(Boolean).join(' · ');
  return '<div class="show'+(x.poster?' has-poster':'')+'">'+d+(x.poster?'<img class="show-poster" src="'+im(x.poster)+'" alt="">':'')+'<div><h3>'+e(x.title)+'</h3>'+(meta?'<p>'+meta+'</p>':'')+(x.note?'<p>'+e(x.note)+'</p>':'')+'</div>'+(x.link?'<a class="btn main" href="'+u(x.link)+'" '+X+'>Get tickets</a>':'')+'</div>'}).join('');
 (sp||$('#shows .wrap')).parentNode.insertBefore(list,sp||null);
}else if(U.show===false){['#shows','nav a[href="#shows"]','.hero .btn.ghost[href="#shows"]'].forEach(s=>{const x=$(s);if(x)x.remove()})}
else{const h=$('.surprise h3');if(h){h.textContent=U.title;h.dataset.t=U.title}T('.surprise p',U.text);T('.surprise .btn',U.btnText);A('.surprise .btn','href',U.btnLink)}
if(S.social)$$('.socials a').forEach((a,i)=>{const s=S.social[i];if(!s)return;if(s.on===false||!s.url){a.remove();return}a.hidden=false;a.href=u(s.url);a.lastElementChild.textContent=s.label});
const B=S.about;if(B){T('.ab-q p',B.quote);A('.ab-img img','src',B.photo);T('.ab-img figcaption',B.caption);const t=$('.ab-t');$$('.ab-t>p').forEach(p=>p.remove());String(B.text||'').split(/\n\s*\n/).filter(Boolean).forEach(p=>{const n=document.createElement('p');n.textContent=p.trim();t.appendChild(n)})}
const C=S.contact;if(C){const ph=String(C.intl||'').replace(/\D/g,''),em=String(C.email||'').replace(/[\s<>"']/g,'');T('.c-info>p',C.intro);const l=$$('.c-list li a');if(l[0]){l[0].href='tel:+'+ph;l[0].textContent=C.phone}if(l[1]){l[1].href='mailto:'+em;l[1].textContent=em}A('.c-info .btn.main','href','tel:+'+ph);A('.c-info .btn.ghost','href','https://wa.me/'+ph)}
const F=S.footer;if(F){T('footer .wrap span:first-child',F.copyright);const d=$('footer .wrap span:last-child');d.innerHTML='Developed by '+(F.devLink?'<a class="dev" href="'+u(F.devLink)+'" '+X+'>'+e(F.devName)+'</a>':e(F.devName))}
if(pv){const b=document.createElement('div');b.textContent='Preview of your unsaved changes. Close this tab and go back to the admin panel to save.';b.style.cssText='position:fixed;left:0;right:0;bottom:0;z-index:99999;background:#e2231f;color:#fff;font:700 14px sans-serif;text-align:center;padding:10px';document.body.appendChild(b)}
})();

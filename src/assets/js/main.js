/* manishter.com.np: page interactions. Every feature checks its elements exist, so one file serves all pages. */
(() => {
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine=matchMedia('(pointer: fine)').matches;
const fx=fine&&!reduce;

/* Section headings rise in word by word */
$$('.sh h2,.cb h2').forEach(h=>{h.innerHTML=h.textContent.trim().split(/\s+/).map((w,i)=>`<span class="w"><span style="transition-delay:${i*70+150}ms">${esc(w)}</span></span>`).join(' ')});

/* Nav background + scroll progress bar + mobile menu */
const nav=$('.nav'),nl=$('#nl'),mb=$('#mb'),bar=$('#bar');let ticking=false;
const onScroll=()=>{ticking=false;if(nav)nav.classList.toggle('s',scrollY>24);if(bar){const h=document.documentElement.scrollHeight-innerHeight;bar.style.transform=`scaleX(${h>0?Math.min(1,scrollY/h).toFixed(4):0})`}};
addEventListener('scroll',()=>{if(!ticking){ticking=true;requestAnimationFrame(onScroll)}},{passive:true});onScroll();
if(mb&&nl){
 mb.addEventListener('click',()=>{const o=nl.classList.toggle('o');mb.setAttribute('aria-expanded',String(o))});
 nl.addEventListener('click',e=>{if(e.target.closest('a')){nl.classList.remove('o');mb.setAttribute('aria-expanded','false')}});
}

/* Ticker tapes loop seamlessly */
$$('.tape .g').forEach(g=>{const c=g.cloneNode(true);c.setAttribute('aria-hidden','true');g.after(c)});

/* Hero: notification stack */
const ic={
 li:'<b>in</b>',
 play:'<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>',
 ad:'<b>Ad</b>',
 ok:'<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
 heart:'<svg viewBox="0 0 24 24"><use href="#hrt"/></svg>'
};
const notes=[
 ['li','LinkedIn draft ready','Post now · Rewrite · Skip'],
 ['play','Reel scheduled','Thursday, 7:00 pm'],
 ['heart','Someone stopped scrolling','They liked your post'],
 ['ad','Ad sent for review','Meta Ads Manager'],
 ['ok','Content calendar updated','Next week is planned']
];
const box=$('#notes');
if(box){
 let ni=0;
 const mkNote=n=>{const d=document.createElement('div');d.className='note';d.innerHTML=`<i>${ic[n[0]]}</i><div><b>${esc(n[1])}</b><small>${esc(n[2])}</small></div><time></time>`;return d};
 const stamp=()=>[...box.children].forEach((x,i)=>{x.querySelector('time').textContent=i?`${i*3}m ago`:'now'});
 const push=()=>{box.prepend(mkNote(notes[ni++%notes.length]));[...box.children].slice(3).forEach(x=>x.remove());stamp()};
 push();push();push();
 if(!reduce)setInterval(push,3200);
}

/* Hero: phone tilt, parallax and tap-to-like hearts */
const hero=$('.hero'),phone=$('#phone'),blob=$('.blob'),stage=$('.stage');
if(hero&&phone&&fx){
 hero.addEventListener('mousemove',e=>{const r=hero.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
  phone.style.transform=`rotateY(${(x*16).toFixed(2)}deg) rotateX(${(y*-10).toFixed(2)}deg)`;
  if(blob)blob.style.translate=`${(x*-44).toFixed(1)}px ${(y*-30).toFixed(1)}px`;
  if(box)box.style.translate=`${(x*24).toFixed(1)}px ${(y*16).toFixed(1)}px`});
 hero.addEventListener('mouseleave',()=>{phone.style.transform='';if(blob)blob.style.translate='';if(box)box.style.translate=''});
}
if(phone&&stage){
 phone.addEventListener('click',e=>{
  if(reduce)return;const r=stage.getBoundingClientRect();
  for(let k=0;k<8;k++){
   const h=document.createElement('i');h.className='pop';h.innerHTML=ic.heart;h.style.color=k%2?'var(--lime)':'var(--ink)';
   h.style.left=(e.clientX-r.left)+'px';h.style.top=(e.clientY-r.top)+'px';stage.append(h);
   const dx=(Math.random()-.5)*180,dy=-70-Math.random()*130,rot=(Math.random()-.5)*70;
   h.animate([{transform:'translate(-50%,-50%) scale(.3)',opacity:1},{transform:`translate(calc(-50% + ${dx.toFixed(0)}px),calc(-50% + ${dy.toFixed(0)}px)) scale(1.1) rotate(${rot.toFixed(0)}deg)`,opacity:0}],{duration:800+Math.random()*500,easing:'cubic-bezier(.2,.7,.2,1)'}).onfinish=()=>h.remove();
  }
 });
}

/* Services: tabs that play like stories */
const sv=[
 {t:'Meta ads',h:'Meta and Facebook ads',w:'SAB International · MDC Gifts',
  p:"Planned and managed Meta ad campaigns at an international HR company, from targeting and budget to reports for clients. Now setting up catalogue ads for a London gift store.",
  v:`<div class="mk ad"><div class="h"><span class="av">B</span><div><b>Your brand</b><small>Sponsored</small></div></div><div class="img">Now hiring.<br>Apply in two minutes.</div><div class="f"><div><small>yourbrand.com</small><b>Roles open in London</b></div><em>Apply now</em></div></div><div class="mk rows"><small>Ads Manager</small><div><span>Campaign · Job leads</span><i class="tgl"></i></div><div><span>Ad set · London</span><i class="tgl"></i></div><div><span>Ad · 15-second video</span><i class="tgl"></i></div></div>`},
 {t:'Content',h:'Content calendars',w:'SAB International · Bright Vision Media',
  p:"Helped run an HR company's Facebook page from a shared content calendar, with posts, banners and marketing materials designed in Canva.",
  v:`<div class="mk cal"><div class="hd"><b>Content calendar</b><small>Next week</small></div><div class="g">${[['Mon','Tip post',''],['Tue','Reel','l'],['Wed','Job ad','k'],['Thu','Reel','l'],['Fri','Carousel',''],['Sat','Story',''],['Sun','Rest','o']].map((d,i)=>`<div class="c ${d[2]}" style="--i:${i}"><small>${d[0]}</small>${d[1]}</div>`).join('')}</div></div>`},
 {t:'Video',h:'Short-form and AI video',w:'CapCut · Veo 3',
  p:"Short, hook-first videos in CapCut for company and client Facebook pages, plus AI clips with Veo 3 when there's no shoot.",
  v:`<div class="vid"><div class="vf"><span class="cap">Wait for the last tip</span><i></i></div><div class="tl"><span style="flex:2"></span><span class="l" style="flex:3"></span><span style="flex:1.5"></span><span style="flex:2.5"></span><span style="flex:1"></span></div><small class="cap2">CapCut timeline</small></div>`},
 {t:'Automation',h:'Marketing automation',w:'n8n · Telegram',
  p:'Built my own n8n workflow that drafts my LinkedIn posts and sends each one to my phone to approve, rewrite or skip.',
  v:`<div class="auto"><div class="flow2">${['Telegram idea','AI draft','Approve','LinkedIn'].map((n,i)=>`<span class="nd" style="--i:${i}">${n}</span>`).join('<i class="ln"></i>')}</div><div class="bot"><small>n8n bot · Wednesday 2:00 pm</small>Your post for 4:00 pm is ready. Post it now?<div class="bt"><span>Post now</span><span>Rewrite</span><span>Skip</span></div></div></div>`}
];

const tabs=$('#tabs'),pan=$('#pan'),bars=$('#bars'),svc=$('#svc');
if(tabs&&pan&&bars){
 let cur=0,inView=false,hovering=false;
 tabs.innerHTML=sv.map((s,i)=>`<button class="tab" role="tab" id="tab${i}" aria-controls="pan" aria-selected="${i===0}" tabindex="${i?-1:0}">${esc(s.t)}</button>`).join('');
 bars.innerHTML=sv.map(()=>'<i><b></b></i>').join('');
 const show=(i,user,from)=>{
  cur=(i+sv.length)%sv.length;const s=sv[cur],bs=[...tabs.children];
  bs.forEach((b,j)=>{b.setAttribute('aria-selected',String(j===cur));b.tabIndex=j===cur?0:-1});
  if(user){const b=bs[cur];tabs.scrollTo({left:b.offsetLeft-(tabs.clientWidth-b.offsetWidth)/2,behavior:reduce?'auto':'smooth'})}
  [...bars.children].forEach((x,j)=>{x.className=j<cur?'done':''});
  const on=bars.children[cur];void on.offsetWidth;on.className='on';
  pan.setAttribute('aria-labelledby','tab'+cur);
  pan.innerHTML=`<div class="ptx"><span class="pill"><i></i>${esc(s.w)}</span><h3>${esc(s.h)}</h3><p>${esc(s.p)}</p><div class="pgr"><button class="arr" data-d="-1" aria-label="Previous service">←</button><button class="arr" data-d="1" aria-label="Next service">→</button></div></div><div class="pview" aria-hidden="true">${s.v}</div>`;
  if(from)pan.querySelector(`[data-d="${from}"]`).focus({preventScroll:true});
 };
 const hold=()=>bars.classList.toggle('hold',!inView||hovering);
 tabs.addEventListener('click',e=>{const b=e.target.closest('.tab');if(b)show([...tabs.children].indexOf(b),true)});
 tabs.addEventListener('keydown',e=>{const k={ArrowRight:1,ArrowLeft:-1}[e.key];if(!k)return;e.preventDefault();show(cur+k,true);tabs.children[cur].focus()});
 pan.addEventListener('click',e=>{const a=e.target.closest('.arr');if(a){const d=+a.dataset.d;show(cur+d,true,d)}});
 bars.addEventListener('animationend',e=>{if(e.animationName==='fill')show(cur+1)});
 if(svc){
  svc.addEventListener('pointerenter',()=>{hovering=true;hold()});svc.addEventListener('pointerleave',()=>{hovering=false;hold()});
  svc.addEventListener('focusin',()=>{hovering=true;hold()});svc.addEventListener('focusout',()=>{hovering=false;hold()});
 }
 hold();show(0);
 if('IntersectionObserver' in window){const sio=new IntersectionObserver(es=>{inView=es[0].isIntersecting;hold()},{threshold:.35});sio.observe($('#services')||pan)}
}

/* Numbers count up when they scroll into view (any element with data-count, e.g. "~40%", "627", "6 mo") */
const counters=$$('[data-count]');
if(counters.length&&!reduce&&'IntersectionObserver' in window){
 const parse=t=>t.match(/^(\D*?)(\d[\d,]*(?:\.\d+)?)(.*)$/s);
 const cio=new IntersectionObserver(es=>es.forEach(e=>{
  if(!e.isIntersecting)return;cio.unobserve(e.target);
  const el=e.target,full=el.dataset.full,m=parse(full);if(!m){el.textContent=full;return}
  const to=parseFloat(m[2].replace(/,/g,'')),dec=(m[2].split('.')[1]||'').length,t0=performance.now();
  const step=t=>{const p=Math.min(1,(t-t0)/1500),v=to*(1-(1-p)**3);el.textContent=m[1]+(dec?v.toFixed(dec):Math.round(v).toLocaleString('en-GB'))+m[3];if(p<1)requestAnimationFrame(step);else el.textContent=full};
  requestAnimationFrame(step);
 }),{threshold:.6});
 counters.forEach(el=>{const full=el.textContent.trim(),m=parse(full);if(!m)return;el.dataset.full=full;el.textContent=m[1]+'0'+m[3];cio.observe(el)});
}

/* Projects carousel: loops on its own, pauses on hover */
(()=>{const box=$('#pjc'),tr=$('#pjt');if(!box||!tr)return;
 const orig=[...tr.children],n=orig.length;if(!n)return;
 const perView=()=>innerWidth<=640?1:innerWidth<=960?2:3;
 // copy the set until there is enough to loop smoothly
 let sets=1;while(tr.children.length<Math.max(perView()*2,n*2)||sets<2){orig.forEach(c=>{const k=c.cloneNode(true);k.setAttribute('aria-hidden','true');k.querySelectorAll('a,button').forEach(a=>a.tabIndex=-1);tr.appendChild(k)});sets++}
 let i=0,timer=null,paused=false;
 const step=()=>{const c=tr.children[0];return c.getBoundingClientRect().width+parseFloat(getComputedStyle(tr).columnGap||16)};
 const go=(to,anim=true)=>{i=to;tr.style.transition=anim&&!reduce?'transform .7s cubic-bezier(.65,0,.35,1)':'none';tr.style.transform=`translateX(${-i*step()}px)`};
 tr.addEventListener('transitionend',()=>{if(i>=n){go(i-n,false)}else if(i<0){go(i+n,false)}});
 const next=()=>{if(i>=n){go(i-n,false);void tr.offsetWidth}go(i+1)},prev=()=>{if(i<=0){go(i+n,false);void tr.offsetWidth}go(i-1)};
 const play=()=>{clearInterval(timer);if(!reduce&&!paused)timer=setInterval(next,3500)};
 $('#pjnext')?.addEventListener('click',()=>{next();play()});
 $('#pjprev')?.addEventListener('click',()=>{prev();play()});
 ['pointerenter','focusin'].forEach(ev=>box.addEventListener(ev,()=>{paused=true;clearInterval(timer)}));
 ['pointerleave','focusout'].forEach(ev=>box.addEventListener(ev,()=>{paused=false;play()}));
 let sx=null;box.addEventListener('touchstart',e=>{sx=e.touches[0].clientX},{passive:true});
 box.addEventListener('touchend',e=>{if(sx==null)return;const dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>40){dx<0?next():prev();play()}sx=null});
 addEventListener('resize',()=>go(i,false));
 document.addEventListener('visibilitychange',()=>document.hidden?clearInterval(timer):play());
 play();
})();

/* Reveal on scroll */
const rv=$$('.rv');
rv.forEach(e=>{const sib=[...e.parentElement.children].filter(x=>x.classList.contains('rv'));const i=sib.indexOf(e);if(i>0&&!e.closest('.hero'))e.style.transitionDelay=(Math.min(i,4)*.09)+'s'});
if(reduce||!('IntersectionObserver' in window))rv.forEach(e=>e.classList.add('in'));
else{
 const rio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');rio.unobserve(e.target)}}),{rootMargin:'0px 0px -6% 0px',threshold:.01});
 rv.forEach(e=>rio.observe(e));
}

/* Cards: spotlight, tilt and magnetic buttons */
if(fx){
 $$('.spot').forEach(el=>{const rot=el.classList.contains('tilt');
  el.addEventListener('pointerenter',()=>el.classList.add('hov'));
  el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
   if(rot){el.style.setProperty('--rx',((.5-y)*6).toFixed(2)+'deg');el.style.setProperty('--ry',((x-.5)*8).toFixed(2)+'deg')}
   el.style.setProperty('--mx',(x*100).toFixed(1)+'%');el.style.setProperty('--my',(y*100).toFixed(1)+'%')});
  el.addEventListener('pointerleave',()=>{el.classList.remove('hov');el.style.setProperty('--rx','0deg');el.style.setProperty('--ry','0deg')});
 });
 $$('.mag').forEach(el=>{
  el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect();el.style.translate=`${((e.clientX-r.left-r.width/2)*.25).toFixed(1)}px ${((e.clientY-r.top-r.height/2)*.35).toFixed(1)}px`});
  el.addEventListener('pointerleave',()=>{el.style.translate=''});
 });
}

/* PostPeek mock: platform tabs cycle */
if(!reduce)$$('.pt').forEach(pt=>{const ind=pt.querySelector('.ind'),ps=[...pt.querySelectorAll('span')];let pi=1;
 setInterval(()=>{pi=(pi+1)%ps.length;ps.forEach((s,i)=>s.classList.toggle('on',i===pi));if(ind)ind.style.transform=`translateX(${pi*100}%)`},2200)});

/* Custom cursor ring */
const cu=$('#cur');
if(cu&&fx){
 let x=-100,y=-100,cx=x,cy=y;
 addEventListener('mousemove',e=>{x=e.clientX;y=e.clientY;cu.classList.add('on')},{passive:true});
 document.documentElement.addEventListener('mouseleave',()=>cu.classList.remove('on'));
 document.addEventListener('mouseover',e=>cu.classList.toggle('big',!!e.target.closest('a,button,.phone,.shot')));
 const loop=()=>{cx+=(x-cx)*.22;cy+=(y-cy)*.22;cu.style.transform=`translate(${cx.toFixed(1)}px,${cy.toFixed(1)}px)`;requestAnimationFrame(loop)};
 requestAnimationFrame(loop);
}else if(cu)cu.remove();

/* Screenshot lightbox */
const lb=document.createElement('div');lb.className='lb';lb.hidden=true;lb.innerHTML='<img alt=""><button type="button" aria-label="Close">×</button>';document.body.append(lb);
const lbImg=lb.querySelector('img'),lbBtn=lb.querySelector('button');
const openShot=f=>{const im=f.querySelector('img');if(!im)return;lbImg.src=im.src;lbImg.alt=im.alt;lb.hidden=false;lbBtn.focus()};
document.addEventListener('click',e=>{const f=e.target.closest('.shot');if(f)openShot(f)});
lb.addEventListener('click',e=>{if(e.target!==lbImg)lb.hidden=true});
addEventListener('keydown',e=>{if(e.key==='Escape'){lb.hidden=true;return}const f=(e.key==='Enter'||e.key===' ')&&e.target.closest&&e.target.closest('.shot');if(f){e.preventDefault();openShot(f)}});

/* Toast, sparks and copy-to-clipboard for the email */
const toastEl=$('#toast');let toastT;
const toast=h=>{if(!toastEl)return;toastEl.innerHTML=h;toastEl.classList.add('show');clearTimeout(toastT);toastT=setTimeout(()=>toastEl.classList.remove('show'),2400)};
const burst=(x,y)=>{if(reduce)return;for(let k=0;k<12;k++){const p=document.createElement('i');p.className='spark';p.style.left=x+'px';p.style.top=y+'px';document.body.append(p);
 const ang=Math.random()*Math.PI*2,dist=40+Math.random()*55;
 p.animate([{transform:'translate(-50%,-50%) scale(1)',opacity:1},{transform:`translate(calc(-50% + ${(Math.cos(ang)*dist).toFixed(0)}px),calc(-50% + ${(Math.sin(ang)*dist).toFixed(0)}px)) scale(.2)`,opacity:0}],{duration:600+Math.random()*300,easing:'cubic-bezier(.2,.7,.2,1)'}).onfinish=()=>p.remove()}};
document.addEventListener('click',async e=>{
 const d=e.target.closest('.dk,.fl2 .fi');if(d){const r=(d.querySelector('.ico')||d).getBoundingClientRect();burst(r.left+r.width/2,r.top+r.height/2)}
 const c=e.target.closest('[data-copy]');if(!c)return;const v=c.dataset.copy;let ok=false;
 try{await navigator.clipboard.writeText(v);ok=true}catch(err){}
 if(c.classList.contains('copy')){c.textContent=ok?'Copied':'Select to copy';setTimeout(()=>{c.textContent='Copy'},1800)}
 toast(ok?`Copied <b>${esc(v)}</b>`:`Email: <b>${esc(v)}</b>`);
});

/* Contact dock: icons grow near the cursor */
const dockEl=$('#dock');
if(dockEl&&fx){const items=[...dockEl.querySelectorAll('.dk')];
 dockEl.addEventListener('mousemove',e=>items.forEach(it=>{const r=it.getBoundingClientRect(),dist=Math.abs(e.clientX-(r.left+r.width/2));it.style.setProperty('--s',(1+.55*Math.max(0,1-dist/150)).toFixed(3))}));
 dockEl.addEventListener('mouseleave',()=>items.forEach(it=>it.style.setProperty('--s','1')));
}

/* Floating "Say hi" button */
const fab=$('#fab'),fabBtn=$('#fabBtn'),fabList=$('#fabList');
if(fab&&fabBtn&&fabList){
 const setFab=o=>{fab.classList.toggle('open',o);fabBtn.setAttribute('aria-expanded',String(o));fabList.inert=!o};
 setFab(false);
 fabBtn.addEventListener('click',()=>setFab(!fab.classList.contains('open')));
 document.addEventListener('click',e=>{if(!fab.contains(e.target))setFab(false)});
 addEventListener('keydown',e=>{if(e.key==='Escape')setFab(false)});
 const nearEnd=new Set();
 const fabVis=()=>{const off=scrollY<500||nearEnd.size>0;fab.classList.toggle('off',off);if(off)setFab(false)};
 addEventListener('scroll',fabVis,{passive:true});
 if('IntersectionObserver' in window){const fio=new IntersectionObserver(es=>{es.forEach(en=>en.isIntersecting?nearEnd.add(en.target):nearEnd.delete(en.target));fabVis()},{threshold:.15});['#contact','.ft'].forEach(s=>{const el=$(s);if(el)fio.observe(el)})}
 fabVis();
}

/* Vlogs: YouTube loads only when played (fast pages, no tracking until then) */
$$('.yt').forEach(b=>b.addEventListener('click',()=>{
 const f=document.createElement('iframe');
 f.src=`https://www.youtube-nocookie.com/embed/${encodeURIComponent(b.dataset.id)}?autoplay=1&rel=0`;
 f.title=b.dataset.title||'Video';f.allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
 f.allowFullscreen=true;f.referrerPolicy='strict-origin-when-cross-origin';b.replaceWith(f);
}));

/* Vlogs: platform filter */
const vf=$('#vfilter');
if(vf)vf.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const p=b.dataset.p;
 vf.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
 $$('.vcard').forEach(c=>{c.hidden=!(p==='all'||c.dataset.p===p)})});
})();

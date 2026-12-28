gsap.registerPlugin(ScrollTrigger);
const lenis=new Lenis({duration:1.15,smoothWheel:true});lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0);
const canvas=document.getElementById('film'),ctx=canvas.getContext('2d'),FRAMES=96,COLS=6,FW=640,FH=360,sprite=new Image();let frame=0;
function resize(){canvas.width=innerWidth*devicePixelRatio;canvas.height=innerHeight*devicePixelRatio;draw()}
function draw(){if(!sprite.naturalWidth)return;const sx=(frame%COLS)*FW,sy=Math.floor(frame/COLS)*FH,s=Math.max(canvas.width/FW,canvas.height/FH),w=FW*s,h=FH*s;ctx.drawImage(sprite,sx,sy,FW,FH,(canvas.width-w)/2,(canvas.height-h)/2,w,h)}
sprite.onload=resize;sprite.src=canvas.dataset.sprite;addEventListener('resize',resize);
// Non-linear film timing: flat where people read, steep between (MotionSites craft rule)
const KEYS=[[0,0],[.18,.06],[.34,.30],[.5,.42],[.66,.62],[.82,.74],[1,1]];
function filmT(p){for(let i=1;i<KEYS.length;i++){if(p<=KEYS[i][0]){const[a,ta]=KEYS[i-1],[b,tb]=KEYS[i];return ta+(tb-ta)*(p-a)/(b-a)}}return 1}
const caps=[...document.querySelectorAll('.cap')].map(el=>({el,w:el.dataset.win.split(',').map(Number)}));
const seg=(p,a,b)=>Math.min(1,Math.max(0,(p-a)/(b-a))),smooth=x=>x*x*(3-2*x);
ScrollTrigger.create({trigger:'.film',start:'top top',end:'bottom bottom',scrub:.35,onUpdate(self){const p=self.progress;frame=Math.round(filmT(p)*(FRAMES-1));draw();
 caps.forEach(({el,w})=>{const o=smooth(seg(p,w[0],w[1]))*(1-smooth(seg(p,w[2],w[3])));el.style.opacity=o;el.style.transform=`translateY(${(1-o)*36}px)`});
 document.querySelector('.hint').style.opacity=1-smooth(seg(p,.04,.1));}});
document.querySelectorAll('.reveal').forEach(el=>gsap.to(el,{opacity:1,y:0,duration:1,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 82%'}}));
document.getElementById('lead-form').addEventListener('submit',async e=>{e.preventDefault();const f=e.target,data=Object.fromEntries(new FormData(f));data.lead_id='LEAD-'+Date.now().toString(36).toUpperCase();data.page=location.pathname;data.created_at=new Date().toISOString();const msg=document.getElementById('form-msg');if(f.dataset.webhook){try{await fetch(f.dataset.webhook,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});msg.textContent='Request received. One local builder will contact you.'}catch(_){msg.textContent='Could not send just now. Please try again.'}}else{localStorage.setItem(data.lead_id,JSON.stringify(data));msg.textContent='Proof mode: request saved on this device as '+data.lead_id+'. Live routing switches on with the partner worker.'}});

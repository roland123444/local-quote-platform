gsap.registerPlugin(ScrollTrigger);
const lenis=new Lenis({duration:1.15,smoothWheel:true});
lenis.on('scroll',ScrollTrigger.update);
gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0);
const canvas=document.getElementById('drop'),ctx=canvas.getContext('2d');
const FRAMES=96,COLS=6,FW=480,FH=480,sprite=new Image();let frame=0;
function draw(){if(!sprite.complete||!sprite.naturalWidth)return;const sx=(frame%COLS)*FW,sy=Math.floor(frame/COLS)*FH;ctx.clearRect(0,0,480,480);ctx.drawImage(sprite,sx,sy,FW,FH,0,0,480,480)}
sprite.onload=draw;sprite.src=canvas.dataset.sprite;
const state={f:0,y:0};
gsap.to(state,{f:FRAMES-1,y:()=>innerHeight*0.52,ease:'none',
 scrollTrigger:{trigger:document.body,start:'top top',end:'bottom bottom',scrub:0.35,invalidateOnRefresh:true},
 onUpdate(){frame=Math.round(state.f);canvas.style.top=`calc(6vh + ${state.y}px)`;draw()}});
document.querySelectorAll('.reveal').forEach(el=>gsap.to(el,{opacity:1,y:0,duration:1,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 82%'}}));
document.getElementById('lead-form').addEventListener('submit',async e=>{e.preventDefault();const f=e.target,data=Object.fromEntries(new FormData(f));data.lead_id='LEAD-'+Date.now().toString(36).toUpperCase();data.page=location.pathname;data.created_at=new Date().toISOString();const msg=document.getElementById('form-msg');
 if(f.dataset.webhook){try{await fetch(f.dataset.webhook,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});msg.textContent='Request received. One local builder will contact you.'}catch(_){msg.textContent='Could not send just now. Please try again.'}}
 else{localStorage.setItem(data.lead_id,JSON.stringify(data));msg.textContent='Proof mode: request saved on this device as '+data.lead_id+'. Live routing switches on with the partner worker.'}});

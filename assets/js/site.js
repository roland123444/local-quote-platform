gsap.registerPlugin(ScrollTrigger);

// Smooth scrolling (Lenis) synced to GSAP ticker — the MotionSites/Scrolltide feel.
if (window.Lenis && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 1 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}

// Canvas image-sequence scrub: scroll position controls the frame.
// Frames come from a cinematic video clip extracted with ffmpeg.
const canvas = document.getElementById('seq');
if (canvas) {
  const ctx = canvas.getContext('2d');
  const count = Number(canvas.dataset.frames || 60);
  const path = canvas.dataset.path;
  const step = Number(canvas.dataset.step || 2);
  const images = [];
  const state = { frame: 0 };
  let loaded = 0;

  function resize() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = canvas.clientWidth * dpr;
    canvas.height = canvas.clientHeight * dpr;
    draw(Math.round(state.frame));
  }
  const sprite = canvas.dataset.sprite;
  const cols = Number(canvas.dataset.cols || 6);
  function draw(i) {
    if (sprite) {
      const img = images[0];
      if (!img || !img.complete || !img.naturalWidth) return;
      const fw = img.naturalWidth / cols, fh = img.naturalHeight / Math.ceil(count / cols);
      const sx = (i % cols) * fw, sy = Math.floor(i / cols) * fh;
      const scale = Math.max(canvas.width / fw, canvas.height / fh);
      const w = fw * scale, h = fh * scale;
      ctx.drawImage(img, sx, sy, fw, fh, (canvas.width - w) / 2, (canvas.height - h) / 2, w, h);
      return;
    }
    const img = images[i];
    if (!img || !img.complete || !img.naturalWidth) return;
    const scale = Math.max(canvas.width / img.naturalWidth, canvas.height / img.naturalHeight);
    const w = img.naturalWidth * scale, h = img.naturalHeight * scale;
    ctx.drawImage(img, (canvas.width - w) / 2, (canvas.height - h) / 2, w, h);
  }
  if (sprite) {
    const img = new Image();
    img.src = sprite;
    img.onload = () => resize();
    images.push(img);
  } else {
    for (let i = 0; i < count; i++) {
      const img = new Image();
      img.src = `${path}f_${String(i * step + 1).padStart(3, '0')}.webp`;
      img.onload = () => { loaded++; if (i === 0) { resize(); } };
      images.push(img);
    }
  }
  addEventListener('resize', resize);

  const sub = document.getElementById('hero-sub');
  const hint = document.getElementById('scroll-hint');
  const bar = document.getElementById('progress');
  gsap.to(state, {
    frame: count - 1,
    ease: 'none',
    scrollTrigger: {
      trigger: '.hero', start: 'top top', end: '+=260%', pin: true, scrub: 0.4,
      anticipatePin: 1,
      onUpdate: (self) => {
        if (bar) bar.style.width = (self.progress * 100) + '%';
        if (sub) sub.textContent = self.progress > 0.55
          ? 'This could be your backyard. One builder. One real quote.'
          : 'Scroll — the camera flies you in over the water.';
        if (hint) hint.textContent = self.progress > 0.92 ? 'Keep scrolling for your quote ↓' : 'Scroll to fly in ↓';
      }
    },
    onUpdate: () => draw(Math.round(state.frame))
  });
  gsap.to('.copy', { y: -60, opacity: 0.25, ease: 'none',
    scrollTrigger: { trigger: '.hero', start: 'top top', end: '+=260%', scrub: 0.4 } });
}

// Section reveals
gsap.utils.toArray('.reveal').forEach((el) => {
  gsap.to(el, { opacity: 1, y: 0, duration: 1, ease: 'power3.out',
    scrollTrigger: { trigger: el, start: 'top 86%' } });
});

// Lead form: posts to webhook when configured; until then stores locally and says so.
const form = document.getElementById('lead-form');
if (form) {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const msg = document.getElementById('form-msg');
    const data = Object.fromEntries(new FormData(form).entries());
    data.page = location.pathname;
    data.lead_id = 'LEAD-' + Date.now().toString(36).toUpperCase();
    data.created_at = new Date().toISOString();
    const hook = form.dataset.webhook;
    if (hook) {
      try {
        const r = await fetch(hook, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
        if (!r.ok) throw new Error(r.status);
        msg.textContent = 'Request received. Your matched local builder will call you soon.';
        form.reset();
      } catch { msg.textContent = 'Something went wrong sending. Please try again.'; }
    } else {
      const saved = JSON.parse(localStorage.getItem('leads') || '[]');
      saved.push(data); localStorage.setItem('leads', JSON.stringify(saved));
      msg.textContent = 'Proof mode: request saved on this device. Live site sends it instantly to the matched builder.';
      form.reset();
    }
  });
}

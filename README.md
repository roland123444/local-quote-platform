# Worldwide referral platform — website

## How the high-end animation actually works (learned 2026-12-28)
Reference videos studied frame by frame:
1. Suit site: MotionSites prompt + Google Flow (Veo/Gemini) AI video -> ffmpeg frame extraction -> Claude Code React/Vite page, scroll scrubs frames.
2. Face/fibers: scroll-scrubbed image sequence (face dissolves to fibers and back).
3. Eagle site: Scrolltide prompt -> Claude -> Next.js + Tailwind + Framer Motion, eagle flies at camera on scroll.

Correct technique used here:
- Cinematic clip -> extract frames (ffmpeg) -> WebP sequence
- GSAP ScrollTrigger: pin hero, scrub 0.4, tween frame number, draw to canvas (cover-fit, DPR aware)
- Lenis smooth scrolling synced to GSAP ticker
- Text/glass cards animate over the pinned canvas; progress bar; reduced-motion respected
- SEO content, FAQ schema, quote form below the cinematic hero

Current frames: generated keyframe + 120-frame camera push-in (Muse video gen region-blocked).
Upgrade path: replace assets/frames/pools-myrtle-beach with frames from a true AI/drone clip; engine unchanged.

## Structure
- /us/sc/myrtle-beach/pools/ — first live page (landing isolation: one city + one service)
- assets/css/site.css, assets/js/site.js — shared engine for every city/service page
- Form: set data-webhook to lead endpoint; until then proof mode stores locally and says so

## Next
1. Brand name + domain (free subdomain test first)
2. Partner outreach (Myrtle Beach pool companies) — messages approved before sending
3. Lead webhook + event-driven worker + dashboard (pending -> done/lost, audit follow-ups)
4. More pages: 6 pool locations, then roofing, truck rentals

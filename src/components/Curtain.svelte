<script lang="ts">
  import { onMount, tick } from 'svelte'
  import { gsap } from 'gsap'
  import { fx, still, type Card } from '../lib/fx.ts'
  import Mascot from './Mascot.svelte'

  // Máy yếu bị trễ khung hình thì hiệu ứng nhảy cóc theo giờ thật, không kéo dài làm bé phải chờ
  gsap.ticker.lagSmoothing(0)
  let box: HTMLElement, card = $state<Card>(null)
  const html = document.documentElement
  let pending: (() => void) | null = null, busy = false, tl: gsap.core.Timeline | undefined
  // Chạm dồn dập thì chỉ mở màn hình được chọn sau cùng
  const run = () => { const f = pending; pending = null; busy = false; f?.() }

  /** Chờ ảnh nền của màn mới, tối đa 1,2 giây, để mây mở ra là thấy cảnh ngay. */
  async function ready() {
    const end = performance.now() + 1200
    await tick()
    while (performance.now() < end) {
      const img = document.querySelector<HTMLImageElement>('.stage > img')
      if (img?.complete) return
      await new Promise((r) => requestAnimationFrame(r))
    }
  }
  const q = (s: string) => box.querySelectorAll(s)
  async function open() {
    run(); await ready()
    if (busy) return
    delete html.dataset.che; box.style.pointerEvents = 'none'
    tl = gsap.timeline({ onComplete: () => { box.style.visibility = 'hidden'; delete html.dataset.chuyen } })
      .to(q('.the-chu'), { scale: 0, opacity: 0, duration: 0.25, ease: 'back.in(2)' }, 0.2)
      .to(q('.trai'), { xPercent: -112, duration: 0.6, ease: 'power2.inOut', stagger: { each: 0.07, from: 'end' } }, 0.3)
      .to(q('.phai'), { xPercent: 112, duration: 0.6, ease: 'power2.inOut', stagger: { each: 0.07, from: 'end' } }, 0.3)
  }
  function clouds() {
    tl?.kill()
    const fresh = box.style.visibility !== 'visible'
    box.style.visibility = 'visible'; box.style.pointerEvents = 'auto'; html.dataset.che = ''
    if (fresh) { gsap.set(q('.trai'), { xPercent: -112 }); gsap.set(q('.phai'), { xPercent: 112 }); gsap.set(q('.the-chu'), { scale: 0, opacity: 0 }) }
    tl = gsap.timeline({ onComplete: open })
      .to(q('.trai'), { xPercent: 0, duration: 0.42, ease: 'power2.out', stagger: 0.06 }, 0)
      .to(q('.phai'), { xPercent: 0, duration: 0.42, ease: 'power2.out', stagger: 0.06 }, 0)
      .to(q('.the-chu'), { scale: 1, opacity: 1, duration: 0.35, ease: 'back.out(2.2)' }, 0.3)
  }
  function side() {
    const el = document.querySelector<HTMLElement>('.buoc')
    if (!el) return run()
    gsap.to(el, {
      x: -fx.dir * 160, opacity: 0, duration: 0.2, ease: 'power2.in', overwrite: true,
      onComplete: async () => {
        run(); await tick()
        if (el.isConnected) gsap.to(el, { x: 0, opacity: 1, duration: 0.2, clearProps: 'transform,opacity' })
        gsap.delayedCall(0.45, () => { if (!busy) delete html.dataset.chuyen })
      },
    })
  }

  // --- Rê chuột: chỉ với chuột thật, màn cảm ứng không bị kẹt trạng thái ---
  const wiggle = (el: Element | null, v: gsap.TweenVars) => { if (el && !gsap.isTweening(el)) gsap.fromTo(el, { x: 0, y: 0, rotation: 0 }, { duration: 0.5, ease: 'power1.inOut', clearProps: 'transform', ...v }) }
  let on: HTMLButtonElement | null = null
  const lift = (b: HTMLElement, up: boolean) => gsap.to(b, { '--phong': up ? 1.06 : 1, '--nhac': up ? '-8px' : '0px', duration: up ? 0.35 : 0.25, ease: up ? 'back.out(3)' : 'power2.out', overwrite: 'auto' })
  function over(e: PointerEvent) {
    if (e.pointerType !== 'mouse' || e.buttons) return
    const b = (e.target as Element).closest?.<HTMLButtonElement>('.stage button') ?? null
    if (b === on) return
    if (on) lift(on, false)
    on = b && !b.disabled && !('yen' in b.dataset) && !still() ? b : null
    if (!on) return
    lift(on, true)
    const icon = on.querySelector<SVGElement>(':scope > svg'), name = icon?.dataset.icon
    if (name === 'right' || name === 'left') wiggle(icon, { keyframes: { x: name === 'right' ? [0, 14, 0, 8, 0] : [0, -14, 0, -8, 0] } })
    else if (name === 'again') wiggle(icon, { rotation: -360, duration: 0.6, ease: 'power2.inOut' })
    else if (on.closest('nav')) wiggle(icon, { rotation: 72, duration: 0.45, ease: 'back.out(2)' })
    else wiggle(on.querySelector(':scope > img') ?? icon, { keyframes: { rotation: [0, -7, 6, -3, 0] } })
  }
  function out(e: PointerEvent) { if (on && !e.relatedTarget) { lift(on, false); on = null } }

  onMount(() => {
    fx.swap = (kind, apply, c) => {
      pending = apply; card = c
      if (busy) return
      busy = true; html.dataset.chuyen = ''
      if (kind === 'may' || 'che' in html.dataset) clouds()
      else side()
    }
    fx.slideIn = (el, dir, delay) => { gsap.fromTo(el, { x: dir * 200, opacity: 0 }, { x: 0, opacity: 1, duration: 0.42, delay, ease: 'back.out(1.3)', clearProps: 'transform,opacity' }) }
    document.addEventListener('pointerover', over); document.addEventListener('pointerout', out)
    return () => { fx.swap = fx.slideIn = undefined; document.removeEventListener('pointerover', over); document.removeEventListener('pointerout', out) }
  })
</script>
{#snippet may(cls: string, fill: string)}
  <svg class={cls} viewBox="0 0 1200 1300" preserveAspectRatio="{cls === 'trai' ? 'xMax' : 'xMin'}YMid slice" aria-hidden="true"><path {fill} d="M0 0H960C1090 -10 1150 110 1080 200C1210 220 1230 390 1110 440C1220 490 1220 650 1100 690C1215 740 1210 900 1090 930C1190 990 1160 1130 1050 1140C1100 1220 1040 1300 960 1300H0Z" /></svg>
{/snippet}
<!-- Màn mây giấy: khép lại che lúc đổi màn, rồi mở ra -->
<div class="man" bind:this={box} aria-hidden="true">
  {@render may('trai', '#ffffff')}{@render may('phai', '#ffffff')}
  {@render may('trai', '#c4e8fa')}{@render may('phai', '#c4e8fa')}
  {@render may('trai', '#8ed3f3')}{@render may('phai', '#8ed3f3')}
  <div class="the-chu"><div class="tron">{#if card}<span style:color={card.color}>{card.text}</span>{:else}<div class="tho"><Mascot pose="vay-tay" /></div>{/if}</div></div>
</div>
<style>
  .man { position: fixed; inset: 0; z-index: 50; overflow: hidden; visibility: hidden; pointer-events: none; }
  .man > svg { position: absolute; top: -4%; width: 64%; height: 108%; will-change: transform; }
  .trai { left: 0; } .phai { right: 0; }
  .phai path { transform: scaleX(-1); transform-origin: 600px 0; }
  .the-chu { position: absolute; inset: 0; display: grid; place-items: center; }
  .tron { height: 62vh; min-width: 62vh; padding: 0 9vh; display: grid; place-items: center; background: #fbf6ec; border-radius: 31vh; box-shadow: 0 0 0 2vh #fff, 0 3vh 4vh #3a2a5526; }
  span { white-space: nowrap; font: 700 34vh/1.4 Mau; -webkit-text-stroke: .9vh #3a2a55; paint-order: stroke; }
  .tho { height: 50vh; width: 40vh; }
</style>

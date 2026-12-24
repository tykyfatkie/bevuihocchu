<script lang="ts">
  import { onMount } from 'svelte'
  import { ui } from '../../lib/app.svelte.ts'
  import { say, sfx } from '../../lib/audio.svelte.ts'
  import { STROKE_COLORS as C, type FormId } from '../../lib/content.ts'
  import { makeTracer, parsePoints } from '../../lib/tracer.ts'
  import type { StepProps } from './props.ts'
  import FormTabs from '../../components/FormTabs.svelte'
  import Icon from '../../components/Icon.svelte'
  import Ruling from '../../components/Ruling.svelte'
  let { letter, forms, done }: StepProps = $props()
  let form = $state<FormId>('inHoa'), at = $state(0), prog = $state(0), seen = $state<string[]>([]), oops = $state(false)
  const f = $derived(forms[form]), all = $derived(at >= f.strokes.length)
  const pts = $derived(all ? [] : parsePoints(f.strokes[at].d))
  const tracer = $derived(all ? null : makeTracer(pts))
  const pen = $derived(all ? null : pts[Math.round(prog * (pts.length - 1))])
  /** Mũi tên nằm trước ngòi bút một đoạn, chỉ hướng đi. */
  const arrow = $derived.by(() => {
    if (all || pts.length < 8) return null
    const i = Math.min(pts.length - 1, Math.round(prog * (pts.length - 1)) + 9), a = pts[Math.max(0, i - 3)], b = pts[i]
    return { ...b, r: (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI }
  })
  let svg: SVGSVGElement
  const local = (e: PointerEvent) => { const r = svg.getBoundingClientRect(); return [((e.clientX - r.left) * 1000) / r.width, ((e.clientY - r.top) * 1000) / r.height] as const }
  let finger = -1
  function down(e: PointerEvent) {
    if (!tracer || finger !== -1) return
    finger = e.pointerId; try { svg.setPointerCapture(finger) } catch { /* con trỏ đã nhả */ }
    if (tracer.down(...local(e))) check(tracer.progress)
    else { oops = true; setTimeout(() => (oops = false), 600) }
  }
  function move(e: PointerEvent) { if (e.pointerId === finger && tracer) for (const c of e.getCoalescedEvents?.().length ? e.getCoalescedEvents() : [e]) if (tracer) check(tracer.move(...local(c))) }
  function up(e: PointerEvent) { if (e.pointerId === finger) { finger = -1; tracer?.up() } }
  function check(p: number) {
    prog = p
    if (p < 0.985) return
    at++; prog = 0; sfx('cham')
    if (at < f.strokes.length) say('chung/net-tiep')
    else { if (!seen.includes(form)) seen.push(form); if (seen.length === 1) done(); else say('chung/gioi-qua') }
  }
  function reset(x: FormId = form) { form = x; at = 0; prog = 0; say('chung/to-chu') }
  onMount(() => { ui.pose = 'cam-but'; say('chung/to-chu') })
</script>
<div class="w">
  <div class="the k">
    <svg bind:this={svg} viewBox="0 0 1000 1000" width="680" height="680" role="application" aria-label="Tô chữ {letter.lower}" data-testid="to" data-net={at} data-tien={prog.toFixed(2)}
      onpointerdown={down} onpointermove={move} onpointerup={up} onpointercancel={up}>
      <Ruling form={f} pad={19} />
      <clipPath id="vien-to"><path d={f.o} /></clipPath>
      <path d={f.o} fill="#ece4f5" stroke="#cbbfe0" stroke-width="12" paint-order="stroke" />
      {#each f.strokes as s, i (form + i)}
        {#if i < at}<path class="n" d={s.d} stroke={C[i % 4]} stroke-width={f.w} clip-path="url(#vien-to)" />
        {:else}{#if i === at && prog > 0}<path class="n" d={s.d} pathLength="1" stroke-dasharray="{prog} 2" stroke={C[i % 4]} stroke-width={f.w} clip-path="url(#vien-to)" />{/if}
          <path class="n dut" d={s.d} opacity={i === at ? 1 : .3} />{/if}
      {/each}
      {#if arrow}<path d="M-22-24L22 0-22 24z" fill="#3a2a55" transform="translate({arrow.x} {arrow.y}) rotate({arrow.r})" />{/if}
      {#if pen}<g transform="translate({pen.x} {pen.y})"><g class="cham" class:oops class:nho={ui.nudge}><circle r="58" fill="#3fbf5f" opacity=".3" /><circle r="34" fill="#2faa50" stroke="#fff" stroke-width="8" /></g></g>{/if}
    </svg>
  </div>
  <button class="nut" onclick={() => reset()}><Icon name="again" size={70} /> Tô lại</button>
  <FormTabs {forms} value={form} finished={seen} pick={reset} />
</div>
<style>
  .w { display: flex; gap: 44px; justify-content: center; align-items: center; height: 100%; }
  .k > svg { overflow: visible; }
  .k { width: 706px; height: 700px; display: grid; place-items: center; }
  .k svg { touch-action: none; pointer-events: auto; cursor: crosshair; }
  .n { fill: none; stroke-linecap: round; stroke-linejoin: round; }
  .dut { stroke: #3a2a55; stroke-width: 9; stroke-dasharray: 2 26; }
  .cham { animation: nhip 1s infinite alternate; } .oops, .nho { animation: to .3s infinite alternate; }
  @keyframes nhip { to { transform: scale(1.12) } } @keyframes to { to { transform: scale(1.5) } }
</style>

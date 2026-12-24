<script lang="ts">
  import { onMount } from 'svelte'
  import { ui } from '../../lib/app.svelte.ts'
  import { praise, sayAll, say } from '../../lib/audio.svelte.ts'
  import { FORMS, shuffle, STROKE_COLORS as C } from '../../lib/content.ts'
  import { makeDnd } from '../../lib/dnd.svelte.ts'
  import { parsePoints, piecesOf } from '../../lib/tracer.ts'
  import type { StepProps } from './props.ts'
  import Star from '../../components/Star.svelte'
  let { letter, forms, done }: StepProps = $props()
  let k = $state(0), placed = $state<string[]>([]), busy = $state(false)
  const f = $derived(forms[FORMS[k].id]), parts = $derived(piecesOf(f.strokes))
  // Mảnh lạ: đường gợn sóng và đường răng cưa, không có trong chữ nào
  const ODD = ['M100 500Q200 250 300 500T500 500 700 500 900 500', 'M120 650L300 350 480 650 660 350 840 650']
  const belt = $derived(shuffle([...parts.map((d, i) => ({ id: `net-${i}`, d, c: C[i % 4] })), ...ODD.slice(0, parts.length > 4 ? 0 : parts.length > 3 ? 1 : 2).map((d, i) => ({ id: `la-${i}`, d, c: '#8b8299' }))]))
  function box(d: string) {
    if (ODD.includes(d)) return '0 0 1000 1000'
    const p = parsePoints(d), xs = p.map((q) => q.x), ys = p.map((q) => q.y)
    const pad = f.w / 2 + 14, x0 = Math.min(...xs) - pad, y0 = Math.min(...ys) - pad, w = Math.max(...xs) + pad - x0, h = Math.max(...ys) + pad - y0, s = Math.max(w, h, 420)
    return `${x0 - (s - w) / 2} ${y0 - (s - h) / 2} ${s} ${s}`
  }
  let live = true
  const dnd = makeDnd({
    fits: (p) => p.startsWith('net-') && !busy,
    onmiss: () => { if (!busy) { ui.pose = 'nghi-ngoi'; say('chung/thu-lai') } },
    async onfit(p) {
      placed.push(p); ui.pose = 'tho-may'
      if (placed.length < parts.length) { say('chung/dung-roi'); return }
      busy = true
      if (k === 2) { k = 3 - 1; full = true; done(); return }
      await praise(); if (!live) return
      k++; placed = []; busy = false
      sayAll([`${letter.id}/${FORMS[k].id === 'inThuong' ? 'lap-in-thuong' : 'lap-viet-tay'}`], () => live)
    },
  })
  let full = $state(false)
  const { piece, slot, s } = dnd
  onMount(() => { ui.pose = 'tho-may'; say('chung/lap-net'); return () => { live = false } })
</script>
<div class="tren">
  <button class="the b" data-yen class:sang={(ui.nudge && s.picked) || (s.hint && s.picked)} use:slot={'bang'} aria-label="Bảng lắp chữ {letter.lower} {FORMS[k].label.toLowerCase()}">
    <svg viewBox="0 0 1000 1000" width="560" height="560">
      <clipPath id="vien-lap"><path d={f.o} /></clipPath><path d={f.o} fill="#efe8f7" stroke="#8b7ba8" stroke-width="14" stroke-dasharray="22 16" paint-order="stroke" />
      {#each parts as d, i (k + '-' + i)}{#if placed.includes(`net-${i}`)}<path class="l" {d} stroke={C[i % 4]} stroke-width={f.w} clip-path="url(#vien-lap)" />{/if}{/each}
    </svg>
  </button>
  <div class="ds">{#each FORMS as x, i}<span class:on={i === k}><Star on={i < k || full} size={64} />{x.label}</span>{/each}</div>
</div>
<div class="day">
  {#each belt as p (k + p.id)}
    {#if !placed.includes(p.id)}
      <button class="m vao" class:chon={s.picked === p.id} class:rung={s.shake === p.id} class:sang={(ui.nudge && !s.picked || s.hint && s.picked !== p.id) && p.id.startsWith('net')} style={dnd.style(p.id)} data-manh={p.id} aria-label={p.id.startsWith('net') ? `Mảnh nét ${Number(p.id.slice(4)) + 1}` : 'Mảnh lạ'} use:piece={p.id}>
        <svg viewBox={box(p.d)} width="164" height="164"><path class="l" d={p.d} stroke="#3a2a55" stroke-width={f.w + 14} /><path class="l" d={p.d} stroke={p.c} stroke-width={f.w - 6} /></svg>
      </button>
    {:else}<div class="m trong"></div>{/if}
  {/each}
</div>
<style>
  .tren { display: flex; justify-content: center; gap: 60px; align-items: center; height: 610px; }
  .b { width: 640px; height: 590px; display: grid; place-items: center; }
  .l { fill: none; stroke-linecap: round; stroke-linejoin: round; }
  .ds { display: grid; gap: 20px; } .ds span { display: flex; align-items: center; gap: 18px; padding: 12px 34px 12px 20px; border-radius: 50px; background: #fbf6ecb0; opacity: .7; } .ds .on { background: #fbf6ec; opacity: 1; box-shadow: 0 0 0 7px #8e73c7; }
  .day { position: absolute; left: 0; top: 654px; width: 1030px; display: flex; justify-content: center; gap: 14px; }
  .m { position: relative; width: 190px; height: 190px; display: grid; place-items: center; border-radius: 34px; background: #fbf6ec; box-shadow: var(--bong); transition: transform .25s; } .trong { visibility: hidden; }
  .chon { box-shadow: 0 0 0 10px #e56177, var(--bong); transform: translateY(-14px); }
</style>

<script lang="ts">
  import { onMount } from 'svelte'
  import { ui } from '../../lib/app.svelte.ts'
  import { say, sfx } from '../../lib/audio.svelte.ts'
  import { letters, lookAlike, shuffle } from '../../lib/content.ts'
  import { starsOf } from '../../lib/progress.svelte.ts'
  import type { StepProps } from './props.ts'
  import Star from '../../components/Star.svelte'
  let { letter, done }: StepProps = $props()
  const N = 5
  // Lần đầu tránh chữ dễ nhầm; đã có sao thì cho thử sức
  const again = starsOf(letter.id)[6]
  const others = shuffle(letters.filter((l) => l !== letter && (again || !lookAlike(l.lower, letter.lower)))).slice(0, 8)
  const cells = shuffle(Array.from({ length: 18 }, (_, i) => i))
  const items = [...Array.from({ length: N }, () => letter), ...others].map((l, i) => {
    const c = cells[i], kind = i % 3
    return { id: i, ok: i < N, ch: kind === 0 ? l.upper : l.lower, l, tay: kind === 2, x: 12 + (c % 6) * 232 + Math.random() * 36, y: 6 + Math.floor(c / 6) * 238 + Math.random() * 40, r: Math.random() * 24 - 12 }
  })
  let found = $state<number[]>([]), miss = $state(0), shake = $state(-1), lens = $state({ x: 700, y: 330 })
  let box: HTMLElement
  onMount(() => { ui.pose = 'dang-noi'; say(`${letter.id}/tim-chu`) })
  function move(e: PointerEvent) { const r = box.getBoundingClientRect(); lens = { x: (e.clientX - r.left) / ui.scale, y: (e.clientY - r.top) / ui.scale } }
  const under = (t: (typeof items)[number]) => Math.hypot(t.x + 92 - lens.x, t.y + 92 - lens.y) < 170
  function tap(t: (typeof items)[number]) {
    if (found.includes(t.id) || found.length === N) return
    if (t.ok) {
      found.push(t.id); miss = 0; sfx('cham')
      if (found.length === N) done(); else say(`${letter.id}/am`, false)
    } else { miss++; shake = t.id; sfx('sai'); setTimeout(() => (shake = -1), 500); say(miss >= 2 ? 'chung/cho-sang' : 'chung/thu-lai') }
  }
  const hint = $derived(miss >= 2 || ui.nudge ? items.find((t) => t.ok && !found.includes(t.id))?.id : -1)
</script>
<div class="g" bind:this={box} role="group" aria-label="Tranh có các chữ đang trốn" onpointermove={move} onpointerdown={move}>
  {#each items as t (t.id)}
    <button class:tay={t.tay} class:soi={under(t)} class:thay={found.includes(t.id)} class:rung={shake === t.id} class:sang={hint === t.id} data-dung={t.ok} style="left:{t.x}px;top:{t.y}px;--c:{t.l.color}" aria-label="Chữ {t.ch}" onclick={() => tap(t)}>
      <svg viewBox="0 0 180 180" width="184" height="184"><path d="M10 130Q0 84 42 78 50 30 94 40 140 26 146 76 186 88 168 132 90 164 10 130z" fill={found.includes(t.id) ? '#FFF0B3' : '#57A85A'} /></svg>
      <span style="rotate:{t.r}deg">{t.ch}</span>
    </button>
  {/each}
  <svg class="kinh" style="transform:translate({lens.x - 130}px,{lens.y - 130}px)" viewBox="0 0 260 340" width="260" height="340" aria-hidden="true"><path d="M196 196l58 84" stroke="#3a2a55" stroke-width="46" stroke-linecap="round" /><path d="M200 202l54 78" stroke="#8e73c7" stroke-width="32" stroke-linecap="round" /><circle cx="130" cy="130" r="112" fill="#fff" fill-opacity=".16" stroke="#3a2a55" stroke-width="22" /><circle cx="130" cy="130" r="112" fill="none" stroke="#FFD447" stroke-width="11" /></svg>
</div>
<div class="dem" aria-label="Đã tìm {found.length} trên {N} chữ">{#each Array(N) as _, i}<Star on={i < found.length} size={92} />{/each}</div>
<style>
  .g { position: absolute; inset: 0; touch-action: none; }
  button { position: absolute; width: 184px; height: 184px; }
  span { position: absolute; inset: 0; display: grid; place-items: center; font: 700 104px/1 Mau; color: #2c6a35; opacity: .62; transform: scale(.72); transition: transform .2s, opacity .2s; }
  .tay span { font: 400 92px/1 VietTay; }
  .soi span { opacity: 1; transform: scale(1.12); color: #fff; } .thay span { opacity: 1; transform: scale(1.1); color: #3a2a55; }
  .sang { filter: drop-shadow(0 0 18px #ffe94d) drop-shadow(0 0 8px #ffe94d); }
  .kinh { position: absolute; left: 0; top: 0; }
  .dem { position: absolute; left: 60px; top: 740px; display: flex; gap: 14px; padding: 12px 34px; border-radius: 70px; background: #fbf6eccc; }
</style>

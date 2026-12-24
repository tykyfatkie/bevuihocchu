<script lang="ts">
  import { onMount } from 'svelte'
  import { ui } from '../../lib/app.svelte.ts'
  import { quiet, sayAll, stopVoice } from '../../lib/audio.svelte.ts'
  import { STROKE_COLORS as C, textOf, type FormId } from '../../lib/content.ts'
  import { labelSpots } from '../../lib/tracer.ts'
  import type { StepProps } from './props.ts'
  import FormTabs from '../../components/FormTabs.svelte'
  import Icon from '../../components/Icon.svelte'
  import Ruling from '../../components/Ruling.svelte'
  let { letter, forms, done }: StepProps = $props()
  let form = $state<FormId>('inHoa'), shown = $state(0), now = $state(-1), tick = $state(0), seen = $state<string[]>([])
  const f = $derived(forms[form]), spots = $derived(labelSpots(f.strokes, f.w))
  let run = 0
  async function draw(i: number, alive: () => boolean) {
    now = i; tick++; shown = Math.max(shown, i + 1)
    const move = new Promise((r) => setTimeout(r, 1500))
    await sayAll(f.strokes[i].names.map((n) => `net/${n}`), alive); await move; await quiet()
    return alive()
  }
  async function play(intro: boolean) {
    const me = ++run, alive = () => me === run, which = form
    shown = 0; now = -1; ui.pose = 'cam-but'
    if (intro && !(await sayAll(['chung/xem-net'], alive))) return
    for (let i = 0; i < f.strokes.length; i++) if (!(await draw(i, alive))) return
    if (!seen.includes(which)) seen.push(which)
    done()
  }
  async function one(i: number) { const all = shown >= f.strokes.length, me = ++run; stopVoice(); await draw(i, () => me === run); if (all && !seen.includes(form)) { seen.push(form); done() } }
  onMount(() => { play(true); return () => { run++ } })
  const color = (i: number) => C[i % 4]
</script>
<div class="w">
  <div class="the k">
    <svg viewBox="0 0 1000 1000" width="560" height="560" role="img" aria-label="Các nét của chữ {letter.lower}">
      <Ruling form={f} pad={71} />
      <clipPath id="vien"><path d={f.o} clip-rule="nonzero" /></clipPath>
      <path d={f.o} fill="#ece4f5" stroke="#cbbfe0" stroke-width="12" paint-order="stroke" />
      {#each f.strokes as s, i (form + i)}
        {#if i < shown}{#key i === now ? tick : 0}<path class="net" class:chay={i === now} d={s.d} pathLength="1" stroke={color(i)} stroke-width={f.w} clip-path="url(#vien)" />{/key}{/if}
      {/each}
      {#each f.strokes as _, i}{#if i < shown}<g transform="translate({spots[i].x} {spots[i].y})"><circle r="42" fill="#fff" stroke={color(i)} stroke-width="9" /><text dy="20" text-anchor="middle" font-size="56" fill="#3a2a55">{i + 1}</text></g>{/if}{/each}
    </svg>
  </div>
  <div class="ds">
    <div class="nut-net">
      {#each f.strokes as s, i}<button class="the" class:now={now === i} style="--n:{color(i)}" aria-label="Nét {i + 1}: {s.names.map((n) => textOf(`net/${n}`)).join(', ')}" onclick={() => one(i)}><b>{i + 1}</b><svg viewBox="-40 -40 1080 1080" width="112" height="112"><path d={f.o} fill="#e6ddf0" /><path d={s.d} fill="none" stroke={color(i)} stroke-width={Math.max(100, f.w * .8)} stroke-linecap="round" stroke-linejoin="round" /></svg></button>{/each}
    </div>
    <button class="nut" class:sang={ui.nudge} onclick={() => { stopVoice(); play(false) }}><Icon name="again" size={70} /> Xem lại</button>
  </div>
  <FormTabs {forms} value={form} finished={seen} pick={(x) => { form = x; stopVoice(); play(false) }} />
</div>
<style>
  .w { display: flex; gap: 40px; justify-content: center; align-items: center; height: 100%; }
  .k > svg { overflow: visible; }
  .k { width: 640px; height: 640px; display: grid; place-items: center; }
  .net { fill: none; stroke-linecap: round; stroke-linejoin: round; stroke-dasharray: 1 2; }
  .chay { animation: ve 1.4s ease-in-out; } @keyframes ve { from { stroke-dashoffset: 1 } }
  .ds { width: 420px; display: grid; gap: 36px; justify-items: center; }
  .nut-net { display: flex; flex-wrap: wrap; gap: 24px; justify-content: center; }
  .nut-net button { width: 182px; height: 182px; display: grid; place-items: center; border: 8px solid var(--n); } .nut-net button::before { display: none; }
  .nut-net:has(button:nth-child(5)) button { width: 180px; height: 150px; } .now { background: #fff3c9; }
  b { position: absolute; left: 12px; top: 0; font-size: 38px; }
</style>

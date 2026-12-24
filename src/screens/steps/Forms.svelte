<script lang="ts">
  import { onMount } from 'svelte'
  import { ui } from '../../lib/app.svelte.ts'
  import { say } from '../../lib/audio.svelte.ts'
  import { FORMS } from '../../lib/content.ts'
  import type { StepProps } from './props.ts'
  import Glyph from '../../components/Glyph.svelte'
  let { letter, forms, done }: StepProps = $props()
  let heard = $state<string[]>([])
  onMount(() => { ui.pose = 'dang-noi'; say(`${letter.id}/gioi-thieu`) })
  async function tap(f: (typeof FORMS)[number]) {
    if (!heard.includes(f.id)) heard.push(f.id)
    const all = heard.length === 3
    if ((await say(`${letter.id}/${f.audio}`)) && all) done()
  }
</script>
<div class="h">
  {#each FORMS as f, i}
    <button class="the vao" class:sang={ui.nudge && !heard.includes(f.id)} class:on={heard.includes(f.id)} style="animation-delay:{i * .1}s" onclick={() => tap(f)}>
      <div><Glyph ruled form={forms[f.id]} color={letter.color} label="Chữ {letter.lower} {f.label.toLowerCase()}" /></div><span>{f.label}</span>
    </button>
  {/each}
</div>
<style>
  .h { display: flex; gap: 40px; height: 100%; align-items: center; justify-content: center; }
  button { width: 430px; height: 590px; display: flex; flex-direction: column; align-items: center; justify-content: center; border: 10px solid transparent; }
  .on { border-color: var(--c); }
  div:not(.h) { width: 390px; height: 390px; } span { font-size: 54px; margin-top: 24px; }
</style>

<script lang="ts">
  import { onMount } from 'svelte'
  import { ui } from '../../lib/app.svelte.ts'
  import { quiet, sayAll, stopVoice } from '../../lib/audio.svelte.ts'
  import type { StepProps } from './props.ts'
  import Glyph from '../../components/Glyph.svelte'
  import Icon from '../../components/Icon.svelte'
  let { letter, forms, done }: StepProps = $props()
  let round = $state(0), phase = $state<'nghe' | 'doc' | 'xong'>('nghe')
  let run = 0
  const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
  async function play(intro: boolean) {
    const me = ++run, alive = () => me === run
    round = 0
    if (intro && !(await sayAll(['chung/nghe-doc'], alive))) return
    for (let i = 0; i < 2; i++) {
      phase = 'nghe'; ui.pose = 'dang-noi'
      if (!(await sayAll([`${letter.id}/am`, 'chung/doc-nao'], alive))) return
      phase = 'doc'; ui.pose = 'lang-nghe'
      await wait(3000); await quiet(); if (!alive()) return
      round = i + 1
    }
    phase = 'xong'
    await sayAll([`${letter.id}/am`], alive)
    if (alive()) done()
  }
  onMount(() => { play(true); return () => { run++ } })
</script>
<div class="the c" class:doc={phase === 'doc'}>
  <div class="g"><Glyph form={forms.inHoa} color={letter.color} label="Chữ {letter.upper}" /></div>
  <div class="g"><Glyph form={forms.inThuong} color={letter.color} label="Chữ {letter.lower}" /></div>
</div>
<div class="d">
  <div class="luot" aria-label="Đã đọc {round} trên 2 lượt">{#each [1, 2] as i}<i class:on={round >= i}></i>{/each}</div>
  <div class="thanh">{#if phase === 'doc'}<b></b>{/if}</div>
  <button class="nut" class:sang={ui.nudge} onclick={() => { stopVoice(); play(false) }}><Icon name="again" size={76} /> Làm lại</button>
</div>
<style>
  .c { margin: 20px auto 0; width: 1120px; height: 440px; display: flex; justify-content: center; gap: 60px; align-items: center; }
  .g { width: 390px; height: 390px; }
  .doc { animation: nhip .8s ease-in-out infinite alternate; }
  @keyframes nhip { to { transform: scale(1.03) } }
  .d { display: flex; justify-content: center; align-items: center; gap: 50px; margin-top: 50px; }
  .luot { display: flex; gap: 24px; } i { width: 70px; height: 70px; border-radius: 50%; background: #fbf6ec; border: 8px solid #3a2a55; } i.on { background: var(--c); }
  .thanh { width: 420px; height: 54px; border-radius: 30px; background: #fbf6ec; overflow: hidden; border: 7px solid #3a2a55; }
  b { display: block; height: 100%; background: #e56177; transform-origin: left; animation: dem 3s linear; }
  @keyframes dem { from { transform: scaleX(0) } }
</style>

<script lang="ts">
  import { onMount } from 'svelte'
  import { go, openLetter, ui } from '../lib/app.svelte.ts'
  import { say, sayAll, sfx, voice } from '../lib/audio.svelte.ts'
  import { slide } from '../lib/fx.ts'
  import { lessons, letterOf, letters } from '../lib/content.ts'
  import { currentLesson, isLit, saved, starsOf } from '../lib/progress.svelte.ts'
  import Icon from '../components/Icon.svelte'
  import ParentDoor from '../components/ParentDoor.svelte'
  import Scene from '../components/Scene.svelte'
  import Speech from '../components/Speech.svelte'
  import Star from '../components/Star.svelte'
  import TopBar from '../components/TopBar.svelte'

  const pages = Array.from({ length: Math.ceil(lessons.length / 2) }, (_, i) => lessons.slice(i * 2, i * 2 + 2))
  const now = currentLesson()
  let page = $state(pages.findIndex((p) => p.includes(now)))
  const next = $derived(letters.find((l) => pages[page].some((s) => s.letters.includes(l.id)) && !isLit(l.id))?.id)
  let way = $state(0)
  let greeted = false
  onMount(() => {
    let alive = true
    ui.pose = 'vay-tay'
    if (saved.last || greeted) say('chung/chon-nha')
    else { greeted = true; sayAll([`bai/${now.id}`, 'chung/chon-nha'], () => alive) }
    import('./Lesson.svelte')
    return () => { alive = false }
  })
  function turn(d: number) {
    const p = page + d
    if (p < 0 || p >= pages.length) return
    way = d; page = p; sfx('cham')
    if (!voice.speaking) say('chung/chon-nha')
  }
  let sx = 0, swiped = false
  const down = (e: PointerEvent) => { sx = e.clientX; swiped = false }
  const up = (e: PointerEvent) => { const d = (e.clientX - sx) / ui.scale; if (Math.abs(d) > 160) { swiped = true; turn(d < 0 ? 1 : -1) } }
</script>
<Scene name="vuon" />
<TopBar back={() => go('')}><h1>Chọn nhà chữ</h1></TopBar>
<Speech />
<div class="pho" role="group" aria-label="Các nhà chữ" onpointerdown={down} onpointerup={up}>
  {#key page}
    {#each pages[page] as ls, i}
      <section class="the" class:vao={!way} use:slide={{ dir: way, delay: i * 0.08 }}>
        {#each ls.letters as id}{@const l = letterOf(id)}
          <button class="nha" class:sang={ui.nudge && id === next} class:lit={isLit(id)} style="--c:{l.color}" aria-label="Nhà chữ {l.lower}" onclick={() => { if (!swiped) { sfx('cham'); openLetter(id) } }}>
            <svg viewBox="0 0 300 300" width="300" height="300"><path d="M214 40h34v66h-34z" fill="#C9785A" /><path d="M36 128h228v152q0 10-10 10H46q-10 0-10-10z" fill={isLit(id) ? '#FFF0B3' : '#FBF6EC'} stroke="#3a2a55" stroke-width="7" /><path d="M150 14L10 132q-6 14 12 14h256q18 0 12-14z" fill="var(--c)" stroke="#3a2a55" stroke-width="7" stroke-linejoin="round" />
              <circle cx="150" cy="96" r="24" fill={isLit(id) ? '#FFD447' : '#fff'} stroke="#3a2a55" stroke-width="6" /></svg>
            <span class="chu">{l.upper} {l.lower}</span>
            <span class="sao"><Star on={starsOf(id).some(Boolean)} size={40} />{starsOf(id).filter(Boolean).length}/8</span>
          </button>
        {/each}
      </section>
    {/each}
  {/key}
</div>
<button class="nut mui t" disabled={!page} aria-label="Dãy nhà trước" onclick={() => turn(-1)}><Icon name="left" size={100} /></button>
<div class="cham" aria-hidden="true">{#each pages as _, i}<i class:on={i === page}></i>{/each}</div>
<button class="nut mui p" disabled={page === pages.length - 1} aria-label="Dãy nhà sau" onclick={() => turn(1)}><Icon name="right" size={100} /></button>
<ParentDoor />
<style>
  h1 { font-size: 58px; background: #faeed4; padding: 10px 50px; border-radius: 50px; box-shadow: var(--bong); }
  .pho { position: absolute; left: 480px; right: 40px; top: 170px; height: 680px; display: flex; flex-direction: column; justify-content: space-between; align-items: center; touch-action: none; }
  section { height: 326px; display: flex; justify-content: center; gap: 50px; padding: 14px 50px; background: #fbf6ec99; }
  .nha { position: relative; width: 300px; height: 300px; transition: transform .15s; }
  .nha:active { transform: scale(.95); }
  .lit { filter: drop-shadow(0 0 26px #ffe27a); }
  .chu { position: absolute; inset: 146px 0 auto; text-align: center; font: 700 68px/1.42 Mau; }
  .sao { position: absolute; inset: 242px 0 auto; display: flex; justify-content: center; align-items: center; gap: 8px; font-size: 28px; line-height: 1; }
  .mui { position: absolute; top: 872px; border-radius: 50%; padding: 0; }
  .mui:disabled { opacity: .3; } .t { left: 690px; } .p { left: 1440px; }
  .cham { position: absolute; top: 944px; left: 870px; width: 570px; display: flex; gap: 22px; justify-content: center; }
  i { width: 32px; height: 32px; border-radius: 50%; background: #fbf6ecaa; } i.on { background: #3a2a55; }
</style>

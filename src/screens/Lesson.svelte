<script lang="ts">
  import { untrack } from 'svelte'
  import { go, rest, ui } from '../lib/app.svelte.ts'
  import { slide } from '../lib/fx.ts'
  import { hushMusic, praise, preloadVoice, sayAll, sfx } from '../lib/audio.svelte.ts'
  import { letterOf, letters, loadForms, wordImg } from '../lib/content.ts'
  import { addStar, starsOf, STEPS } from '../lib/progress.svelte.ts'
  import Icon from '../components/Icon.svelte'
  import Scene, { sceneOf } from '../components/Scene.svelte'
  import Speech from '../components/Speech.svelte'
  import Star from '../components/Star.svelte'
  import TopBar from '../components/TopBar.svelte'

  const NAMES = ['Ba dạng chữ', 'Nghe và đọc theo', 'Từ và hình ảnh', 'Cấu tạo nét chữ', 'Tô chữ', 'Nhà máy chữ cái', 'Tìm chữ', 'Đoàn tàu chữ cái']
  const LOAD = [
    () => import('./steps/Forms.svelte'), () => import('./steps/Listen.svelte'), () => import('./steps/Words.svelte'), () => import('./steps/Strokes.svelte'),
    () => import('./steps/Trace.svelte'), () => import('./steps/Factory.svelte'), () => import('./steps/Find.svelte'), () => import('./steps/Train.svelte'),
  ]
  const id = $derived(ui.route.name === 'chu' ? ui.route.id : 'a')
  const step = $derived(ui.route.name === 'chu' ? ui.route.step : 1)
  const letter = $derived(letterOf(id))
  const forms = $derived(loadForms(id))
  const Comp = $derived(LOAD[step - 1]())
  const scene = $derived(sceneOf(step))
  let doneAt = $state(''), finished = $state(false)
  const key = $derived(`${id}/${step}`)
  const done = $derived(doneAt === key)

  $effect(() => {
    key; finished = false
    const quietStep = step === 2
    untrack(() => hushMusic(quietStep))
    // tải trước bước kế tiếp
    const l = letter, s = step
    const t = setTimeout(() => {
      LOAD[s % STEPS]()
      if (s === 1) preloadVoice([`${l.id}/am`, 'chung/doc-nao', 'chung/nghe-doc'])
      if (s === 2) { l.words.forEach((w) => { new Image().src = wordImg(w) }); preloadVoice(l.words.map((w) => `tu/${w}`)) }
    }, 1200)
    return () => clearTimeout(t)
  })
  async function finish() {
    if (doneAt === key) return
    doneAt = key; addStar(id, step); ui.pose = 'vui-mung'; sfx('khen'); confetti(); praise()
  }
  async function confetti() {
    const { default: fire } = await import('canvas-confetti')
    fire({ particleCount: 90, spread: 80, origin: { x: 0.6, y: 0.7 }, disableForReducedMotion: true })
  }
  function next() {
    sfx('cham')
    if (step < STEPS) go(`chu/${id}/${step + 1}`)
    else { finished = true; ui.pose = 'vui-mung'; sayAll([`${id}/ket-thuc`, ...tired()], () => finished); if (starsOf(id).every(Boolean) && starsOf(id).length) confetti() }
  }
  function tired() {
    if (Date.now() - rest.since < 20 * 60_000) return []
    rest.since = Date.now(); return ['chung/nghi-tay']
  }
  const nextLetter = $derived(letters[letters.indexOf(letter) + 1])
</script>
<Scene name={scene} />
<TopBar back={() => (step > 1 && !finished ? go(`chu/${id}/${step - 1}`) : go('nha'))}>
  <nav aria-label="Các bước">
    {#each NAMES as n, i}<button class:now={i + 1 === step} aria-label="Bước {i + 1}: {n}" aria-current={i + 1 === step ? 'step' : undefined} onclick={() => go(`chu/${id}/${i + 1}`)}><Star on={starsOf(id)[i]} size={72} /></button>{/each}
  </nav>
</TopBar>
<h1 class="sr">Chữ {letter.lower}. {finished ? 'Hoàn thành' : NAMES[step - 1]}</h1>
<Speech />
{#if finished}
  <div class="het vao">
    <svg viewBox="0 0 300 300" width="560"><circle cx="150" cy="170" r="148" fill="#FFE58A" opacity=".55" /><path d="M36 128h228v152q0 10-10 10H46q-10 0-10-10z" fill="#FFF0B3" stroke="#3a2a55" stroke-width="7" /><path d="M150 14L10 132q-6 14 12 14h256q18 0 12-14z" fill={letter.color} stroke="#3a2a55" stroke-width="7" stroke-linejoin="round" /><circle cx="150" cy="96" r="24" fill="#FFD447" stroke="#3a2a55" stroke-width="6" /></svg>
    <span>{letter.upper} {letter.lower}</span>
    <div class="hang">{#each Array(STEPS) as _, i}<Star on={starsOf(id)[i]} size={76} />{/each}</div>
  </div>
  <div class="chan"><button class="nut" onclick={() => go('nha')}><Icon name="home" size={76} /> Chọn nhà khác</button>
    {#if nextLetter}<button class="nut chinh" onclick={() => go(`chu/${nextLetter.id}/1`)}>Chữ {nextLetter.lower} <Icon name="right" size={76} /></button>{/if}</div>
{:else}
  <main style="--c:{letter.color}">
    {#await Promise.all([Comp, forms]) then [{ default: Step }, f]}
      {#key key}<div class="buoc" use:slide><Step {letter} forms={f} done={finish} /></div>{/key}
    {:catch}<p class="the loi">Không tải được bài này. Bạn kiểm tra mạng rồi mở lại nhé.</p>{/await}
  </main>
  <button class="nut tiep" class:chinh={done} class:sang={done} onclick={next}>{done ? 'Tiếp tục' : 'Bỏ qua'} <Icon name="right" size={72} /></button>
{/if}
<style>
  nav { display: flex; gap: 6px; padding: 8px 26px; background: #fbf6eccc; border-radius: 60px; }
  nav button { width: 100px; height: 94px; display: grid; place-items: center; border-radius: 50%; }
  .now { background: #8e73c755; box-shadow: 0 0 0 6px #8e73c7; }
  main { position: absolute; left: 480px; top: 150px; width: 1400px; height: 710px; }
  .buoc { position: absolute; inset: 0; }
  .tiep { position: absolute; right: 40px; top: 878px; min-width: 350px; }
  .loi { padding: 60px; margin: 100px; }
  .het { position: absolute; left: 480px; width: 1400px; top: 150px; display: grid; justify-items: center; }
  .het span { position: absolute; top: 275px; font: 700 180px/1.15 Mau; }
  .hang { display: flex; gap: 12px; margin-top: 24px; background: #fbf6eccc; border-radius: 60px; padding: 10px 40px; }
  .chan { position: absolute; left: 480px; width: 1400px; top: 878px; display: flex; justify-content: center; gap: 50px; }
</style>

<script lang="ts">
  import { onMount } from 'svelte'
  import { startRouter, ui } from './lib/app.svelte.ts'
  import { say, sayAll, voice } from './lib/audio.svelte.ts'
  import Mascot from './components/Mascot.svelte'
  import Cover from './screens/Cover.svelte'

  // Hiệu ứng GSAP tải sau, không làm chậm trang bìa
  let Curtain = $state<typeof import('./components/Curtain.svelte').default>()
  let portrait = $state(false)
  let idle = 0
  function fit() {
    const w = innerWidth, h = innerHeight
    ui.scale = Math.min(w / 1920, h / 1080); portrait = h > w
    if (portrait && ui.started) say('chung/xoay-may', false)
  }
  // 8 giây không chạm (tính từ lúc giọng đọc dứt) thì chỉ chỗ cần chạm và đọc lại lời dẫn
  function rest() { clearTimeout(idle); idle = window.setTimeout(nudge, 8000) }
  function touch() { ui.nudge = false; rest() }
  async function nudge() {
    if (!ui.started || portrait || document.hidden || !['nha', 'chu'].includes(ui.route.name)) return rest()
    if (!voice.speaking) {
      ui.nudge = true
      const at = location.hash
      await sayAll(voice.key === 'chung/cho-sang' ? [voice.key] : [voice.key, 'chung/cho-sang'].filter(Boolean), () => ui.nudge && location.hash === at, 1000)
    }
    rest()
  }
  onMount(() => {
    fit(); startRouter(); rest()
    import('./components/Curtain.svelte').then((m) => (Curtain = m.default), () => {})
    addEventListener('resize', fit); addEventListener('pointerdown', touch, true); addEventListener('keydown', touch, true)
    addEventListener('contextmenu', (e) => e.preventDefault())
  })
  const lazy = {
    nha: () => import('./screens/Houses.svelte'), chu: () => import('./screens/Lesson.svelte'),
    'phu-huynh': () => import('./screens/Parents.svelte'),
  }
</script>

<div class="stage" style="transform:translate(-50%,-50%) scale({ui.scale});--s:{ui.scale}">
  {#if ui.route.name === 'bia'}
    <Cover />
  {:else if ui.route.name === 'duyet'}
    {#if import.meta.env.DEV}{#await import('./screens/Review.svelte') then { default: C }}<C />{/await}{/if}
  {:else}
    {#await lazy[ui.route.name]() then { default: C }}<C />{/await}
  {/if}
</div>
{#if Curtain}<Curtain />{/if}
{#if portrait}
  <button class="xoay" onclick={() => ui.started && say('chung/xoay-may', false)}>
    <div class="m"><Mascot pose="chi-tay" /></div>
    <svg viewBox="0 0 200 120" width="50%"><rect x="70" y="10" width="54" height="96" rx="10" fill="none" stroke="#3a2a55" stroke-width="6" opacity=".35" /><rect x="50" y="34" width="96" height="54" rx="10" fill="#FBF6EC" stroke="#3a2a55" stroke-width="6" /><path d="M152 20q22 10 20 36m-12-10l12 12 10-14" fill="none" stroke="#E56177" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" /></svg>
    Con xoay ngang máy nhé!
  </button>
{/if}

<style>
  .stage { position: fixed; left: 50%; top: 50%; width: 1920px; height: 1080px; }
  .xoay { position: fixed; inset: 0; z-index: 99; width: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4vh; background: var(--troi); font-size: 6vw; }
  .m { width: 44vw; }
</style>

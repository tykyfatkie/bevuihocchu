<script lang="ts">
  import { go } from '../lib/app.svelte.ts'
  import { toggleMusic, toggleMute } from '../lib/audio.svelte.ts'
  import { saved } from '../lib/progress.svelte.ts'
  import Icon from './Icon.svelte'
  let { back, children }: { back?: () => void; children?: import('svelte').Snippet } = $props()
</script>
<header>
  <div><button class="nut nho" aria-label="Trang chủ" onclick={() => go('')}><Icon name="home" /></button>
    {#if back}<button class="nut nho" aria-label="Quay lại" onclick={back}><Icon name="left" /></button>{/if}</div>
  {@render children?.()}
  <div><button class="nut nho" aria-label={saved.music ? 'Tắt nhạc' : 'Bật nhạc'} onclick={toggleMusic}><Icon name={saved.music ? 'music' : 'nomusic'} /></button>
    <button class="nut nho" aria-label={saved.mute ? 'Bật tiếng' : 'Tắt tiếng'} onclick={toggleMute}><Icon name={saved.mute ? 'mute' : 'volume'} /></button></div>
</header>
<style>
  header { position: absolute; inset: 18px 28px auto; height: 110px; display: flex; justify-content: space-between; align-items: center; z-index: 10; }
  div { display: flex; gap: 20px; }
</style>

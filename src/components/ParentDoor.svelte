<script lang="ts">
  import { go } from '../lib/app.svelte.ts'
  import Icon from './Icon.svelte'
  let holding = $state(false), t = 0
  const down = () => { holding = true; clearTimeout(t); t = window.setTimeout(() => { holding = false; go('phu-huynh') }, 3000) }
  const up = () => { holding = false; clearTimeout(t) }
</script>
<button class="nut nho" class:holding aria-label="Dành cho phụ huynh, nhấn giữ 3 giây"
  onpointerdown={down} onpointerup={up} onpointerleave={up} onpointercancel={up}
  onkeydown={(e) => { if (!e.repeat && (e.key === 'Enter' || e.key === ' ')) down() }} onkeyup={up}>
  <Icon name="parent" size={56} /><span>Phụ huynh<br />giữ 3 giây</span></button>
<style>
  button { position: absolute; right: 36px; bottom: 72px; z-index: 5; }
  span { position: absolute; top: 108px; font-size: 21px; line-height: 1.1; white-space: nowrap; background: #fbf6ecdd; border-radius: 12px; padding: 3px 10px; }
  button::after { content: ''; position: absolute; inset: -10px; border-radius: 50%; border: 10px solid #e56177; transform: scale(.7); opacity: 0; }
  .holding::after { opacity: 1; transform: scale(1.12); transition: transform 3s linear; }
</style>

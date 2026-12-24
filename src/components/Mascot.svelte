<script lang="ts">
  import type { Pose } from '../lib/app.svelte.ts'
  let { pose, talking = false }: { pose: Pose; talking?: boolean } = $props()
</script>
<!-- Mỗi tư thế là public/img/mascot/<tư thế>.webp, tạo từ PNG bằng scripts/mascot.mjs -->
<img class={pose} class:talking src="{import.meta.env.BASE_URL}img/mascot/{pose}.webp" alt="Thỏ Bông" />
<style>
  img { width: 100%; height: 100%; object-fit: contain; object-position: bottom; transform-origin: 50% 100%; animation: tho 3s ease-in-out infinite; filter: drop-shadow(0 10px 8px #3a2a5530); }
  .talking { animation: noi .5s ease-in-out infinite alternate; }
  .vay-tay:not(.talking) { animation: lac 1.6s ease-in-out infinite alternate; }
  .vui-mung, .vui-mung.talking { animation: nhay .5s ease-out infinite alternate; }
  @keyframes tho { 50% { transform: scaleY(1.018) } }
  @keyframes noi { from { transform: rotate(-1.2deg) } to { transform: rotate(1.2deg) scaleY(1.02) } }
  @keyframes lac { from { transform: rotate(-2.5deg) } to { transform: rotate(2.5deg) } }
  @keyframes nhay { to { transform: translateY(-26px) } }
  @media (prefers-reduced-motion: reduce) { img { animation: none !important } }
</style>

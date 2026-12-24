<script lang="ts">
  import { go, ui } from '../lib/app.svelte.ts'
  import { sfx, startMusic } from '../lib/audio.svelte.ts'
  import { letterOf } from '../lib/content.ts'
  import { currentLesson } from '../lib/progress.svelte.ts'
  import Icon from '../components/Icon.svelte'
  import Mascot from '../components/Mascot.svelte'
  import ParentDoor from '../components/ParentDoor.svelte'
  import Scene from '../components/Scene.svelte'

  const ls = $derived(currentLesson().letters.map(letterOf))
  function start() { ui.started = true; sfx('khen'); startMusic(); go('nha') }
</script>
<Scene name="vuon" />
<h1 class="the">Bé vui<br /><b>khám phá chữ cái</b></h1>
<div class="chu">
  {#each ls as l, i}<div class="the vao" style="--c:{l.color};animation-delay:{i * 0.12}s;rotate:{(i % 2 ? 1 : -1) * 3}deg"><span>{l.upper}</span><span>{l.lower}</span></div>{/each}
</div>
<div class="tho trang-tri"><Mascot pose="vay-tay" /></div>
<button class="nut bd sang" onclick={start}><Icon name="play" size={84} fill /> Bắt đầu</button>
<ParentDoor />
<style>
  h1 { position: absolute; left: 610px; top: 90px; width: 1090px; padding: 40px 30px 44px; text-align: center; font-size: 84px; line-height: 1.22; font-weight: 600; background: #faeed4; }
  h1 b { font-weight: 600; color: #b8384f; font-size: 104px; white-space: nowrap; }
  .chu { position: absolute; left: 610px; width: 1090px; top: 440px; display: flex; justify-content: center; gap: 50px; }
  .chu div { width: 320px; height: 260px; display: flex; justify-content: center; align-items: center; gap: 22px; font: 700 170px/1.5 Mau; color: var(--c); -webkit-text-stroke: 4px #3a2a55; }
  .tho { position: absolute; left: 90px; top: 260px; width: 520px; height: 730px; }
  .bd { position: absolute; left: 905px; top: 770px; width: 500px; min-height: 220px; font-size: 72px; background: #e56177; color: #3a2a55; border-radius: 110px; }
</style>

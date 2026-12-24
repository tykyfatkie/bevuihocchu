<script lang="ts">
  import { ui } from '../lib/app.svelte.ts'
  import { replay, voice } from '../lib/audio.svelte.ts'
  import { partsOf } from '../lib/content.ts'
  import Icon from './Icon.svelte'
  import Mascot from './Mascot.svelte'
</script>
<!-- Bong bóng nằm hẳn phía trên tai thỏ, không che mascot -->
<div class="b"><p data-testid="loi">{#each voice.key ? partsOf(voice.key) : [] as p}{#if p.color}<b style:color={p.color}>{p.t}</b>{:else}{p.t}{/if}{/each}</p></div>
<div class="tho trang-tri"><Mascot pose={ui.nudge ? 'chi-tay' : ui.pose} talking={voice.speaking} /></div>
<button class="nut loa" onclick={replay} aria-label="Nghe lại"><Icon name="volume" size={92} /></button>
<style>
  .b { position: absolute; left: 36px; top: 150px; width: 410px; height: 316px; padding: 24px 28px; display: grid; place-items: center; text-align: center; background: var(--giay); border-radius: 44px; box-shadow: var(--bong); font-size: 37px; line-height: 1.32; }
  .b::after { content: ''; position: absolute; left: 120px; bottom: -34px; border: 20px solid transparent; border-top-color: var(--giay); border-bottom: 0; border-top-width: 36px; }
  b { font-size: 1.35em; line-height: 1; white-space: nowrap; }
  .tho { position: absolute; left: 14px; top: 506px; width: 320px; height: 448px; }
  .loa { position: absolute; left: 270px; top: 880px; border-radius: 50%; padding: 0; }
</style>

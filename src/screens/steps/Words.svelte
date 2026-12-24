<script lang="ts">
  import { onMount } from 'svelte'
  import { ui } from '../../lib/app.svelte.ts'
  import { say } from '../../lib/audio.svelte.ts'
  import { stripTone, wordImg, words } from '../../lib/content.ts'
  import type { StepProps } from './props.ts'
  let { letter, done }: StepProps = $props()
  let open = $state<string[]>([])
  onMount(() => { ui.pose = 'dang-noi'; say('chung/cham-hinh') })
  async function tap(w: string) {
    if (!open.includes(w)) open.push(w)
    const all = open.length === letter.words.length
    if ((await say(`tu/${w}`)) && all) done()
  }
</script>
<div class="g">
  {#each letter.words as w, i}
    <button class="the vao" class:sang={ui.nudge && !open.includes(w)} class:on={open.includes(w)} style="animation-delay:{i * .08}s" aria-label={words[w].text} onclick={() => tap(w)}>
      <img src={wordImg(w)} alt="" width="230" height="230" />
      <span>{#if open.includes(w)}{#each [...words[w].text] as ch}<b class:k={stripTone(ch) === letter.lower}>{ch}</b>{/each}{:else}<i>• • •</i>{/if}</span>
    </button>
  {/each}
</div>
<style>
  .g { display: grid; grid-template-columns: 1fr 1fr; gap: 36px 44px; height: 100%; padding: 20px 60px 0; }
  button { height: 326px; display: flex; flex-direction: column; align-items: center; justify-content: center; border: 9px solid transparent; }
  .on { border-color: var(--c); }
  span { height: 78px; font: 700 62px/78px Mau; white-space: pre; } b { font-weight: 700; } .k { color: #c22f49; } i { opacity: .35; font-style: normal; }
</style>

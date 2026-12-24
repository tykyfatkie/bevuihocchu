<script lang="ts">
  import { onMount } from 'svelte'
  import { ui } from '../../lib/app.svelte.ts'
  import { say, sayAll, sfx } from '../../lib/audio.svelte.ts'
  import { lessonOf, letterOf, trainItems, wordImg, words } from '../../lib/content.ts'
  import { makeDnd } from '../../lib/dnd.svelte.ts'
  import type { StepProps } from './props.ts'
  let { letter, done }: StepProps = $props()
  const lesson = lessonOf(letter.id), items = trainItems(lesson), W = lesson.letters.length === 3 ? 330 : 470
  let on = $state<Record<string, string>>({}), leaving = $state(false)
  const wagonOf = (w: string) => items.find((i) => i.word === w)!.wagon
  const dnd = makeDnd({
    fits: (w, wagon) => wagonOf(w) === wagon,
    onpick: (w) => say(`tu/${w}`, false),
    onmiss: () => { ui.pose = 'nghi-ngoi'; say('chung/thu-lai') },
    onfit(w, wagon) {
      on[w] = wagon; ui.pose = 'dang-noi'
      if (Object.keys(on).length < items.length) { say('chung/dung-roi'); return }
      leaving = true; sfx('tau'); done()
    },
  })
  const { piece, slot, s } = dnd
  onMount(() => { let live = true; ui.pose = 'dang-noi'; sayAll(['chung/len-tau', 'chung/toa-nao'], () => live); return () => { live = false } })
</script>
<div class="hinh">
  {#each items as { word } (word)}
    {#if !on[word]}<button class="the vao" class:chon={s.picked === word} class:rung={s.shake === word} class:sang={ui.nudge && !s.picked} style={dnd.style(word)} aria-label={words[word].text} data-tu={word} use:piece={word}><img src={wordImg(word)} alt="" width="170" height="170" /></button>
    {:else}<div class="o"></div>{/if}
  {/each}
</div>
<div class="ray" aria-hidden="true"></div>
<div class="tau" class:leaving>
  <svg viewBox="0 0 300 330" width="300" height="330" aria-hidden="true"><path d="M60 60h44v80H60z" fill="#3a2a55" /><path d="M50 40h64l-8 28H58z" fill="#E56177" stroke="#3a2a55" stroke-width="7" /><path d="M20 140h170v110H20z" fill="#E56177" stroke="#3a2a55" stroke-width="8" /><path d="M176 70h104v180H176z" fill="#4E97C2" stroke="#3a2a55" stroke-width="8" /><path d="M164 50h128v26H164z" fill="#FFD447" stroke="#3a2a55" stroke-width="7" /><path d="M200 100h58v56h-58z" fill="#FBF6EC" stroke="#3a2a55" stroke-width="6" /><circle cx="26" cy="180" r="18" fill="#FFD447" stroke="#3a2a55" stroke-width="6" />{#each [70, 150, 232] as x}<circle cx={x} cy="270" r="40" fill="#FFC67E" stroke="#3a2a55" stroke-width="9" /><circle cx={x} cy="270" r="10" fill="#3a2a55" />{/each}</svg>
  {#each lesson.letters as id}{@const l = letterOf(id)}
    <button class="toa" class:sang={(s.hint && s.picked && wagonOf(s.picked) === id) || (ui.nudge && !!s.picked)} style="--c:{l.color};width:{W}px" aria-label="Toa chữ {l.lower}" data-toa={id} use:slot={id} onclick={() => { if (!s.picked) say(`${id}/am`, false) }}>
      <span class="khach">{#each items as { word }}{#if on[word] === id}<img class="vao" src={wordImg(word)} alt="" width="128" height="128" />{/if}{/each}</span>
      <b>{l.upper} {l.lower}</b><i></i><i class="s"></i>
    </button>
  {/each}
</div>
<style>
  .hinh { display: flex; justify-content: center; gap: 24px; height: 236px; padding-top: 26px; }
  .hinh button, .o { width: 200px; height: 200px; display: grid; place-items: center; transition: transform .25s; }
  .chon { box-shadow: 0 0 0 10px #e56177, var(--bong); transform: translateY(12px); }
  .tau { position: absolute; left: 20px; top: 386px; display: flex; gap: 18px; align-items: end; transition: transform 3.2s cubic-bezier(.5, 0, .9, .5); }
  .ray { position: absolute; left: -2000px; right: -2000px; top: 694px; height: 22px; background: #8a8796; border: solid #3a2a55; border-width: 5px 0; }
  @media (min-aspect-ratio: 17/10) { .ray { display: none; } }
  .leaving { transform: translateX(-2400px); }
  .toa { position: relative; height: 330px; }
  .toa b { position: absolute; inset: 124px 0 62px; display: grid; place-items: center; background: var(--c); border: 9px solid #3a2a55; border-radius: 26px; font: 700 74px/1 Mau; padding-bottom: 22px; }
  .khach { position: absolute; inset: 0 10px auto; height: 140px; display: flex; justify-content: center; }
  i { position: absolute; bottom: 14px; left: 60px; width: 88px; height: 88px; border-radius: 50%; background: radial-gradient(#3a2a55 14%, #ffc67e 16%); border: 9px solid #3a2a55; } .s { left: auto; right: 60px; }
</style>

<script lang="ts">
  // Chỉ có khi chạy npm run dev: mở #/duyet để giáo viên xem nét, hình và nghe từng câu.
  import { say } from '../lib/audio.svelte.ts'
  import { allAudioKeys, FORMS, letters, loadForms, STROKE_COLORS as C, textOf, wordImg, words } from '../lib/content.ts'
  import { labelSpots } from '../lib/tracer.ts'
  let id = $state(letters[0].id)
  const l = $derived(letters.find((x) => x.id === id)!)
  const common = allAudioKeys().filter((k) => /^(net|chung|bai)\//.test(k))
</script>
<div class="r">
  <nav>{#each letters as x}<button class:on={x.id === id} onclick={() => (id = x.id)}>{x.lower}</button>{/each}</nav>
  <h1>Chữ {l.upper} {l.lower}, đọc là “{l.sound}”</h1>
  {#await loadForms(id) then f}<div class="h">{#each FORMS as x}{@const g = f[x.id]}{@const s = labelSpots(g.strokes, g.w)}
    <figure><svg viewBox="0 0 1000 1000" width="400"><path d={g.o} fill="#f0dcb8" />{#each g.strokes as t, i}<path d={t.d} fill="none" stroke={C[i % 4]} stroke-width="16" /><text x={s[i].x} y={s[i].y + 25} text-anchor="middle" font-size="70" fill={C[i % 4]}>{i + 1}</text>{/each}</svg>
      <figcaption>{x.label}: {g.strokes.map((t) => t.names.map((n) => textOf(`net/${n}`).replace('Nét ', '')).join(' + ')).join(', ')}</figcaption></figure>{/each}</div>{/await}
  <div class="h">{#each l.words as w}<button onclick={() => say(`tu/${w}`)}><img src={wordImg(w)} alt="" width="150" />{words[w].text}</button>{/each}</div>
  <ul>{#each allAudioKeys().filter((k) => k.startsWith(`${id}/`)) as k}<li><button onclick={() => say(k)}>▶ {k}: {textOf(k)}</button></li>{/each}</ul>
  <h2>Câu dùng chung</h2><ul>{#each common as k}<li><button onclick={() => say(k)}>▶ {k}: {textOf(k)}</button></li>{/each}</ul>
</div>
<style>
  .r { height: 100%; overflow: auto; background: #fff; padding: 30px; font-size: 28px; } nav { display: flex; flex-wrap: wrap; gap: 6px; } nav button { padding: 6px 16px; background: #eee; font: 700 34px Mau; } nav .on { background: #ffd447; }
  .h { display: flex; gap: 30px; margin: 16px 0; } figure { width: 420px; } ul { columns: 2; list-style: none; padding: 0; } li button { text-align: left; } h1 { font-size: 44px; }
</style>

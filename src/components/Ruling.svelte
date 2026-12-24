<script lang="ts">
  import type { Form } from '../lib/content.ts'
  /** Dòng kẻ ô li, đặt trong svg khung 1000 × 1000. `pad`: phần kéo dài hai bên cho chạm mép thẻ. */
  let { form, pad = 26 }: { form: Form; pad?: number } = $props()
  const rows = $derived.by(() => {
    const { chan, li } = form, ys: number[] = []
    // chừa 40 đơn vị trên dưới để dòng kẻ không lòi ra góc bo của thẻ
    for (let i = -Math.floor((960 - chan) / li); chan - i * li >= 40; i++) ys.push(chan - i * li)
    return ys
  })
</script>
<g>{#each rows as y}<line x1={-pad} x2={1000 + pad} y1={y} y2={y} class={{ chan: y === form.chan }} />{/each}</g>
<style>
  g { pointer-events: none; }
  line { stroke: #a9d3ee; stroke-width: 6; }
  .chan { stroke: #5b9fd0; stroke-width: 11; }
</style>

<script lang="ts">
  import type { Form } from '../lib/content.ts'
  let { form, color = '#3a2a55', label = '', ruled = false }: { form: Form; color?: string; label?: string; ruled?: boolean } = $props()
  /** Dòng kẻ ô li phủ hết khung, tính từ dòng dưới chân chữ */
  const rows = $derived.by(() => {
    const { chan, li } = form, ys: number[] = []
    for (let i = -Math.floor((1000 - chan) / li); chan - i * li >= 0; i++) ys.push(chan - i * li)
    return ys
  })
</script>
<svg viewBox="0 0 1000 1000" width="100%" height="100%" role="img" aria-label={label} class:ruled>{#if ruled}{#each rows as y}<line x1="-26" x2="1026" y1={y} y2={y} class:chan={y === form.chan} />{/each}{/if}<path d={form.o} fill={color} stroke="#3a2a55" stroke-width="14" paint-order="stroke" stroke-linejoin="round" /></svg>
<style>
  .ruled { overflow: visible; }
  line { stroke: #a9d3ee; stroke-width: 6; }
  .chan { stroke: #5b9fd0; stroke-width: 11; }
</style>

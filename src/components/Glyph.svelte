<script lang="ts">
  import type { Form } from '../lib/content.ts'
  import Ruling from './Ruling.svelte'
  let { form, color = '#3a2a55', label = '', ruled = false }: { form: Form; color?: string; label?: string; ruled?: boolean } = $props()
</script>
<svg viewBox="0 0 1000 1000" width="100%" height="100%" role="img" aria-label={label} class={{ ruled }}>{#if ruled}<Ruling {form} />{/if}<path d={form.o} fill={color} stroke="#3a2a55" stroke-width="14" paint-order="stroke" stroke-linejoin="round" /></svg>
<style>
  .ruled { overflow: visible; }
</style>

<script lang="ts">
  import type { Form } from '../lib/content.ts'
  let { form, color = '#3a2a55', label = '' }: { form: Form; color?: string; label?: string } = $props()
</script>
<svg viewBox="0 0 1000 1000" width="100%" height="100%" role="img" aria-label={label}><path d={form.o} fill={color} stroke="#3a2a55" stroke-width="14" paint-order="stroke" stroke-linejoin="round" /></svg>

<script lang="ts">
  let { on = false, size = 60 }: { on?: boolean; size?: number } = $props()
</script>
<svg width={size} height={size} viewBox="0 0 100 100" aria-hidden="true"><path d="M50 8l12 27 30 3-22 20 6 30-26-15-26 15 6-30L8 38l30-3z" fill={on ? '#FFC93C' : '#fbf6ec'} stroke={on ? '#D98A00' : '#3a2a5544'} stroke-width="6" stroke-linejoin="round" /></svg>

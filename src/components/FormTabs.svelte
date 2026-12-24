<script lang="ts">
  import { FORMS, type FormId, type Forms } from '../lib/content.ts'
  import Glyph from './Glyph.svelte'
  import Star from './Star.svelte'
  let { forms, value, finished, pick }: { forms: Forms; value: FormId; finished: string[]; pick: (f: FormId) => void } = $props()
</script>
<div class="t">{#each FORMS as f}<button class="the" class:on={value === f.id} aria-label={f.label} aria-pressed={value === f.id} onclick={() => pick(f.id)}><div><Glyph form={forms[f.id]} /></div><span>{f.label}</span>{#if finished.includes(f.id)}<em><Star on size={60} /></em>{/if}</button>{/each}</div>
<style>
  .t { display: flex; flex-direction: column; gap: 32px; }
  button { width: 210px; height: 206px; border: 8px solid transparent; font-size: 28px; line-height: 1.1; display: grid; justify-items: center; align-content: center; }
  button::before { display: none; } div:not(.t) { width: 140px; height: 140px; } .on { border-color: #8e73c7; } em { position: absolute; right: -14px; top: -14px; }
</style>

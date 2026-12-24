<script lang="ts" module>
  export const SCENES = ['vuon', 'nha-may', 'rung', 'ga'] as const
  export type SceneName = (typeof SCENES)[number]
  export const sceneOf = (step: number): SceneName => (step === 6 ? 'nha-may' : step === 7 ? 'rung' : step === 8 ? 'ga' : 'vuon')
  export const sceneUrl = (n: SceneName) => `${import.meta.env.BASE_URL}img/scene/${n}.webp`
</script>
<script lang="ts">
  let { name }: { name: SceneName } = $props()
</script>
<!-- Ảnh nền tạo từ PNG bằng scripts/scenes.mjs; phủ kín cả phần ngoài khung 16:9 -->
<img src={sceneUrl(name)} alt="" />
<style>
  img { position: absolute; left: 50%; top: 50%; width: calc(100vw / var(--s)); height: calc(100vh / var(--s)); transform: translate(-50%, -50%); object-fit: cover; }
</style>

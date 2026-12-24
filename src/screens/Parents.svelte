<script lang="ts">
  import { go } from '../lib/app.svelte.ts'
  import { toggleMusic, toggleMute } from '../lib/audio.svelte.ts'
  import { isLit, resetProgress, saved } from '../lib/progress.svelte.ts'
  import { letters } from '../lib/content.ts'
  import Icon from '../components/Icon.svelte'
  import Scene from '../components/Scene.svelte'
  let ask = $state(false), cleared = $state(false)
  const base = import.meta.env.BASE_URL
</script>
<Scene name="vuon" />
<article class="the">
  <button class="nut nho" aria-label="Quay lại" onclick={() => go('')}><Icon name="left" /></button>
  <h1>Dành cho phụ huynh</h1>
  <div class="cot">
    <section>
      <h2>Cài đặt</h2>
      <button class="d" onclick={toggleMusic}><Icon name={saved.music ? 'music' : 'nomusic'} size={40} /> Nhạc nền: {saved.music ? 'bật' : 'tắt'}</button>
      <button class="d" onclick={toggleMute}><Icon name={saved.mute ? 'mute' : 'volume'} size={40} /> Âm thanh: {saved.mute ? 'tắt' : 'bật'}</button>
      <h2>Tiến độ</h2>
      <p>Bé đã xong {letters.filter((l) => isLit(l.id)).length} trên {letters.length} chữ. Tiến độ chỉ lưu trên máy này.</p>
      {#if ask}<p>Xóa hết sao của bé? Không lấy lại được.</p>
        <button class="d do" onclick={() => { resetProgress(); ask = false; cleared = true }}>Xóa tiến độ</button><button class="d" onclick={() => (ask = false)}>Giữ lại</button>
      {:else}<button class="d" onclick={() => { ask = true; cleared = false }}>Học lại từ đầu</button>{#if cleared}<p role="status">Đã xóa tiến độ.</p>{/if}{/if}
    </section>
    <section>
      <h2>Về trang này</h2>
      <p>Không có tài khoản, quảng cáo hay thu âm. Trang không gửi dữ liệu của bé đi đâu.</p>
      <p>Giọng đọc và hình thỏ Bông là bản tạm. Từ vựng và thứ tự nét đang chờ giáo viên duyệt.</p>
      <h2>Nguồn</h2>
      <p>Hình từ vựng: Fluent Emoji của Microsoft (MIT). Font: Mali, Andika và Playwrite VN (OFL), đã rút gọn; chữ I và ê có chỉnh dáng. Thư viện: Svelte, Howler, canvas-confetti, Lucide.</p>
      <p><a href="{base}licenses/index.txt" target="_blank" rel="noopener">Xem các giấy phép</a></p>
    </section>
  </div>
</article>
<style>
  article { position: absolute; inset: 60px 120px; padding: 40px 70px; font-size: 32px; } article > button { position: absolute; left: 40px; top: 34px; }
  h1 { text-align: center; font-size: 56px; margin-bottom: 24px; } h2 { font-size: 38px; margin: 22px 0 10px; }
  .cot { display: grid; grid-template-columns: 1fr 1.2fr; gap: 80px; } p { margin-bottom: 16px; }
  .d { display: flex; align-items: center; gap: 18px; width: 100%; padding: 16px 28px; margin-bottom: 14px; border-radius: 24px; background: #faeed4; border: 4px solid #3a2a5533; } .do { background: #e56177; }
</style>

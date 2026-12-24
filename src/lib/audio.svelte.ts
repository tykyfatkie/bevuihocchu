import { Howl, Howler } from 'howler'
import { audioUrl, textOf } from './content.ts'
import { save, saved } from './progress.svelte.ts'

/** Câu đang hiện trên bong bóng; nút Nghe lại luôn phát đúng câu này. */
export const voice = $state({ key: '', text: '', speaking: false })
const base = `${import.meta.env.BASE_URL}audio/`
const cache = new Map<string, Howl>()
let current: { howl: Howl; done: (ok: boolean) => void } | null = null
const waiters = new Set<() => void>()
const log = (type: 'play' | 'stop' | 'end', key: string) =>
  window.dispatchEvent(new CustomEvent('bvhc:voice', { detail: { type, key } }))

function voiceHowl(key: string) {
  let h = cache.get(key)
  if (!h) {
    h = new Howl({ src: [audioUrl(key)] })
    cache.set(key, h)
    if (cache.size > 80) { const [k, old] = cache.entries().next().value!; if (old !== current?.howl) { old.unload(); cache.delete(k) } }
  }
  return h
}
export const preloadVoice = (keys: string[]) => keys.forEach(voiceHowl)

export function stopVoice() { current?.done(false) }

/** Phát một câu, dừng ngay câu cũ. Trả về false nếu bị câu khác hoặc việc đổi màn hình ngắt. */
export function say(key: string, show = true): Promise<boolean> {
  stopVoice()
  const h = voiceHowl(key), text = textOf(key)
  if (show) { voice.key = key; voice.text = text }
  voice.speaking = true; duck(); log('play', key)
  return new Promise((resolve) => {
    let timer = 0
    const me = {
      howl: h,
      done(ok: boolean) {
        if (current !== me) return
        current = null; clearTimeout(timer)
        h.off('end', end); h.off('loaderror', lost); h.off('playerror', lost); h.stop()
        voice.speaking = false; duck(); log(ok ? 'end' : 'stop', key); resolve(ok)
        queueMicrotask(() => { if (!current) { waiters.forEach((f) => f()); waiters.clear() } })
      },
    }
    const end = () => me.done(true)
    // Thiếu tệp hoặc trình duyệt không phát được: vẫn hiện chữ đủ lâu rồi đi tiếp.
    const lost = () => { clearTimeout(timer); timer = window.setTimeout(end, 700 + text.length * 60) }
    current = me
    h.on('end', end); h.on('loaderror', lost); h.on('playerror', lost)
    if (h.state() === 'unloaded') { h.load() }
    h.play()
    timer = window.setTimeout(end, 9000)
  })
}
export const quiet = () => new Promise<void>((r) => (current ? waiters.add(r) : r()))
/** Đọc lần lượt; nếu bé bấm Nghe lại giữa chừng thì chờ im rồi đi tiếp. `gap`: số mili giây nghỉ giữa hai câu. */
export async function sayAll(keys: string[], alive: () => boolean, gap = 0) {
  for (const [i, k] of keys.entries()) {
    if (gap && i) { await new Promise((r) => setTimeout(r, gap)); await quiet() }
    if (!alive()) return false
    if (!(await say(k))) await quiet()
  }
  return alive()
}
export const replay = () => (voice.key ? say(voice.key) : Promise.resolve(false))

const PRAISE = ['dung-roi', 'gioi-qua', 'tuyet-voi', 'lam-tot']
export const praise = () => say(`chung/${PRAISE[Math.floor(Math.random() * PRAISE.length)]}`)

type Fx = 'cham' | 'sai' | 'khen' | 'tau'
const fx = new Map<Fx, Howl>()
export function sfx(n: Fx) {
  let h = fx.get(n)
  if (!h) { h = new Howl({ src: [`${base}fx/${n}.mp3`], volume: 0.45 }); fx.set(n, h) }
  h.play()
}

let music: Howl | null = null
let hush = false
const level = () => (!saved.music || hush ? 0 : voice.speaking ? 0.08 : 0.25)
function duck() { if (music) music.fade(music.volume(), level(), 250) }
export function startMusic() {
  if (!music) { music = new Howl({ src: [`${base}nhac-nen.mp3`], loop: true, volume: 0 }); music.once('play', duck); music.play() }
}
/** Bước 2 tắt hẳn nhạc để bé nghe rõ âm. */
export function hushMusic(on: boolean) { hush = on; duck() }
export function toggleMusic() { saved.music = !saved.music; save(); duck() }
export function toggleMute() { saved.mute = !saved.mute; save(); Howler.mute(saved.mute) }
Howler.mute(saved.mute)

import { assetsOf, letterOf } from './content.ts'
import { SCENES, sceneUrl } from '../components/Scene.svelte'
import { stopVoice } from './audio.svelte.ts'
import { saved, setStep, STEPS } from './progress.svelte.ts'

export const POSES = ['vay-tay', 'dang-noi', 'lang-nghe', 'chi-tay', 'cam-but', 'tho-may', 'vui-mung', 'nghi-ngoi'] as const
export type Pose = (typeof POSES)[number]
type Route = { name: 'bia' | 'nha' | 'phu-huynh' | 'duyet' } | { name: 'chu'; id: string; step: number }

/** Mốc bắt đầu chơi, để nhắc bé nghỉ mắt sau 20 phút. */
export const rest = { since: Date.now() }
export const ui = $state({ route: { name: 'bia' } as Route, scale: 1, nudge: false, pose: 'dang-noi' as Pose, started: false })

export function parseRoute(hash: string): Route {
  const [a, id, n] = hash.replace(/^#\/?/, '').split('/')
  if (a === 'chu' && id && letterOf(id)) return { name: 'chu', id, step: Math.min(STEPS, Math.max(1, Math.trunc(Number(n)) || 1)) }
  if (a === 'nha' || a === 'phu-huynh' || (a === 'duyet' && import.meta.env.DEV)) return { name: a }
  return { name: 'bia' }
}
export const go = (path: string) => { location.hash = `#/${path}` }
export const openLetter = (id: string) => go(`chu/${id}/${saved.step[id] ?? 1}`)

export function startRouter() {
  // Mở lại trang thì luôn về trang bìa, vì trình duyệt cần một cú chạm mới cho phát tiếng.
  if (!location.hash.startsWith('#/duyet')) history.replaceState(null, '', '#/')
  const on = () => {
    stopVoice()
    let r = parseRoute(location.hash)
    if (!ui.started && r.name === 'chu') r = { name: 'bia' }
    ui.nudge = false; ui.route = r
    if (r.name === 'chu') { setStep(r.id, r.step); keepOffline(r.id) }
  }
  on(); addEventListener('hashchange', on)
}

const kept = new Set<string>()
/** Lưu trọn hình và tiếng của chữ vừa mở để học khi mất mạng. */
export async function keepOffline(id: string) {
  if (kept.has(id) || !('caches' in window)) return
  kept.add(id)
  try {
    for (const k of await caches.keys()) if (k.startsWith('noi-dung') && k !== __KHO__) await caches.delete(k)
    const c = await caches.open(__KHO__)
    let missing = 0
    const urls = [...SCENES.map(sceneUrl), ...POSES.map((p) => `${import.meta.env.BASE_URL}img/mascot/${p}.webp`), ...assetsOf(id), ...['cham', 'sai', 'khen', 'tau'].map((f) => `${import.meta.env.BASE_URL}audio/fx/${f}.mp3`)]
    for (let i = 0; i < urls.length; i += 4)
      await Promise.all(urls.slice(i, i + 4).map(async (u) => {
        if (await c.match(u, { ignoreVary: true })) return
        const r = await fetch(u).catch(() => null)
        // máy chủ trả trang HTML thay cho tệp thiếu thì không lưu
        if (r?.ok && !r.headers.get('content-type')?.includes('html')) await c.put(u, r)
        else missing++
      }))
    if (missing) kept.delete(id)
    else document.documentElement.dataset.offline = [...kept].join(' ')
  } catch { kept.delete(id) }
}

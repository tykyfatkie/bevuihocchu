import { letters, lessons } from './content.ts'

const KEY = 'be-vui-hoc-chu:1'
export const STEPS = 8
interface Saved { stars: Record<string, boolean[]>; step: Record<string, number>; last: string; music: boolean; mute: boolean }
const fresh = (): Saved => ({ stars: {}, step: {}, last: '', music: true, mute: false })

/** Dữ liệu hỏng hoặc bị sửa tay thì bỏ phần sai, không làm trang lỗi. */
export function parseSaved(raw: string | null): Saved {
  const s = fresh()
  try {
    const o = JSON.parse(raw ?? '{}') ?? {}
    for (const { id } of letters) {
      if (Array.isArray(o.stars?.[id])) s.stars[id] = Array.from({ length: STEPS }, (_, i) => o.stars[id][i] === true)
      if (Number.isInteger(o.step?.[id]) && o.step[id] >= 1 && o.step[id] <= STEPS) s.step[id] = o.step[id]
    }
    if (letters.some((l) => l.id === o.last)) s.last = o.last
    if (typeof o.music === 'boolean') s.music = o.music
    if (typeof o.mute === 'boolean') s.mute = o.mute
  } catch { /* dùng bản mới */ }
  return s
}
const read = () => { try { return localStorage.getItem(KEY) } catch { return null } }
export const saved = $state<Saved>(parseSaved(read()))
export function save() { try { localStorage.setItem(KEY, JSON.stringify(saved)) } catch { /* chế độ riêng tư */ } }

export const starsOf = (id: string) => saved.stars[id] ?? []
export const isLit = (id: string) => starsOf(id).filter(Boolean).length === STEPS
export function setStep(id: string, step: number) { saved.step[id] = step; saved.last = id; save() }
export function addStar(id: string, step: number) {
  const s = Array.from({ length: STEPS }, (_, i) => starsOf(id)[i] ?? false)
  s[step - 1] = true; saved.stars[id] = s; save()
}
export const currentLesson = () =>
  lessons.find((l) => l.letters.includes(saved.last) && !l.letters.every(isLit)) ?? lessons.find((l) => !l.letters.every(isLit)) ?? lessons[0]
export function resetProgress() { saved.stars = {}; saved.step = {}; saved.last = ''; save() }

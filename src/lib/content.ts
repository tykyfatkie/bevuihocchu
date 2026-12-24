import data from '../data/letters.json'
import speech from '../data/speech.json'
import wordData from '../data/words.json'

export interface Letter { id: string; lower: string; upper: string; sound: string; color: string; words: string[] }
export interface Lesson { id: string; letters: string[]; train: Record<string, string[]> }
export type FormId = 'inHoa' | 'inThuong' | 'vietTay'
export interface Stroke { names: string[]; d: string }
/** `chan`: độ cao dòng kẻ dưới chân chữ; `li`: khoảng cách hai dòng kẻ ô li. */
export interface Form { o: string; chan: number; li: number; w: number; strokes: Stroke[] }
export type Forms = Record<FormId, Form>

export const FORMS: { id: FormId; label: string; audio: string }[] = [
  { id: 'inHoa', label: 'In hoa', audio: 'in-hoa' },
  { id: 'inThuong', label: 'In thường', audio: 'in-thuong' },
  { id: 'vietTay', label: 'Viết tay', audio: 'viet-tay' },
]
/** Màu nét theo thứ tự viết: đỏ, xanh dương, xanh lá, tím. */
export const STROKE_COLORS = ['#E85A71', '#4E97C2', '#3FA266', '#8E72C9']

export const letters: Letter[] = data.letters
export const lessons = data.lessons as unknown as Lesson[]
export const words = wordData as Record<string, { text: string; fluent?: string }>
const byId = new Map(letters.map((l) => [l.id, l]))
export const letterOf = (id: string) => byId.get(id)!
export const lessonOf = (id: string) => lessons.find((l) => l.letters.includes(id))!

const cap = (s: string) => s[0].toUpperCase() + s.slice(1)
const dict = (o: object, k: string) => (o as Record<string, string>)[k]

/** Lời đọc ứng với một tệp giọng, ví dụ "m/am" hoặc "chung/dung-roi". */
export function textOf(key: string): string {
  const [dir, name] = key.split('/')
  if (dir === 'tu') return words[name].text
  if (dir === 'net') return dict(speech.net, name)
  if (dir === 'chung') return dict(speech.chung, name)
  if (dir === 'bai') {
    const l = lessons.find((x) => x.id === name)!.letters.map((i) => `chữ ${letterOf(i).sound}`)
    return speech.bai.replace('{list}', `${l.slice(0, -1).join(', ')} và ${l.at(-1)}`)
  }
  const s = letterOf(dir).sound
  return dict(speech.letter, name).replaceAll('{s}', s).replaceAll('{S}', cap(s))
}
/** Lời đọc tách thành từng đoạn; đoạn là tên chữ cái thì kèm màu của chữ đó để tô trong khung lời thoại. */
export function partsOf(key: string): { t: string; color?: string }[] {
  const text = textOf(key), [dir, name] = key.split('/')
  const ids = dir === 'bai' ? lessons.find((x) => x.id === name)!.letters : byId.has(dir) ? [dir] : []
  if (!ids.length) return [{ t: text }]
  if (name === 'am') return [{ t: text, color: inkOf(letterOf(dir).color) }]
  const ink = new Map(ids.map((id) => [letterOf(id).sound, inkOf(letterOf(id).color)]))
  // tên chữ luôn đứng sau "chữ", nên không tô nhầm chữ a trong "cách" hay "ba"
  return text.split(new RegExp(`(?<=chữ )(${[...ink.keys()].join('|')})(?![\\p{L}])`, 'iu'))
    .filter(Boolean).map((t) => ({ t, color: ink.get(t) }))
}
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16))
const lum = (c: number[]) => c.map((v) => (v /= 255) <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)
  .reduce((s, v, i) => s + v * [0.2126, 0.7152, 0.0722][i], 0)
/** Màu chữ cái, làm đậm vừa đủ để đọc rõ trên giấy kem (vàng, xanh lơ gốc quá nhạt cho chữ nhỏ). */
export function inkOf(color: string): string {
  let c = rgb(color)
  const paper = lum(rgb('#fbf6ec')) + 0.05
  while (paper / (lum(c) + 0.05) < 3.5) c = c.map((v) => v * 0.97)
  return `rgb(${c.map(Math.round).join(', ')})`
}
export function allAudioKeys(): string[] {
  return [
    ...letters.flatMap((l) => Object.keys(speech.letter).map((k) => `${l.id}/${k}`)),
    ...Object.keys(words).map((k) => `tu/${k}`),
    ...lessons.map((l) => `bai/${l.id}`),
    ...Object.keys(speech.net).map((k) => `net/${k}`),
    ...Object.keys(speech.chung).map((k) => `chung/${k}`),
  ]
}
export const audioUrl = (key: string) => `${import.meta.env.BASE_URL}audio/vi/${key}.mp3`
export const wordImg = (slug: string) => `${import.meta.env.BASE_URL}img/words/${slug}.webp`

const strokeFiles = import.meta.glob<{ default: Forms }>('../data/strokes/*.json')
export const loadForms = async (id: string) => (await strokeFiles[`../data/strokes/${id}.json`]()).default

/** Bỏ dấu thanh nhưng giữ mũ, râu và đ: "Ấm" -> "âm". */
export const stripTone = (s: string) =>
  s.toLowerCase().normalize('NFD').replace(/[\u0300\u0301\u0303\u0309\u0323]/g, '').normalize('NFC')

/** Hình cho trò đoàn tàu: 3 hình mỗi toa, riêng bài 3 chữ là 2 hình mỗi toa. */
export function trainItems(lesson: Lesson, rnd = Math.random) {
  const n = lesson.letters.length === 3 ? 2 : 3
  return shuffle(lesson.letters.flatMap((id) => shuffle(lesson.train[id], rnd).slice(0, n).map((word) => ({ word, wagon: id }))), rnd)
}
export function shuffle<T>(a: readonly T[], rnd = Math.random): T[] {
  const b = [...a]
  for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [b[i], b[j]] = [b[j], b[i]] }
  return b
}

const ALIKE = ['aăâ', 'dđb', 'pq', 'eêc', 'oôơ', 'uư', 'il', 'mn', 'hn', 'vy', 'bp', 'dq', 'gq', 'oc', 'oe', 'nu', 'kh', 'vư', 'aeo']
export const lookAlike = (a: string, b: string) => ALIKE.some((g) => g.includes(a) && g.includes(b))

/** Mọi tệp hình và tiếng một chữ cần để chạy khi mất mạng. */
export function assetsOf(id: string): string[] {
  const l = letterOf(id), les = lessonOf(id)
  const w = new Set([...l.words, ...Object.values(les.train).flat()])
  return [
    ...allAudioKeys().filter((k) => k.startsWith(`${id}/`) || /^(net|chung)\//.test(k)),
    `bai/${les.id}`, ...les.letters.map((x) => `${x}/am`), ...[...w].map((x) => `tu/${x}`),
  ].map(audioUrl).concat([...w].map(wordImg))
}

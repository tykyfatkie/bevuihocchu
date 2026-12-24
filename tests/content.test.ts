import { existsSync, readFileSync, statSync } from 'node:fs'
import { expect, test } from 'vitest'
import { allAudioKeys, FORMS, lessons, letters, partsOf, stripTone, textOf, trainItems, words, type Forms } from '../src/lib/content.ts'
import { labelSpots, parsePoints, piecesOf } from '../src/lib/tracer.ts'
import { parseSaved } from '../src/lib/progress.svelte.ts'

const forms = (id: string): Forms => JSON.parse(readFileSync(`src/data/strokes/${id}.json`, 'utf8'))
const lum = (h: string) => { const v = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((x) => (x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4)); return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2] }

test('đủ 29 chữ, 14 bài, 107 từ', () => {
  expect(letters.map((l) => l.lower).join('')).toBe('aăâbcdđeêghiklmnoôơpqrstuưvxy')
  expect(lessons).toHaveLength(14)
  expect(lessons.flatMap((l) => l.letters)).toEqual(letters.map((l) => l.id))
  expect(Object.keys(words)).toHaveLength(107)
  expect(new Set(letters.flatMap((l) => l.words)).size).toBe(107)
})
test('mỗi từ chứa đúng chữ đang học và có hình', () => {
  for (const l of letters) {
    expect(l.words).toHaveLength(4)
    for (const w of l.words) expect(stripTone(words[w].text), `${l.id}: ${w}`).toContain(l.lower)
  }
  for (const w in words) { expect(w).toMatch(/^[a-z0-9-]+$/); expect(statSync(`public/img/words/${w}.webp`).size).toBeGreaterThan(500) }
})
test('418 câu đọc, không trùng tệp, không sót chỗ thay', () => {
  const k = allAudioKeys()
  expect(new Set(k).size).toBe(418)
  for (const x of k) expect(textOf(x)).not.toMatch(/[{}]|undefined/)
  expect(textOf('m/gioi-thieu')).toBe('Đây là chữ mờ. Chữ mờ có ba cách viết đấy!')
  expect(textOf('bai/l-m')).toBe('Xin chào! Hôm nay chúng mình cùng khám phá chữ lờ và chữ mờ nhé!')
})
test('đoàn tàu: 6 hình, mỗi hình chỉ hợp một toa', () => {
  for (const ls of lessons) {
    const it = trainItems(ls)
    expect(it).toHaveLength(6)
    for (const { word, wagon } of it)
      expect(ls.letters.filter((id) => stripTone(words[word].text).includes(letters.find((l) => l.id === id)!.lower)), word).toEqual([wagon])
  }
})
test('màu chữ đạt tương phản 4,5:1 với chữ tím, hai chữ cùng bài khác màu', () => {
  for (const l of letters) expect((lum(l.color) + 0.05) / (lum('#3A2A55') + 0.05), l.id).toBeGreaterThanOrEqual(4.45)
  for (const ls of lessons) expect(new Set(ls.letters.map((i) => letters.find((l) => l.id === i)!.color)).size).toBe(ls.letters.length)
})
test('87 dạng chữ có nét hợp lệ', () => {
  let n = 0
  for (const l of letters) for (const { id } of FORMS) {
    const f = forms(l.id)[id]; n++
    expect(f.strokes.length).toBeGreaterThan(0)
    for (const s of f.strokes) {
      for (const k of s.names) expect(textOf(`net/${k}`)).toBeTruthy()
      const p = parsePoints(s.d)
      for (const q of p) { expect(q.x).toBeGreaterThan(0); expect(q.x).toBeLessThan(1000); expect(q.y).toBeGreaterThan(0); expect(q.y).toBeLessThan(1000) }
      for (let i = 1; i < p.length; i++) expect(Math.hypot(p[i].x - p[i - 1].x, p[i].y - p[i - 1].y)).toBeLessThan(15)
    }
    expect(piecesOf(f.strokes).length, `${l.id} ${id}`).toBeGreaterThanOrEqual(2)
    const s = labelSpots(f.strokes, f.w)
    s.forEach((a, i) => s.slice(i + 1).forEach((b) => expect(Math.hypot(a.x - b.x, a.y - b.y), `số nét ${l.id} ${id}`).toBeGreaterThan(80)))
  }
  expect(n).toBe(87)
})
test('tiến độ hỏng không làm trang lỗi', () => {
  for (const raw of [null, '', 'x{', 'null', '[]', '{"stars":5,"step":{"a":99},"last":"zz"}']) expect(parseSaved(raw)).toEqual({ stars: {}, step: {}, last: '', music: true, mute: false })
  expect(parseSaved('{"stars":{"m":[true,1]},"step":{"m":3},"last":"m"}')).toMatchObject({ stars: { m: [true, false, false, false, false, false, false, false] }, step: { m: 3 }, last: 'm' })
})
test('có đủ hình mascot và tiếng động', () => {
  for (const f of ['audio/nhac-nen.mp3', ...['cham', 'sai', 'khen', 'tau'].map((x) => `audio/fx/${x}.mp3`), ...['vay-tay', 'dang-noi', 'lang-nghe', 'chi-tay', 'cam-but', 'tho-may', 'vui-mung', 'nghi-ngoi'].map((x) => `img/mascot/${x}.webp`)]) expect(existsSync(`public/${f}`), f).toBe(true)
})

test('tên chữ cái trong lời thoại được tô màu, lời đọc giữ nguyên', () => {
  for (const k of allAudioKeys()) expect(partsOf(k).map((p) => p.t).join('')).toBe(textOf(k))
  for (const l of letters) for (const [n, count] of [['am', 1], ['gioi-thieu', 2], ['in-hoa', 1], ['tim-chu', 1], ['ket-thuc', 1]] as const)
    expect(partsOf(`${l.id}/${n}`).filter((p) => p.color).length, `${l.id}/${n}`).toBe(count)
  for (const l of lessons) expect(partsOf(`bai/${l.id}`).filter((p) => p.color).length).toBe(l.letters.length)
})

test('dòng kẻ ô li nằm trong khung và đúng chân chữ', () => {
  for (const l of letters) for (const f of FORMS) {
    const { chan, li, o } = forms(l.id)[f.id]
    expect(chan).toBeLessThanOrEqual(1000); expect(li).toBeGreaterThan(30)
    // chữ không có phần dưới dòng kẻ thì điểm thấp nhất phải sát chân chữ
    const ys = [...o.matchAll(/([MLQCHV])([^A-Z]*)/g)].flatMap(([, c, v]) => {
      const n = (v.match(/-?\d+/g) ?? []).map(Number)
      return c === 'H' ? [] : c === 'V' ? n : n.filter((_, i) => i % 2)
    })
    const low = Math.max(...ys)
    if ('aăâeêiklmnoôơuưvx'.includes(l.lower)) expect(Math.abs(low - chan), `${l.lower} ${f.id}`).toBeLessThan(35)
  }
})

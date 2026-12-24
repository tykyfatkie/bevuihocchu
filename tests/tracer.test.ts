import { expect, test } from 'vitest'
import { makeTracer, type Pt } from '../src/lib/tracer.ts'
const line = (n = 60): Pt[] => Array.from({ length: n + 1 }, (_, i) => ({ x: 200, y: 200 + i * 10 }))
const circle = (n = 150): Pt[] => Array.from({ length: n + 1 }, (_, i) => ({ x: 500 - 240 * Math.sin((2 * Math.PI * i) / n), y: 500 - 240 * Math.cos((2 * Math.PI * i) / n) }))

test('vốt nhanh vẫn nhận', () => { const t = makeTracer(line()); t.down(200, 200); expect(t.move(205, 800)).toBe(1) })
test('đặt tay sai chỗ thì không tô', () => { const t = makeTracer(line()); expect(t.down(200, 800)).toBe(false); expect(t.move(200, 200)).toBe(0) })
test('tô ngược chữ O không được tính', () => {
  const p = circle(), t = makeTracer(p); t.down(p[0].x, p[0].y)
  for (const q of [...p].reverse()) t.move(q.x, q.y)
  expect(t.progress).toBeLessThan(0.1)
})
test('đi tắt qua giữa chữ O không được tính', () => { const p = circle(), t = makeTracer(p); t.down(p[0].x, p[0].y); t.move(500, 740); t.move(p[0].x, p[0].y); expect(t.progress).toBeLessThan(0.1) })
test('chữ O khép kín không xong ngay từ điểm đầu, tô đủ vòng thì xong', () => {
  const p = circle(), t = makeTracer(p); t.down(p[0].x, p[0].y); t.move(p[0].x, p[0].y); expect(t.progress).toBeLessThan(0.1)
  for (const q of p) t.move(q.x, q.y); expect(t.progress).toBe(1)
})
test('nhấc tay rồi tô tiếp được; nhấc rồi thì không tô nữa', () => {
  const t = makeTracer(line()); t.down(200, 200); t.move(200, 500); const a = t.progress; t.up(); t.move(200, 800); expect(t.progress).toBe(a)
  expect(t.down(200, 510)).toBe(true); expect(t.move(200, 800)).toBe(1)
})
test('nét chấm chạm là xong', () => { const t = makeTracer(line(4)); t.down(200, 220); expect(t.progress).toBe(1) })

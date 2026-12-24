export type Pt = { x: number; y: number }

/** Bộ tô chữ: chỉ cho tiến khi ngón tay đi đúng thứ tự dọc đường tâm nét. */
export function makeTracer(points: Pt[], tol = 45, look = 3) {
  let i = 0
  let last: Pt | null = null
  const end = points.length - 1
  const near = (p: Pt, x: number, y: number, r: number) => Math.hypot(p.x - x, p.y - y) <= r
  const step = (x: number, y: number) => {
    for (let k = Math.min(i + look, end); k > i; k--)
      if (near(points[k], x, y, tol)) { i = k; return }
  }
  return {
    // bé nhấc tay rồi đặt lại gần chỗ dừng thì tô tiếp được
    down(x: number, y: number) {
      last = near(points[i], x, y, tol * 1.5) ? { x, y } : null
      // nét chấm: chạm là xong
      if (last && end <= 5) i = end
      return last !== null
    },
    // trả về tiến độ 0..1; chia nhỏ quãng đường khi bé vốt nhanh
    move(x: number, y: number) {
      if (last) {
        const { x: ax, y: ay } = last
        const n = Math.max(1, Math.ceil(Math.hypot(x - ax, y - ay) / 8))
        for (let s = 1; s <= n; s++) step(ax + ((x - ax) * s) / n, ay + ((y - ay) * s) / n)
        last = { x, y }
      }
      return i / end
    },
    up() { last = null },
    get progress() { return i / end },
    get point() { return points[i] },
  }
}

/** Đường tâm trong dữ liệu là "Mx yLx y..." với các điểm cách nhau 10 đơn vị. */
export const parsePoints = (d: string): Pt[] =>
  d.slice(1).split('L').map((s) => { const [x, y] = s.split(' ').map(Number); return { x, y } })
export const toPath = (p: Pt[]) => 'M' + p.map((q) => `${q.x} ${q.y}`).join('L')

/** Chữ một nét thì cắt thành 3 mảnh dài bằng nhau để có cái mà lắp. */
export function piecesOf(strokes: { d: string }[]): string[] {
  if (strokes.length > 1) return strokes.map((s) => s.d)
  const p = parsePoints(strokes[0].d), n = p.length - 1
  return [0, 1, 2].map((k) => toPath(p.slice(Math.round((n * k) / 3), Math.round((n * (k + 1)) / 3) + 1)))
}

/** Chỗ đặt số thứ tự nét: ngoài thân chữ, không đè số khác. */
export function labelSpots(strokes: { d: string }[], w: number): Pt[] {
  const lines = strokes.map((s) => parsePoints(s.d)), all = lines.flat(), out: Pt[] = []
  for (const l of lines) {
    let best = l[0], top = -Infinity
    for (const r of [w / 2 + 42, w / 2 + 62, w / 2 + 90])
      for (let a = 0; a < 24; a++) {
        const q = { x: l[0].x + r * Math.cos((a * Math.PI) / 12), y: l[0].y + r * Math.sin((a * Math.PI) / 12) }
        if (q.x < 45 || q.y < 45 || q.x > 955 || q.y > 955) continue
        const ink = Math.min(...all.map((p) => Math.hypot(p.x - q.x, p.y - q.y))) - w / 2 - 40
        const num = Math.min(200, ...out.map((p) => Math.hypot(p.x - q.x, p.y - q.y))) - 90
        const score = Math.min(0, ink) * 3 + Math.min(0, num) * 3 - r * 0.2
        if (score > top) { top = score; best = q }
      }
    out.push(best)
  }
  return out
}

import { sfx } from './audio.svelte.ts'
import { ui } from './app.svelte.ts'

interface Opts {
  /** Mảnh có thuộc ô này không */
  fits: (piece: string, slot: string) => boolean
  onfit: (piece: string, slot: string) => void
  onmiss?: (piece: string, slot: string) => void
  onpick?: (piece: string) => void
}
/** Kéo thả hoặc chạm hai lần: chạm mảnh rồi chạm ô. Sai 2 lần thì ô đúng sáng lên. */
export function makeDnd(o: Opts) {
  const slots = new Map<string, HTMLElement>()
  const s = $state({ picked: '', drag: '', dx: 0, dy: 0, shake: '', hint: false })
  let misses = 0
  function drop(piece: string, slot: string) {
    if (o.fits(piece, slot)) { misses = 0; s.hint = false; s.picked = ''; sfx('cham'); o.onfit(piece, slot); return }
    misses++; sfx('sai'); s.shake = piece; setTimeout(() => (s.shake = ''), 500)
    if (misses >= 2) s.hint = true
    o.onmiss?.(piece, slot)
  }
  /** Ô gần điểm thả nhất, tính cả vùng hút quanh ô. */
  function slotAt(x: number, y: number) {
    let best = '', dist = 90 * ui.scale
    for (const [id, el] of slots) {
      const r = el.getBoundingClientRect()
      const d = Math.hypot(Math.max(r.left - x, 0, x - r.right), Math.max(r.top - y, 0, y - r.bottom))
      if (d < dist) { dist = d; best = id }
    }
    return best
  }
  function piece(el: HTMLElement, id: string) {
    let sx = 0, sy = 0, on = -1, moved = false
    const down = (e: PointerEvent) => {
      if (on !== -1 || e.button) return
      on = e.pointerId; sx = e.clientX; sy = e.clientY; moved = false
      try { el.setPointerCapture(on) } catch { /* con trỏ đã nhả */ }
    }
    const move = (e: PointerEvent) => {
      if (e.pointerId !== on) return
      if (!moved && Math.hypot(e.clientX - sx, e.clientY - sy) > 10) { moved = true; s.picked = id; o.onpick?.(id) }
      if (moved) { s.drag = id; s.dx = (e.clientX - sx) / ui.scale; s.dy = (e.clientY - sy) / ui.scale }
    }
    const up = (e: PointerEvent) => {
      if (e.pointerId !== on) return
      on = -1; s.drag = ''; s.dx = s.dy = 0
      if (moved && e.type === 'pointerup') { const t = slotAt(e.clientX, e.clientY); s.picked = ''; if (t) drop(id, t) }
    }
    // bàn phím và chạm đều đi qua click
    const click = () => { if (moved) { moved = false; return } sfx('cham'); s.picked = id; o.onpick?.(id) }
    el.style.touchAction = 'none'
    const ev = { pointerdown: down, pointermove: move, pointerup: up, pointercancel: up, click } as unknown as Record<string, EventListener>
    for (const k in ev) el.addEventListener(k, ev[k])
    return { destroy() { for (const k in ev) el.removeEventListener(k, ev[k]) } }
  }
  function slot(el: HTMLElement, id: string) {
    slots.set(id, el)
    const click = () => { if (s.picked) drop(s.picked, id) }
    el.addEventListener('click', click)
    return { destroy() { slots.delete(id); el.removeEventListener('click', click) } }
  }
  return { s, piece, slot, style: (id: string) => (s.drag === id ? `transform:translate(${s.dx}px,${s.dy}px) scale(1.08);z-index:20;transition:none` : '') }
}

/** Cầu nối tới hiệu ứng GSAP. Curtain.svelte tải sau trang bìa rồi gắn vào đây; chưa tải xong thì đổi màn ngay, không chờ. */
export type Card = { text: string; color: string } | null
export const fx: {
  /** Đổi màn: `may` là mây khép lại rồi mở ra, `truot` là nội dung trượt ngang. */
  swap?: (kind: 'may' | 'truot', apply: () => void, card: Card) => void
  slideIn?: (el: HTMLElement, dir: number, delay: number) => void
  dir: number
} = { dir: 0 }

export const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches

export function change(kind: 'may' | 'truot', dir: number, apply: () => void, card: Card) {
  fx.dir = kind === 'truot' ? dir : 0
  if (fx.swap && !still() && !document.hidden) fx.swap(kind, apply, card)
  else apply()
}
/** Cho phần tử vừa hiện trượt vào từ phía `dir` (1 từ phải, -1 từ trái, 0 đứng yên). */
export function slide(el: HTMLElement, { dir = fx.dir, delay = 0 } = {}) {
  if (dir && !still()) fx.slideIn?.(el, dir, delay)
}

import { existsSync, statSync } from 'node:fs'
import { expect, test } from 'vitest'
import { allAudioKeys, textOf } from '../src/lib/content.ts'
test('đủ 418 tệp giọng đọc, độ dài hợp lý', () => {
  const bad = allAudioKeys().filter((k) => {
    const f = `public/audio/vi/${k}.mp3`
    if (!existsSync(f)) return true
    const sec = statSync(f).size / 8000 // 64 kbps
    return sec < 0.15 || sec > 1.5 + textOf(k).length * 0.16
  })
  expect(bad, `${bad.length} tệp thiếu hoặc sai`).toEqual([])
})

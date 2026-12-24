# Bé vui khám phá chữ cái

Web giúp bé 4–6 tuổi nhận mặt, nghe, đọc theo và tô 29 chữ cái tiếng Việt, mỗi chữ 8 bước chơi ngắn.

`overview.md` là đặc tả gốc. Đọc phần liên quan trước khi làm một màn hình hoặc nhập nội dung (từ vựng, thứ tự nét, lời đọc, prompt ảnh). File này chỉ ghi các quy tắc luôn phải giữ; nếu mâu thuẫn, ưu tiên bảng "Đã chốt" trong `PLAN.md`, rồi đến file này.

## Trạng thái

- Bản 29 chữ đã chạy được. Việc còn lại và phần cần người duyệt ghi ở `BAO-CAO.md`.
- `PLAN.md` là kế hoạch và các quyết định đã chốt. Phần đánh vần làm sau.

## Lệnh

```powershell
npm run dev        # chạy thử; mở thêm #/duyet để xem nét, hình và nghe từng câu
npm run build      # xuất dist/
npm run preview    # xem bản build ở cổng 4173
npm run check      # kiểm tra kiểu
npm test           # test dữ liệu, bộ tô, tệp giọng
npm run e2e        # Playwright trên bản build: phải build trước
node scripts/budget.mjs   # đo dung lượng sau build
```

Các script sinh nội dung chạy bằng Python trong `.venv` (`edge-tts fonttools brotli numpy pillow scikit-image`):

- `gen_data.py` → `letters.json`, `words.json`. Sửa nội dung ở script này, không sửa JSON.
- `build_fonts.py` → font rút gọn. Chạy trước `build_strokes.py`, script dựng nét và tự kiểm tra 87 dạng chữ.
- `build_audio.py` → giọng đọc, chỉ tạo tệp còn thiếu. `build_music.py` → nhạc và tiếng động.
- `mascot.mjs`, `scenes.mjs`, `art.mjs`, `fetch_images.mjs` → hình WebP. PNG gốc nằm cạnh WebP, không đưa vào git và bản build.

## Ràng buộc phạm vi

- Không tài khoản, quảng cáo, chấm điểm, thu âm, analytics hay backend. Không gửi dữ liệu nào của bé ra ngoài.
- Tiến độ chỉ lưu trong `localStorage`.
- Phần "Bé tập đánh vần" tách riêng, mặc định tắt, chỉ phụ huynh bật được. Không đưa ghép vần vào 8 bước học chữ.

## Công nghệ

- TypeScript, Svelte 5, Vite; xuất trang tĩnh.
- GSAP: chỉ dùng trong `Curtain.svelte` (chuyển cảnh, rê chuột), tải sau trang bìa. Nơi khác gọi qua `lib/fx.ts`.
- Howler (âm thanh), canvas-confetti, vite-plugin-pwa (học khi mất mạng), Fontsource, Vitest và Playwright (test). Biểu tượng Lucide chép đường nét vào `Icon.svelte`.
- Kéo thả viết bằng Pointer Events. Không thêm thư viện kéo thả, game engine, Rive hay Lottie.
- Chữ mẫu và nét chữ là HTML hoặc SVG, không nằm trong ảnh.

## Cấu trúc

```text
src/
  data/letters.json    29 chữ: âm đọc, màu, từ vựng
  data/words.json      107 từ: tên tệp, nguồn hình
  data/strokes/        đường tâm nét, mỗi chữ một tệp
  lib/tracer.ts        bộ tô chữ
  lib/audio.svelte.ts       giọng đọc, nhạc, tiếng động
  lib/progress.svelte.ts tiến độ
  lib/dnd.svelte.ts    kéo thả hoặc chạm hai lần, dùng chung
  lib/fx.ts            cầu nối hiệu ứng GSAP
  lib/app.svelte.ts    điều hướng, lưu ngoại tuyến
  components/          Mascot, Scene, Speech, TopBar, Glyph, FormTabs...
  screens/             Cover, Houses, Lesson, Parents, Review
  screens/steps/       Forms, Listen, Words, Strokes, Trace, Factory, Find, Train
public/
  img/words/  img/mascot/  img/scene/
  audio/vi/<chữ>/  audio/vi/tu/  audio/vi/bai/  audio/vi/chung/
```

Thêm một chữ chỉ cần thêm dữ liệu, hình và âm thanh. Không viết mã riêng cho từng chữ trong component.

## Đặt tên

- Tệp hình và âm thanh: không dấu, viết thường, nối bằng gạch ngang (`may-bay.webp`, `gioi-thieu.mp3`).
- Thư mục chữ có dấu: ă `aw`, â `aa`, đ `dd`, ê `ee`, ô `oo`, ơ `ow`, ư `uw`.
- Từ trùng tên khi bỏ dấu thì thêm số, dùng cho cả hình và tiếng: `bo-1` bò, `bo-2` bơ; `co-1` cờ, `co-2` cỏ; `de-1` dê, `de-2` dế; `dua-1` dừa, `dua-2` dứa; `ho-1` hổ, `ho-2` hồ; `keo-1` kéo, `keo-2` kẹo.
- Khóa ba dạng chữ trong `forms`: `inHoa`, `inThuong`, `vietTay`.

## Quy tắc tương tác

- Mỗi màn hình một việc duy nhất, luôn có giọng đọc lời dẫn vì bé chưa biết đọc.
- Mọi thao tác kéo đều làm được bằng hai lần chạm: chạm mảnh, rồi chạm ô đích. Mảnh tự hút vào ô khi đến gần.
- Sai không bị phạt: mảnh lắc nhẹ rồi về chỗ cũ, đọc gợi ý. Sai 2 lần thì ô đúng sáng lên.
- Sau 8 giây không chạm, mascot chỉ chỗ cần chạm và đọc lại lời dẫn.
- Bé bỏ qua được mọi bước; mở lại thì vào đúng bước đang dở.
- Trang phụ huynh mở bằng nhấn giữ 3 giây.

## Giao diện

- Khung thiết kế 1920 × 1080, co giãn theo màn hình ngang. Màn hình dọc hiện lời nhắc xoay máy.
- Nút cho bé rộng ít nhất 180 đơn vị trên khung này (khoảng 2 cm trên máy tính bảng 10 inch). Chỉ nút dành cho người lớn được nhỏ hơn.
- Font: Mali 600 cho tiêu đề và nút; Andika 700 cho chữ mẫu in và thẻ từ; Playwrite VN cho chữ viết tay. Không dùng Baloo 2 hay Nunito cho chữ mẫu vì chữ a hai tầng.
- Trên nền cam `#FF9F1C` dùng chữ tím đậm `#3A2A55`, không dùng chữ trắng. Bảng màu đầy đủ ở `overview.md`.
- Dấu tiếng Việt không được bị cắt; kiểm tra với Ắ, Ấ, Ộ, Ự, Ỵ.
- Chỉ tạo chuyển động bằng `transform` và `opacity`. Tôn trọng `prefers-reduced-motion`.
- Mascot là thỏ Bông (thỏ trắng, yếm xanh, khăn vàng, ba lô bút chì). Không dùng hình thỏ thám tử trong ảnh mẫu khi chưa xác nhận bản quyền.

## Âm thanh

- Dùng tệp MP3 tạo sẵn, không dùng giọng đọc của trình duyệt (`speechSynthesis`).
- Đọc theo âm (bờ, lờ, mờ), không theo tên chữ (bê, e-lờ, em-mờ).
- Gọi bé là "con"; mascot xưng "bạn" hoặc "mình".
- Mỗi lúc chỉ một giọng đọc: phát câu mới thì dừng ngay câu cũ. Nút Nghe lại phát đúng câu đang hiện.
- Nhạc nền 25%, hạ còn 8% khi có giọng đọc, tắt hẳn ở bước 2.
- Âm thanh chỉ phát sau cú chạm nút Bắt đầu, do trình duyệt chặn tự phát.

## Bộ tô chữ

- Dùng thuật toán `makeTracer` trong `overview.md`: lấy điểm dọc đường tâm cách nhau 10 đơn vị, chỉ tiến theo đúng thứ tự.
- Khi sửa, phải giữ đúng các tình huống: vốt nhanh vẫn nhận; tô ngược và đi tắt không tính; nhấc tay rồi tô tiếp được; chữ O khép kín không xong ngay từ điểm đầu.
- Font chỉ có viền chữ. Đường tâm nét phải vẽ riêng, không suy ra từ font.

## Giới hạn dung lượng

| Hạng mục | Tối đa |
| --- | --- |
| Lần mở đầu tiên, chưa kể nhạc | 400 KB |
| JavaScript lần đầu | 60 KB |
| Một chữ cái, gồm hình và giọng đọc | 1,5 MB |
| Nhạc nền, tải sau cùng | 1 MB |
| Hiện trang bìa trên 4G | 2,5 giây |

Hình dùng WebP. Giọng đọc MP3 một kênh, 64 kbps, cắt khoảng lặng đầu tệp.

## Kiểm tra trước khi báo xong

- Chạy được bằng cả chuột và cảm ứng; mục tiêu là Safari iPad, Chrome Android, Chrome và Edge máy tính.
- Chạm liên tục nhiều thẻ không bị chồng tiếng.
- Mở bài, tắt mạng, bài vẫn đủ hình và tiếng.
- Danh sách nghiệm thu đầy đủ nằm ở `overview.md`.

## Bản tạm, cần người duyệt

Các quyết định thiết kế đã chốt nằm trong `PLAN.md`. Những phần sau là bản tạm:

- Giọng máy `edge-tts` chỉ để thử, phải thay bằng giọng thật hoặc giọng có quyền thương mại trước khi phát hành. Giữ nguyên tên tệp khi thay.
- 15 hình từ vựng trong `art/words/` là SVG tạm.
- Từ vựng, cách đọc (nhất là K, P, Q, Y) và thứ tự nét cần giáo viên duyệt. Không tự sửa; ghi chỗ nghi ngờ vào `BAO-CAO.md`.

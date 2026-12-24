# Kế hoạch code: đủ 29 chữ, bản cho gia đình

Đọc cùng `CLAUDE.md` (quy tắc) và `overview.md` (nội dung). Khi được lệnh code, làm từ giai đoạn 0 đến 8 liền mạch, **không dừng để hỏi**. Gặp chỗ chưa rõ thì theo bảng "Đã chốt" và "Khi bị kẹt".

## Kết quả cần có

- 29 chữ × 8 bước chạy được, chia 14 bài, học được khi mất mạng.
- 418 tệp giọng máy tạm, 107 hình từ vựng, 87 dạng chữ có đường tâm nét.
- Thỏ Bông 8 tư thế và 4 nền bằng SVG tạm.
- Test tự động đạt, kèm `BAO-CAO.md` ghi việc đã làm, chỗ dùng phương án dự phòng và phần người thật cần duyệt.

Ngoài phạm vi: phần đánh vần (19 tệp giọng và công tắc của nó), giọng thu thật, đưa lên mạng.

## Đã chốt

| Vấn đề | Quyết định |
| --- | --- |
| Đối tượng | Gia đình. Chưa hiện công tắc đánh vần vì chưa có phần đó |
| Giọng đọc | `edge-tts`, giọng nữ `vi-VN-HoaiMyNeural`, tốc độ −15%. Yêu cầu là giọng miền Nam; dịch vụ chỉ có một giọng nữ tiếng Việt và không ghi vùng miền, nên cần người nghe xác nhận |
| Hình từ vựng | 92 hình Fluent Emoji 3D; 15 hình còn lại vẽ SVG |
| Mascot, nền, đạo cụ | Vẽ SVG. Đường dẫn khai báo ở một chỗ để sau này thay bằng WebP |
| Nhạc và tiếng động | Tự tổng hợp bằng script, không tải từ Pixabay hay Kenney |
| Trang bìa | Đọc lời chào của bài chưa xong gần nhất; lần đầu là A Ă Â |
| Chọn nhà chữ | 29 nhà, gom theo 14 bài, vuốt ngang hoặc bấm mũi tên. Mọi nhà đều mở sẵn |
| Bước 6, chữ một nét | Cắt đường tâm thành 3 mảnh dài bằng nhau. Chữ từ 2 nét trở lên thì mỗi nét một mảnh. Thêm 1–2 mảnh gây nhiễu |
| Bước 7 | Giấu 5 chữ đang học, lẫn 8 chữ khác; tránh chữ dễ nhầm như b/d, p/q trong lần chơi đầu |
| Bước 8 | Số toa bằng số chữ của bài. Bài 2 chữ: 3 hình mỗi toa. Bài A Ă Â: 3 toa, 2 hình mỗi toa |
| Bước 8, chọn hình | Chỉ lấy từ chứa đúng một chữ của bài (bỏ dấu thanh, coi o/ô/ơ là khác nhau). Nhờ vậy loại Tủ, Nón, Nho, Ong, Kiến. Riêng chữ O thiếu một từ, lấy thêm Bò |
| Màu 27 chữ còn lại | Sinh theo vòng màu, hai chữ cùng bài phải khác màu rõ. Chữ trên nền màu đạt tương phản từ 4,5:1 |
| Từ vựng, âm đọc, thứ tự nét | Dùng đúng bản nháp trong `overview.md`, ghi chỗ nghi ngờ vào báo cáo |
| Dữ liệu nét | Tách `src/data/strokes/<chữ>.json`, tải khi mở chữ, để giữ JavaScript lần đầu dưới 60 KB |

## Những việc được làm khi bắt đầu code

Lệnh bắt đầu code đồng nghĩa với đồng ý các việc sau:

- Cài thư viện npm trong `CLAUDE.md`, thêm `sharp`, `opentype.js`, `vitest`, `svelte-check`; cài `edge-tts` vào môi trường Python riêng trong dự án (không đưa vào git).
- Tải 92 hình PNG từ kho `microsoft/fluentui-emoji`, cố định ở một commit, kèm tệp giấy phép MIT.
- Gửi 418 câu lời đọc tới dịch vụ giọng nói của Microsoft. Chỉ có lời đọc, không có thông tin cá nhân.
- Tải trình duyệt WebKit của Playwright để kiểm tra gần giống Safari.
- Commit cục bộ sau mỗi giai đoạn trên nhánh `feat/29-chu`. Không push.

## Các giai đoạn

### 0. Khởi tạo

- Tạo dự án Svelte 5 + TypeScript + Vite ngay tại thư mục gốc, giữ nguyên các tệp `.md`.
- Cấu hình font (chỉ tập ký tự cần dùng), màu, khung 1920 × 1080, Vitest, Playwright, `.gitignore`.
- **Xong khi:** `build`, `check` và test mẫu đều chạy; các lệnh được ghi vào `CLAUDE.md`.

### 1. Dữ liệu và lõi

- `letters.json`: 29 chữ, 14 bài, âm đọc, màu, từ vựng. `words.json`: 107 từ, tên tệp, nguồn hình.
- `tracer.ts`, `audio.ts`, `progress.ts`, bộ kéo hoặc chạm dùng chung, bộ nhắc sau 8 giây, điều hướng màn hình.
- **Xong khi:** test dữ liệu xác nhận đủ 29 chữ, 14 bài, 107 từ, tên tệp không trùng, bước 8 đủ hình cho mọi bài; test bộ tô qua các tình huống trong `CLAUDE.md`.

### 2. Bài mẫu L – M

- Dùng nét L và M, giọng của hai chữ, đủ 10 màn hình và các nút chung.
- Làm mascot và nền SVG ở giai đoạn này để chốt phong cách.
- Sửa sẵn các lỗi của ảnh mẫu: bong bóng che tai thỏ, chữ đè cây, số nét chồng nhau, chữ trắng trên nền cam.
- **Xong khi:** Playwright đi hết 8 bước của L và M bằng chạm lẫn kéo; xem ảnh chụp từng màn hình và sửa lỗi bố cục.

Không sang giai đoạn 3 khi bài này còn lỗi, vì 27 chữ sau dùng lại toàn bộ.

### 3. Đường tâm nét cho 87 dạng chữ

Phần nhiều rủi ro nhất.

1. Script dựng chữ từ Andika và Playwrite VN, rút khung xương để có đường tâm nháp.
2. Chia nét, đặt thứ tự và hướng theo bảng "Cấu tạo nét".
3. Dùng chung nét cho các chữ có dấu: Ă Â từ A, Đ từ D, Ê từ E, Ô Ơ từ O, Ư từ U.
4. Script kiểm tra từng dạng: đúng số nét, ít nhất 98% đường tâm nằm trong thân chữ, nét tô phủ ít nhất 95% diện tích chữ.
5. Xuất bảng ảnh 87 dạng có số thứ tự và mũi tên, xem bằng mắt từng dạng.

- **Xong khi:** đủ 87 dạng qua script và qua lượt xem ảnh. Dạng nào font khác bảng nét thì theo dáng font, ghi vào báo cáo.

### 4. Hình ảnh

- Tải, thu nhỏ còn 256 px và nén WebP 92 hình; vẽ 15 hình SVG.
- **Xong khi:** đủ 107 hình, đã xem bảng ảnh tổng và khớp nghĩa từng từ.

### 5. Âm thanh

- Script đọc danh sách 418 câu từ dữ liệu, tối đa 2 yêu cầu cùng lúc, thử lại có giãn cách, chạy tiếp được từ chỗ dở. Lần thử trước với 4 yêu cầu cùng lúc có 1 yêu cầu bị ngắt.
- Cắt khoảng lặng, đưa về một kênh 64 kbps, cân âm lượng bằng ffmpeg.
- Tổng hợp nhạc nền 75 giây lặp liền mạch (dưới 1 MB) và các tiếng động ngắn.
- **Xong khi:** đủ 418 tệp, không tệp nào rỗng, câm hay dài bất thường.

### 6. Lắp đủ 14 bài

- Nối dữ liệu, nét, hình và tiếng cho 27 chữ còn lại, không viết mã riêng cho từng chữ.
- Trang duyệt nội dung chỉ có ở chế độ phát triển: xem nét, hình, nghe từng câu của 29 chữ, dành cho giáo viên.
- **Xong khi:** Playwright đi hết 8 bước của cả 29 chữ.

### 7. Mất mạng, tốc độ, trang phụ huynh

- Service worker lưu sẵn phần khung, lưu trọn hình và tiếng của một chữ khi mở chữ đó.
- Tải trước bước kế tiếp; giảm chuyển động; lời nhắc xoay máy.
- Trang phụ huynh: nhấn giữ 3 giây, xóa tiến độ, tắt nhạc, nguồn và giấy phép.
- **Xong khi:** mở một chữ, ngắt mạng, chữ đó vẫn chạy đủ; đạt mọi mức trong bảng dung lượng.

### 8. Nghiệm thu

- Chạy toàn bộ kiểm tra bên dưới, sửa hết lỗi rồi chạy lại.
- Chụp mọi màn hình ở 1920 × 1080, 1024 × 768 và 844 × 390.
- Viết `BAO-CAO.md`, cập nhật `CLAUDE.md`.

## Kiểm tra

Các lệnh độc lập chạy song song để không chờ lâu: `svelte-check`, Vitest, kiểm tra nét, kiểm tra âm thanh, kiểm tra dung lượng. Playwright chia nhóm theo bài, giới hạn số tiến trình để không làm treo máy. Không bỏ bớt test để chạy nhanh hơn.

| Tiêu chí trong `overview.md` | Cách kiểm tra |
| --- | --- |
| Nghe lại phát đúng câu đang hiện, không chồng tiếng | Playwright ghi lại lệnh phát và dừng |
| Tô chữ: vốt nhanh, tô ngược, đi tắt | Vitest và Playwright |
| Kéo làm được bằng hai lần chạm | Playwright, chạy cả hai cách |
| Dấu không bị cắt: Ắ Ấ Ộ Ự Ỵ | Ảnh chụp ba font, xem bằng mắt |
| Học khi mất mạng | Playwright ngắt mạng |
| Dung lượng và tốc độ | Script đo sau build; Playwright giả lập 4G |
| Không gửi dữ liệu ra ngoài | Playwright báo lỗi nếu có yêu cầu tới tên miền khác |
| Chrome, Edge, Safari | Chromium và WebKit của Playwright |

Phần Claude **không** tự xác nhận được, phải ghi rõ trong báo cáo: bé 5 tuổi tự chơi hết 8 bước; iPad và điện thoại Android thật; giọng đọc nghe đúng âm và đúng vùng miền; giáo viên duyệt từ vựng, cách đọc và thứ tự nét.

## Khi bị kẹt

| Tình huống | Làm gì |
| --- | --- |
| `edge-tts` bị chặn | Giảm còn 1 yêu cầu, giãn cách, làm phần khác rồi quay lại. Vẫn hỏng thì chỗ thiếu chạy im lặng, có chữ hiện trên bong bóng, và ghi danh sách thiếu |
| Không tải được hình | Vẽ SVG tạm, ghi lại |
| Rút khung xương ra nét xấu | Viết tay đường cong cho dạng đó |
| Thư viện không tương thích | Lùi về bản lớn liền trước, ghi lý do |
| Vượt mức dung lượng | Tách tệp, nén hình, cắt bớt ký tự font. Không tự nâng mức |
| Một test hỏng mãi | Tìm nguyên nhân. Không xóa hay nới test; nếu vẫn hỏng thì ghi thẳng vào báo cáo |

Chỉ dừng giữa chừng khi việc tiếp theo có thể mất dữ liệu, tốn tiền, cần tài khoản hoặc mật khẩu, hoặc bị chế độ quyền chặn.

# Bé vui khám phá chữ cái: tài liệu xây dựng web

Dec 24, 2026 · @Software DGP

Trang web giúp bé mầm non nhận mặt, nghe, đọc theo và tô 29 chữ cái qua 8 trò chơi ngắn cho mỗi chữ. Nên viết bằng TypeScript với Svelte 5, vẽ chữ bằng SVG, thu sẵn giọng đọc thành tệp và cho chạy cả khi mất mạng.

Nội dung để nhập liệu nằm ở ba thẻ riêng: Nội dung 29 chữ, Lời đọc và Prompt ảnh và nhạc.

## Phạm vi

Tách phần đánh vần khỏi phần làm quen chữ cái, vì trường mầm non không được dạy trước chương trình lớp 1.

| Phần             | Dành cho                             | Bé làm gì                                              | Mặc định           |
| ---------------- | ------------------------------------ | ------------------------------------------------------ | ------------------ |
| Khám phá chữ cái | Bé 4–6 tuổi, ở lớp hoặc ở nhà        | Nhận mặt chữ, nghe âm, đọc theo, tô nét, chơi trò chơi | Bật                |
| Bé tập đánh vần  | Bé sắp vào lớp 1, học cùng phụ huynh | Ghép âm, vần và thanh thành tiếng                      | Tắt, phụ huynh bật |

- Chương trình mầm non cho trẻ 5–6 tuổi có nội dung [tô, đồ nét chữ và sao chép chữ cái](https://caselaw.vn/van-ban-phap-luat/364454-van-ban-hop-nhat-so-01-vbhn-bgddt-ngay-13-04-2021-cua-bo-giao-duc-va-dao-tao-hop-nhat-thong-tu-ve-chuong-trinh-giao-duc-mam-non), nên phần đầu dùng được trong lớp.
- Việc ghép vần và đánh vần [để lại cho lớp 1](https://plo.vn/tphcm-cam-day-truoc-chuong-trinh-lop-1-cho-tre-mam-non-post786862.html). Tháng 7/2026, Bộ GD&ĐT [đề xuất phạt 10–20 triệu đồng](https://daidoanket.vn/tien-tieu-hoc-hieu-dung-de-khong-tao-ap-luc-cho-tre.html) với cơ sở mầm non dạy trước chương trình; cần kiểm tra lại quy định này trước khi bán cho trường.
- Trang web không có tài khoản, quảng cáo, chấm điểm hay thu âm giọng bé. Tiến độ chỉ lưu trên máy.

## Hành trình học

Bé chọn một nhà chữ, đi hết 8 bước rồi quay lại chọn chữ khác. Hai bước 7 và 8 chưa có trong ảnh mẫu, được suy ra từ biểu tượng kính lúp và đoàn tàu trên thanh tiến độ.

_Diagram: Mỗi chữ cái đi qua 8 bước rồi quay lại chọn chữ mới (Hành trình học một chữ cái · 8 bước)_

- Trang bìa
- Chọn nhà chữ (highlighted)
- Bé tập đánh vần (dashed)
- Làm quen
  - 1\. Ba dạng chữ · hoa, thường, viết tay
  - 2\. Nghe và đọc theo · nghe âm, bé đọc to
  - 3\. Từ và hình ảnh · chạm 4 thẻ hình
- Tập tô
  - 4\. Cấu tạo nét chữ · xem thứ tự từng nét
  - 5\. Tô chữ · đồ theo chấm
- Chơi
  - 6\. Nhà máy chữ cái · lắp nét thành chữ
  - 7\. Tìm chữ · soi kính lúp tìm chữ
  - 8\. Đoàn tàu chữ cái · xếp hình lên đúng toa
- Nhà chữ sáng đèn
- Trang bìa → Chọn nhà chữ
- Chọn nhà chữ ⇢ Bé tập đánh vần: phụ huynh bật
- Chọn nhà chữ → 1. Ba dạng chữ
- 1\. Ba dạng chữ → 2. Nghe và đọc theo
- 2\. Nghe và đọc theo → 3. Từ và hình ảnh
- 3\. Từ và hình ảnh → 4. Cấu tạo nét chữ
- 4\. Cấu tạo nét chữ → 5. Tô chữ
- 5\. Tô chữ → 6. Nhà máy chữ cái
- 6\. Nhà máy chữ cái → 7. Tìm chữ
- 7\. Tìm chữ → 8. Đoàn tàu chữ cái
- 8\. Đoàn tàu chữ cái → Nhà chữ sáng đèn
- Nhà chữ sáng đèn → Chọn nhà chữ

Mỗi bước xong được một ngôi sao trên thanh tiến độ. Bé bỏ qua được mọi bước, và lần sau mở lại đúng bước đang dở.

29 chữ chia thành 14 bài theo thứ tự bảng chữ cái, khớp với bài L – M trong ảnh mẫu: A Ă Â, B C, D Đ, E Ê, G H, I K, L M, N O, Ô Ơ, P Q, R S, T U, Ư V, X Y.

## Chi tiết từng màn hình

Mỗi màn hình có một việc duy nhất và mascot luôn đọc to việc đó, vì bé chưa biết đọc. Ví dụ dưới đây dùng chữ M.

| Màn hình            | Bé làm gì                                                           | Giọng đọc                                                          | Xong khi                                  |
| ------------------- | ------------------------------------------------------------------- | ------------------------------------------------------------------ | ----------------------------------------- |
| Trang bìa           | Chạm nút Bắt đầu; cú chạm này cũng mở khóa âm thanh của trình duyệt | “Xin chào! Hôm nay chúng mình cùng khám phá chữ lờ và chữ mờ nhé!” | Bé chạm nút                               |
| Chọn nhà chữ        | Chạm một ngôi nhà                                                   | “Con muốn vào nhà chữ nào?”                                        | Bé chạm nhà                               |
| 1. Ba dạng chữ      | Chạm từng thẻ in hoa, in thường, viết tay                           | “Đây là chữ mờ. Chữ mờ có ba cách viết đấy!”                       | Nghe đủ 3 thẻ                             |
| 2. Nghe và đọc theo | Nghe âm, đọc to trong 3 giây chờ, nghe lại                          | “Mờ”, rồi “Con đọc nào!”                                           | Qua 2 lượt nghe và đọc                    |
| 3. Từ và hình ảnh   | Chạm 4 thẻ; chữ hiện đủ khi chạm                                    | “Máy bay”                                                          | Mở đủ 4 thẻ                               |
| 4. Cấu tạo nét chữ  | Xem từng nét chạy, chạm nét để xem lại                              | “Nét thẳng đứng, nét xiên trái…”                                   | Chạy hết các nét                          |
| 5. Tô chữ           | Đặt ngón vào chấm xanh, đồ theo chấm                                | “Con đặt ngón tay vào chấm xanh và đồ theo nét đứt nhé!”           | Tô xong 1 dạng chữ; 2 dạng còn lại tùy bé |
| 6. Nhà máy chữ cái  | Kéo hoặc chạm nét trên băng chuyền để lắp chữ                       | “Đúng rồi!”                                                        | Lắp xong 3 dạng chữ                       |
| 7. Tìm chữ          | Di kính lúp trong tranh, chạm chữ M đang trốn                       | “Con tìm giúp bạn 5 chữ mờ nhé!”                                   | Tìm đủ 5 chữ                              |
| 8. Đoàn tàu chữ cái | Xếp 6 hình vào toa L hoặc toa M                                     | “Bạn này lên toa nào nhỉ?”                                         | Tàu chạy khi đủ 6 hình                    |

Các màn hình dùng chung những quy tắc này:

- **Kéo được thì chạm cũng được.** Trẻ 3–5 tuổi [khó kéo đúng vào một điểm nhỏ](https://www.nngroup.com/articles/children-ux-physical-development/), nên bé có thể chạm mảnh rồi chạm ô đích. Mảnh tự hút vào ô khi đến gần.
- **Làm sai không bị phạt.** Mảnh lắc nhẹ rồi về chỗ cũ, giọng đọc gợi ý lại. Sai 2 lần thì ô đúng sáng lên.
- **Bé dừng lâu thì được nhắc.** Sau 8 giây không chạm, mascot chỉ vào chỗ cần chạm và đọc lại lời dẫn.
- **Nút chung** gồm Trang chủ, Quay lại, Nghe lại, Tắt nhạc, Tắt tiếng. Trang dành cho phụ huynh mở bằng cách nhấn giữ 3 giây.

### Bố cục tham chiếu

Mười ảnh mẫu xếp theo đúng thứ tự hành trình.

_Image: Mười màn hình mẫu từ trang bìa đến bước 6_

### Điểm nên sửa so với ảnh mẫu

- Bước 2: bong bóng lời thoại che mũ và tai thỏ; chữ “Con đọc nào!” đè lên cây cam; nút Tiếp tục che một phần nút Làm lại.
- Bước 4: số thứ tự nét 2 đè lên số 1 vì hai nét bắt đầu cùng một điểm. Đặt số lệch ra ngoài thân chữ.
- Chữ trắng trên nền cam chỉ đạt tương phản 2,05:1. Đổi sang chữ tím đậm để đạt 6,2:1.
- Nút loa rộng khoảng 1 cm trên máy tính bảng 10 inch, bằng một nửa mức nên có.

## Thiết kế

Phong cách là tranh cắt giấy dán: nền trời và đồi cỏ, thẻ giấy có băng dính, viền răng cưa, bóng đổ nhẹ. Mỗi chữ cái có một màu riêng dùng xuyên suốt 8 bước.

### Màu

Mã màu lấy từ ảnh mẫu.

| Màu       | Mã      | Dùng cho                   |
| --------- | ------- | -------------------------- |
| Xanh trời | #71C2ED | Nền trên                   |
| Xanh cỏ   | #7FCB55 | Đồi, cỏ                    |
| Kem       | #FAEED4 | Bảng tiêu đề, nút phụ      |
| Giấy      | #FBF6EC | Thẻ chữ, bong bóng         |
| Tím đậm   | #3A2A55 | Chữ, nút Tiếp tục          |
| Cam       | #FF9F1C | Chữ M, nút chính của chữ M |
| Xanh lá   | #43B05C | Chữ L                      |
| Hồng      | #E56177 | Nút Bắt đầu, nhấn mạnh     |
| Tím nhạt  | #8E73C7 | Nút Xem mẫu                |

Bốn màu nét chữ, theo thứ tự viết: đỏ #E85A71, xanh dương #4E97C2, xanh lá #3FA266, tím #8E72C9.

### Font chữ

Dùng ba font miễn phí theo giấy phép OFL; cả ba đã được kiểm tra đủ dấu tiếng Việt. Mali giống kiểu chữ trong ảnh mẫu nhất.

| Font                                                           | Dùng cho                          | Dung lượng tải |
| -------------------------------------------------------------- | --------------------------------- | -------------- |
| [Mali 600](https://fonts.google.com/specimen/Mali)             | Tiêu đề, bong bóng, nút           | 24 KB          |
| [Andika 700](https://fonts.google.com/specimen/Andika)         | Chữ mẫu in hoa, in thường, thẻ từ | 28 KB          |
| [Playwrite VN](https://fonts.google.com/specimen/Playwrite+VN) | Chữ mẫu viết tay                  | 71 KB          |

_Image: So sánh chữ cái tiếng Việt trong các font Mali, Andika, Playwrite VN và Baloo 2_

- Playwrite VN dựng theo [mẫu chữ viết tiểu học ban hành năm 2002](https://fontsource.org/fonts/playwrite-vn/about), nên bé không phải học lại dáng chữ khi vào lớp 1.
- Baloo 2 và Nunito đẹp nhưng chữ a có hai tầng, khác chữ a bé viết. Không dùng hai font này cho chữ mẫu.

### Kích thước

- Vẽ trên khung 1920 × 1080 rồi co giãn theo màn hình. Màn hình dọc thì hiện hình mascot xoay máy.
- Mọi nút dành cho bé rộng ít nhất [2 × 2 cm](https://www.nngroup.com/articles/children-ux-physical-development/), khoảng 180 đơn vị trên khung này khi xem bằng máy tính bảng 10 inch.
- Nút Trang chủ, Tắt nhạc, Tắt tiếng dành cho người lớn nên có thể nhỏ hơn và nằm sát góc.

### Mascot

Mascot là thỏ Bông: thỏ trắng, yếm xanh, khăn vàng, ba lô hình bút chì. Nếu bạn không sở hữu hình thỏ thám tử trong ảnh mẫu, hãy dùng nhân vật riêng này để tránh vướng bản quyền.

| Tư thế            | Khi nào                 |
| ----------------- | ----------------------- |
| Vẫy tay           | Trang bìa, chọn nhà chữ |
| Đang nói          | Đọc lời dẫn             |
| Đưa tay lên tai   | Chờ bé đọc              |
| Chỉ tay sang phải | Gợi ý chỗ cần chạm      |
| Cầm bút chì       | Bước 4 và 5             |
| Đội mũ thợ        | Bước 6                  |
| Nhảy lên vui mừng | Hoàn thành              |
| Nghĩ ngợi         | Bé làm chưa đúng        |

Mỗi tư thế là một ảnh WebP. Nhịp thở, lắc lư và nhảy làm bằng CSS, nên mascot sống động mà không cần tải thêm thư viện.

## Công nghệ

Dùng TypeScript, Svelte 5 và Vite, xuất ra trang tĩnh. Lựa chọn này tải nhẹ nhất trong các phương án dưới đây mà vẫn đủ cho mọi hiệu ứng trong ảnh mẫu.

| Phương án                      | Tải ban đầu | Nhận xét                                                                             |
| ------------------------------ | ----------- | ------------------------------------------------------------------------------------ |
| [Svelte 5](https://svelte.dev) | 20 KB       | Chọn. Có sẵn chuyển động, chữ và nút vẫn là HTML/SVG sắc nét                         |
| React 19                       | 59 KB       | Dùng được nếu nhóm đã quen React                                                     |
| Phaser 4                       | 343 KB      | Hợp game nhiều vật thể di chuyển; thừa với bài học dạng thẻ                          |
| Rive cho mascot                | 888 KB      | Đẹp nhưng nặng; [bản miễn phí](https://rive.app/pricing) hiện màn hình chào của Rive |

Dung lượng đo ngày 24/12/2026: ứng dụng tối thiểu, đóng gói bằng esbuild, nén Brotli.

_Diagram: Nội dung chuẩn bị sẵn nên trang chạy không cần máy chủ (Kiến trúc trang web · nội dung, đóng gói, trình duyệt)_

- Chuẩn bị một lần
  - letters.json · 29 chữ, từ vựng, thứ tự nét
  - Nét chữ SVG · đường tâm nét của · 87 dạng chữ
  - Hình WebP · mascot, nền, 107 hình từ vựng
  - Âm thanh MP3 · giọng đọc, nhạc, tiếng động
- Vite đóng gói, chia tệp theo từng bài
- CDN phát tệp tĩnh, không có backend
- Trên máy của bé
  - Service worker lưu bài đã mở để học khi mất mạng
  - Màn hình Svelte (highlighted) · 8 bước học, chuyển động CSS
  - Bộ tô chữ · so ngón tay với · đường tâm nét
  - Bộ âm thanh · Howler, hạ nhạc khi có giọng đọc
  - Tiến độ · localStorage, chỉ · nằm trên máy này
- Chuẩn bị một lần → Vite đóng gói, chia tệp theo từng bài
- Vite đóng gói, chia tệp theo từng bài → CDN phát tệp tĩnh, không có backend
- CDN phát tệp tĩnh, không có backend → Trên máy của bé

Mọi nội dung nằm trong tệp tĩnh, nên thêm chữ mới chỉ cần thêm dữ liệu, hình và âm thanh, không sửa mã.

### Giới hạn dung lượng và tốc độ

| Hạng mục                           | Mức tối đa |
| ---------------------------------- | ---------- |
| Lần mở đầu tiên, chưa kể nhạc      | 400 KB     |
| JavaScript lần đầu                 | 60 KB      |
| Một chữ cái, gồm hình và giọng đọc | 1,5 MB     |
| Nhạc nền, tải sau cùng             | 1 MB       |
| Hiện trang bìa trên mạng 4G        | 2,5 giây   |

- Tải trước bước kế tiếp trong khi bé đang chơi bước hiện tại.
- Chỉ chuyển động bằng `transform` và `opacity`. Đồi, mây và cây là SVG tĩnh.
- Tắt hiệu ứng trang trí khi máy bật chế độ giảm chuyển động.

### Cấu trúc dự án

```text
src/
  data/letters.json      29 chữ: từ vựng, màu, nét
  lib/tracer.ts          bộ tô chữ
  lib/audio.ts           giọng đọc, nhạc, tiếng động
  lib/progress.ts        tiến độ trong localStorage
  components/            Mascot, SpeechBubble, PaperCard, BigButton, ProgressDots
  screens/               Cover, Houses, Forms, Listen, Words, Strokes, Trace, Factory, Find, Train
public/
  img/words/meo.webp     hình từ vựng
  img/mascot/vay-tay.webp
  audio/vi/m/am.mp3      âm "mờ"
  audio/vi/tu/meo.mp3    từ "mèo"
```

### Dữ liệu một chữ

```json
{
  "id": "l",
  "sound": "lờ",
  "color": "#43B05C",
  "words": ["la", "le", "luoc", "leu"],
  "forms": {
    "inHoa": {
      "strokes": [
        { "name": "Nét thẳng đứng", "d": "M300 160 V840" },
        { "name": "Nét thẳng ngang", "d": "M300 840 H680" }
      ]
    }
  }
}
```

Font chỉ có viền chữ, không có đường tâm nét. Phải vẽ tay đường tâm cho 87 dạng chữ (29 chữ × 3 dạng) trong Figma hoặc Inkscape, đặt font làm nền để can theo. Đây là phần việc tốn công nhất.

### Bộ tô chữ

Lấy điểm dọc đường tâm bằng `getPointAtLength`, cách nhau 10 đơn vị, rồi chỉ cho tiến khi ngón tay đi đúng thứ tự.

```ts
type Pt = { x: number; y: number };

export function makeTracer(points: Pt[], tol = 45, look = 3) {
  let i = 0;
  let last: Pt | null = null;
  const near = (p: Pt, x: number, y: number, r: number) =>
    Math.hypot(p.x - x, p.y - y) <= r;
  const step = (x: number, y: number) => {
    for (let k = Math.min(i + look, points.length - 1); k > i; k--)
      if (near(points[k], x, y, tol)) {
        i = k;
        return;
      }
  };
  return {
    // bé nhấc tay rồi đặt lại gần chỗ dừng thì tô tiếp được
    down(x: number, y: number) {
      last = near(points[i], x, y, tol * 1.5) ? { x, y } : null;
      return last !== null;
    },
    // trả về tiến độ 0..1; chia nhỏ quãng đường khi bé vốt nhanh
    move(x: number, y: number) {
      if (last) {
        const { x: ax, y: ay } = last;
        const n = Math.max(1, Math.ceil(Math.hypot(x - ax, y - ay) / 8));
        for (let s = 1; s <= n; s++)
          step(ax + ((x - ax) * s) / n, ay + ((y - ay) * s) / n);
        last = { x, y };
      }
      return i / (points.length - 1);
    },
  };
}
```

Thuật toán đã chạy thử với các tình huống vốt nhanh, tô ngược, đi tắt, nhấc tay giữa chừng và chữ O khép kín. `tol` càng lớn càng dễ; bắt đầu với 45 rồi chỉnh khi cho bé dùng thử.

## Giọng đọc và nhạc nền

Toàn bộ lời đọc được tạo sẵn thành tệp MP3, không dùng giọng đọc có sẵn của trình duyệt, vì mỗi máy có giọng khác nhau và nhiều máy không có tiếng Việt.

| Nhóm lời đọc                            | Số tệp  |
| --------------------------------------- | ------- |
| Câu riêng của từng chữ (29 chữ × 9 câu) | 261     |
| Từ vựng                                 | 107     |
| Lời chào của 14 bài                     | 14      |
| Tên nét chữ                             | 18      |
| Lời dẫn và lời khen chung               | 18      |
| Phần đánh vần                           | 19      |
| **Tổng**                                | **437** |

- **Bản thử:** tạo bằng [Vbee AIVoice](https://vbee.vn/) hoặc [FPT.AI](https://fpt.ai/tts), tốc độ chậm hơn bình thường một chút. Kiểm tra quyền dùng thương mại của gói đã mua.
- **Bản chính:** thu một cô giáo mầm non đọc cả 437 câu. Không trộn giọng người với giọng máy. Giữ nguyên tên tệp thì thay giọng không phải sửa mã.
- **Cách đọc:** đọc theo âm (bờ, lờ, mờ), không đọc theo tên chữ (bê, e-lờ, em-mờ).
- **Định dạng:** MP3 một kênh, 64 kbps, cắt khoảng lặng đầu tệp để chạm là nghe ngay.

Nhạc nền là nhạc không lời, ukulele hoặc đàn marimba, 70–90 nhịp mỗi phút, lặp 60–90 giây. Phát ở 25% âm lượng và hạ còn 8% khi có giọng đọc. Ở bước 2, nhạc tắt hẳn để bé nghe rõ âm.

## Tài nguyên có sẵn

Gần như toàn bộ hình từ vựng tải được miễn phí: 98 trong 107 từ có hình trong bộ Fluent Emoji của Microsoft. Trong đó 92 hình dùng ngay, 6 hình chưa đúng nghĩa, nên cần tạo thêm 15 hình bằng AI.

| Tài nguyên                                                       | Dùng cho                                                                 | Giấy phép                          |
| ---------------------------------------------------------------- | ------------------------------------------------------------------------ | ---------------------------------- |
| [Fluent Emoji 3D](https://github.com/microsoft/fluentui-emoji)   | Hình từ vựng, trung bình 5 KB mỗi hình sau khi nén WebP                  | MIT                                |
| [Kenney](https://kenney.nl/support)                              | Nút, khung, tiếng chạm, tiếng khen                                       | CC0, không cần ghi nguồn           |
| [Pixabay](https://pixabay.com/service/license-summary/)          | Nhạc nền, tranh phụ; tìm “kids ukulele”, “playful marimba”               | Miễn phí, không bán lại nguyên bản |
| [Lucide](https://lucide.dev)                                     | Biểu tượng nhà, loa, mũi tên, con mắt                                    | ISC                                |
| [canvas-confetti](https://www.npmjs.com/package/canvas-confetti) | Pháo giấy khi hoàn thành, 4 KB                                           | ISC                                |
| [Howler](https://howlerjs.com)                                   | Phát giọng đọc và nhạc, 9 KB                                             | MIT                                |
| [vite-plugin-pwa](https://vite-pwa-org.netlify.app)              | Học khi mất mạng                                                         | MIT                                |
| [Fontsource](https://fontsource.org)                             | Mali, Andika, Playwrite VN                                               | OFL                                |
| [LottieFiles](https://lottiefiles.com/page/license)              | Hiệu ứng phụ, chỉ lấy khi thật cần vì trình phát nặng thêm khoảng 400 KB | Dùng thương mại được               |

Tạo dự án và cài thư viện:

```bash
npm create vite@latest be-hoc-chu -- --template svelte-ts
cd be-hoc-chu
npm install howler canvas-confetti @lucide/svelte \
  @fontsource/mali @fontsource/andika @fontsource-variable/playwrite-vn
npm install -D vite-plugin-pwa @types/howler @playwright/test
```

Kéo thả viết trực tiếp bằng Pointer Events, không cần thư viện. Giữ tệp giấy phép của các bộ MIT, ISC và OFL trong dự án, và ghi nguồn ở trang dành cho phụ huynh.

### Hình từ vựng tải sẵn

Dưới đây là 98 hình khớp với bảng từ vựng. Sáu hình nên vẽ lại là Nón, Cỏ, Quýt, Én, Tủ và Mứt.

_Image: 98 hình Fluent Emoji kèm từ tiếng Việt_

## Kế hoạch và nghiệm thu

Làm trọn bài L – M trước, cho bé dùng thử, rồi mới nhân ra 14 bài.

1. **Bài mẫu L – M:** đủ 8 bước, giọng máy, hình có sẵn. Cho 3–5 bé chơi thử và ghi lại chỗ bé bị kẹt.
2. **Duyệt nội dung:** giáo viên mầm non hoặc lớp 1 duyệt từ vựng, cách đọc và thứ tự nét của 29 chữ.
3. **Nhân rộng:** vẽ 87 dạng chữ, lắp đủ 14 bài, bật học khi mất mạng.
4. **Thu giọng thật:** thay 437 tệp giọng máy.
5. **Phần đánh vần:** làm sau cùng, chỉ mở khi phụ huynh bật.

### Tiêu chí nghiệm thu

- [ ] Một bé 5 tuổi tự đi hết 8 bước mà người lớn không phải chỉ
- [ ] Mọi lời dẫn đều có giọng đọc, và nút Nghe lại phát đúng câu đang hiện
- [ ] Chạm liên tục nhiều thẻ: giọng cũ dừng ngay, không chồng tiếng
- [ ] Tô chữ: vốt nhanh vẫn nhận; tô ngược hoặc đi tắt thì không được tính
- [ ] Mọi thao tác kéo đều làm được bằng hai lần chạm
- [ ] Dấu tiếng Việt không bị cắt ở các chữ Ắ, Ấ, Ộ, Ự, Ỵ
- [ ] Mở bài, tắt mạng, bài vẫn chạy đủ hình và tiếng
- [ ] Đúng giới hạn dung lượng và tốc độ ở phần Công nghệ
- [ ] Chạy đúng trên Safari iPad, Chrome Android, Chrome và Edge trên máy tính
- [ ] Không gửi dữ liệu nào của bé ra ngoài

### Việc cần bạn chốt

- Trang dùng cho trường mầm non hay cho gia đình? Nếu cho trường, nên bỏ hẳn phần đánh vần khỏi bản đó.
- Giọng đọc miền Bắc hay miền Nam?
- Bạn có quyền dùng hình thỏ trong ảnh mẫu không, hay chuyển sang thỏ Bông?

## Nguồn tham khảo

- [Văn bản hợp nhất 01/VBHN-BGDĐT năm 2021](https://caselaw.vn/van-ban-phap-luat/364454-van-ban-hop-nhat-so-01-vbhn-bgddt-ngay-13-04-2021-cua-bo-giao-duc-va-dao-tao-hop-nhat-thong-tu-ve-chuong-trinh-giao-duc-mam-non): Chương trình giáo dục mầm non
- [Báo Pháp Luật TP.HCM](https://plo.vn/tphcm-cam-day-truoc-chuong-trinh-lop-1-cho-tre-mam-non-post786862.html): cấm dạy trước chương trình lớp 1
- [Báo Đại Đoàn Kết, 24/07/2026](https://daidoanket.vn/tien-tieu-hoc-hieu-dung-de-khong-tao-ap-luc-cho-tre.html): đề xuất mức phạt
- [Luật Minh Khuê](https://luatminhkhue.vn/mau-chu-viet-chuan-cua-bo-giao-duc-va-dao-tao.aspx): độ cao các chữ cái
- [HoaTieu](https://hoatieu.vn/bieu-mau/tong-hop-net-chu-co-ban-va-chu-cai-cho-hoc-sinh-lop-1-tap-viet-128024): các nét cơ bản và nhóm chữ
- [Nielsen Norman Group](https://www.nngroup.com/articles/children-ux-physical-development/): thao tác chạm và kéo của trẻ nhỏ
- [Fontsource, Playwrite VN](https://fontsource.org/fonts/playwrite-vn/about): mẫu chữ viết tiểu học Việt Nam
- [Rive](https://rive.app/pricing): gói miễn phí và trả phí
- Giấy phép: [Kenney](https://kenney.nl/support), [Pixabay](https://pixabay.com/service/license-summary/), [LottieFiles](https://lottiefiles.com/page/license)

# Nội dung 29 chữ cái

Bảng dưới đây là bản nháp để nhập vào `letters.json`. Giáo viên cần duyệt trước khi thu giọng và vẽ nét, nhất là cách đọc K, P, Q, Y.

## Âm đọc và từ vựng

Mỗi chữ có 4 từ, tổng cộng 107 từ khác nhau. Từ có dấu \* chỉ chứa chữ đó chứ không bắt đầu bằng chữ đó, vì có ít từ dễ vẽ hơn. Danh sách tránh các âm ghép ch, gh, kh, ng, nh, ph, th, tr ở đầu từ, trừ những từ có dấu \*.

| Chữ | Âm đọc | Từ và hình                      |
| --- | ------ | ------------------------------- |
| A a | a      | Áo, Ao cá, Ảnh, Anh trai        |
| Ă ă | á      | Ăng-ten, Ăn cơm, Rắn\*, Khăn\*  |
| Â â | ớ      | Ấm trà, Âm nhạc, Cây\*, Cân\*   |
| B b | bờ     | Bò, Bóng, Bánh, Bướm            |
| C c | cờ     | Cá, Cua, Cam, Cờ                |
| D d | dờ     | Dê, Dừa, Dứa, Dép               |
| Đ đ | đờ     | Đèn, Đu đủ, Đàn, Đồng hồ        |
| E e | e      | Em bé, Én, Xe\*, Kem\*          |
| Ê ê | ê      | Ếch, Bê\*, Dế\*, Ghế\*          |
| G g | gờ     | Gà, Gấu, Gối, Gương             |
| H h | hờ     | Hoa, Hổ, Hộp quà, Hồ            |
| I i | i      | Bi\*, Vịt\*, Tim\*, Chim\*      |
| K k | ca     | Kéo, Kẹo, Kem, Kiến             |
| L l | lờ     | Lá, Lê, Lược, Lều               |
| M m | mờ     | Mèo, Mũ, Mẹ, Máy bay            |
| N n | nờ     | Nơ, Nấm, Nến, Nón               |
| O o | o      | Ong, Thỏ\*, Cỏ\*, Nho\*         |
| Ô ô | ô      | Ô tô, Ốc sên, Ổ khóa, Ống hút   |
| Ơ ơ | ơ      | Ớt, Bơ\*, Nơ\*, Cờ\*            |
| P p | pờ     | Pin, Pi-a-nô, Cặp\*, Dép\*      |
| Q q | quờ    | Quạt, Quần, Quà, Quýt           |
| R r | rờ     | Rùa, Rắn, Răng, Rổ              |
| S s | sờ     | Sao, Sữa, Sách, Sóc             |
| T t | tờ     | Tôm, Táo, Tai, Tủ               |
| U u | u      | Ủng, Mũ\*, Tủ\*, Đu đủ\*        |
| Ư ư | ư      | Sư tử\*, Thư\*, Trứng\*, Mứt\*  |
| V v | vờ     | Voi, Vịt, Ví, Váy               |
| X x | xờ     | Xe đạp, Xoài, Xô, Xúc xích      |
| Y y | i dài  | Y tá, Yếm, Chim yến\*, Yên ngựa |

## Cấu tạo nét

Dấu phẩy là nhấc tay sang nét mới, dấu cộng là viết liền không nhấc tay. Nét xiên trái đi từ trên trái xuống dưới phải, nét xiên phải thì ngược lại, giống ảnh mẫu.

Cột cuối là chiều cao chữ viết tay tính theo đơn vị; 1 đơn vị bằng 2 ô li ([nguồn](https://luatminhkhue.vn/mau-chu-viet-chuan-cua-bo-giao-duc-va-dao-tao.aspx)).

| Chữ | In hoa                                       | In thường                        | Viết tay                                          | Cao  |
| --- | -------------------------------------------- | -------------------------------- | ------------------------------------------------- | ---- |
| A   | xiên phải, xiên trái, thẳng ngang            | cong kín, thẳng đứng             | cong kín, móc ngược                               | 1    |
| Ă   | như A, nét cong nhỏ                          | như a, nét cong nhỏ              | như a, nét cong nhỏ                               | 1    |
| Â   | như A, dấu mũ                                | như a, dấu mũ                    | như a, dấu mũ                                     | 1    |
| B   | thẳng đứng, cong hở trái + cong hở trái      | thẳng đứng, cong kín             | khuyết xuôi + móc ngược + vòng xoắn               | 2,5  |
| C   | cong hở phải                                 | cong hở phải                     | cong hở phải                                      | 1    |
| D   | thẳng đứng, cong hở trái                     | cong kín, thẳng đứng             | cong kín, móc ngược                               | 2    |
| Đ   | như D, thẳng ngang                           | như d, thẳng ngang               | như d, thẳng ngang                                | 2    |
| E   | thẳng đứng, thẳng ngang ×3                   | thẳng ngang + cong hở phải       | cong hở trái + cong hở phải                       | 1    |
| Ê   | như E, dấu mũ                                | như e, dấu mũ                    | như e, dấu mũ                                     | 1    |
| G   | cong hở phải, thẳng ngang                    | cong kín, móc ngược              | cong kín, khuyết ngược                            | 2,5  |
| H   | thẳng đứng, thẳng đứng, thẳng ngang          | thẳng đứng, móc xuôi             | khuyết xuôi, móc hai đầu                          | 2,5  |
| I   | thẳng đứng                                   | thẳng đứng, chấm                 | hất + móc ngược, chấm                             | 1    |
| K   | thẳng đứng, xiên phải, xiên trái             | thẳng đứng, xiên phải, xiên trái | khuyết xuôi, cong hở trái + vòng xoắn + móc ngược | 2,5  |
| L   | thẳng đứng, thẳng ngang                      | thẳng đứng                       | khuyết xuôi + móc ngược                           | 2,5  |
| M   | thẳng đứng, xiên trái, xiên phải, thẳng đứng | thẳng đứng, móc xuôi, móc xuôi   | móc xuôi, móc xuôi, móc hai đầu                   | 1    |
| N   | thẳng đứng, xiên trái, thẳng đứng            | thẳng đứng, móc xuôi             | móc xuôi, móc hai đầu                             | 1    |
| O   | cong kín                                     | cong kín                         | cong kín                                          | 1    |
| Ô   | cong kín, dấu mũ                             | cong kín, dấu mũ                 | cong kín, dấu mũ                                  | 1    |
| Ơ   | cong kín, nét râu                            | cong kín, nét râu                | cong kín, nét râu                                 | 1    |
| P   | thẳng đứng, cong hở trái                     | thẳng đứng, cong kín             | hất, thẳng đứng, móc hai đầu                      | 2    |
| Q   | cong kín, xiên trái                          | cong kín, thẳng đứng             | cong kín, thẳng đứng                              | 2    |
| R   | thẳng đứng, cong hở trái, xiên trái          | thẳng đứng, hất                  | hất + vòng xoắn + móc ngược                       | 1,25 |
| S   | cong hở phải + cong hở trái                  | cong hở phải + cong hở trái      | hất + vòng xoắn + cong hở trái                    | 1,25 |
| T   | thẳng ngang, thẳng đứng                      | thẳng đứng, thẳng ngang          | hất + móc ngược, thẳng ngang                      | 1,5  |
| U   | móc ngược, thẳng đứng                        | móc ngược, thẳng đứng            | hất + móc ngược + móc ngược                       | 1    |
| Ư   | như U, nét râu                               | như u, nét râu                   | như u, nét râu                                    | 1    |
| V   | xiên trái, xiên phải                         | xiên trái, xiên phải             | móc hai đầu + vòng xoắn                           | 1    |
| X   | xiên trái, xiên phải                         | xiên trái, xiên phải             | cong hở trái, cong hở phải                        | 1    |
| Y   | xiên trái, xiên phải, thẳng đứng             | xiên trái, xiên phải             | hất + móc ngược + khuyết ngược                    | 2,5  |

Chữ viết tay ở đây là chữ thường. Chữ viết hoa kiểu viết tay nhiều nét lượn khó, nên để dành cho lớp 1.

## Bé tập đánh vần

Trò chơi là đoàn tàu ba toa: toa âm đầu, toa vần, toa thanh. Bé kéo đủ toa thì tàu chạy, giọng đọc đánh vần chậm rồi đọc trơn cả tiếng.

Một tiếng chỉ mở khi bé đã học xong các chữ trong tiếng đó. Bản đầu có 12 tiếng, đều dùng lại hình ở bảng từ vựng.

| Tiếng | Cách đánh vần            |
| ----- | ------------------------ |
| dê    | dờ – ê – dê              |
| lê    | lờ – ê – lê              |
| nơ    | nờ – ơ – nơ              |
| cá    | cờ – a – ca – sắc – cá   |
| lá    | lờ – a – la – sắc – lá   |
| ví    | vờ – i – vi – sắc – ví   |
| bò    | bờ – o – bo – huyền – bò |
| gà    | gờ – a – ga – huyền – gà |
| hổ    | hờ – ô – hô – hỏi – hổ   |
| tủ    | tờ – u – tu – hỏi – tủ   |
| mũ    | mờ – u – mu – ngã – mũ   |
| mẹ    | mờ – e – me – nặng – mẹ  |

Sáu thanh được giới thiệu bằng một tiếng quen: ma, má, mà, mả, mã, mạ. Khi đọc, mascot đưa tay theo hướng của thanh: má đi lên, mà đi xuống.

# Lời đọc

Có 437 tệp cần tạo, đặt trong `public/audio/vi/`. Tên tệp không dấu, viết thường, nối bằng gạch ngang.

Giọng nữ ấm, chậm, vui, nghỉ nửa giây giữa hai câu. Gọi bé là “con”, mascot xưng “bạn” hoặc “mình”.

## Câu riêng của từng chữ: 261 tệp

Thay `mờ` bằng âm đọc của chữ đang học, lấy ở bảng âm đọc.

| Tệp                 | Lời đọc                                           |
| ------------------- | ------------------------------------------------- |
| m/am.mp3            | Mờ                                                |
| m/gioi-thieu.mp3    | Đây là chữ mờ. Chữ mờ có ba cách viết đấy!        |
| m/in-hoa.mp3        | Chữ mờ in hoa                                     |
| m/in-thuong.mp3     | Chữ mờ in thường                                  |
| m/viet-tay.mp3      | Chữ mờ viết tay                                   |
| m/lap-in-thuong.mp3 | Tuyệt vời! Bây giờ mình lắp chữ mờ in thường nhé! |
| m/lap-viet-tay.mp3  | Giỏi quá! Còn chữ mờ viết tay nữa thôi!           |
| m/tim-chu.mp3       | Con tìm giúp bạn 5 chữ mờ nhé!                    |
| m/ket-thuc.mp3      | Hoan hô! Con đã làm quen với chữ mờ rồi!          |

Thư mục của chữ có dấu: `a`, `aw` (ă), `aa` (â), `d`, `dd` (đ), `e`, `ee` (ê), `o`, `oo` (ô), `ow` (ơ), `u`, `uw` (ư).

## Từ vựng: 107 tệp

Đọc trơn từng từ, ví dụ `tu/meo.mp3` đọc “Mèo”. Sáu cặp từ trùng tên khi bỏ dấu nên phải thêm số, áp dụng cho cả tệp hình:

| Tệp số 1   | Tệp số 2   |
| ---------- | ---------- |
| bo-1: bò   | bo-2: bơ   |
| co-1: cờ   | co-2: cỏ   |
| de-1: dê   | de-2: dế   |
| dua-1: dừa | dua-2: dứa |
| ho-1: hổ   | ho-2: hồ   |
| keo-1: kéo | keo-2: kẹo |

## Lời chào của 14 bài: 14 tệp

`bai/l-m.mp3`: “Xin chào! Hôm nay chúng mình cùng khám phá chữ lờ và chữ mờ nhé!”

## Tên nét chữ: 18 tệp

| Nhóm       | Lời đọc                                                              |
| ---------- | -------------------------------------------------------------------- |
| Nét thẳng  | Nét thẳng đứng · Nét thẳng ngang · Nét xiên trái · Nét xiên phải     |
| Nét cong   | Nét cong kín · Nét cong hở phải · Nét cong hở trái                   |
| Nét móc    | Nét móc xuôi · Nét móc ngược · Nét móc hai đầu                       |
| Nét khuyết | Nét khuyết xuôi · Nét khuyết ngược                                   |
| Nét phụ    | Nét hất · Nét vòng xoắn · Nét chấm · Nét râu · Dấu mũ · Nét cong nhỏ |

## Lời dẫn và lời khen chung: 18 tệp

| Tệp                 | Lời đọc                                                |
| ------------------- | ------------------------------------------------------ |
| chung/chon-nha.mp3  | Con muốn vào nhà chữ nào?                              |
| chung/nghe-doc.mp3  | Con hãy nghe và thử đọc cùng bạn nhé!                  |
| chung/doc-nao.mp3   | Con đọc nào!                                           |
| chung/cham-hinh.mp3 | Con chạm vào từng hình để nghe tên nhé!                |
| chung/xem-net.mp3   | Con xem bạn viết từng nét nhé!                         |
| chung/to-chu.mp3    | Con đặt ngón tay vào chấm xanh và đồ theo nét đứt nhé! |
| chung/net-tiep.mp3  | Con nhấc tay lên, mình viết nét tiếp theo nhé!         |
| chung/lap-net.mp3   | Con chọn nét còn thiếu để lắp vào chữ nhé!             |
| chung/len-tau.mp3   | Mỗi bạn lên đúng toa của mình nhé!                     |
| chung/toa-nao.mp3   | Bạn này lên toa nào nhỉ?                               |
| chung/dung-roi.mp3  | Đúng rồi!                                              |
| chung/gioi-qua.mp3  | Giỏi quá!                                              |
| chung/tuyet-voi.mp3 | Tuyệt vời!                                             |
| chung/lam-tot.mp3   | Con làm tốt lắm!                                       |
| chung/thu-lai.mp3   | Gần đúng rồi, con thử lại nhé!                         |
| chung/cho-sang.mp3  | Con chạm vào chỗ đang sáng nhé!                        |
| chung/xoay-may.mp3  | Con xoay ngang máy nhé!                                |
| chung/nghi-tay.mp3  | Con nghỉ mắt một chút rồi mình chơi tiếp nhé!          |

## Phần đánh vần: 19 tệp

- 1 câu dẫn: “Con kéo các toa lại gần nhau để ghép thành tiếng nhé!”
- 12 câu đánh vần trong bảng 12 tiếng
- 6 thanh: thanh ngang, sắc, huyền, hỏi, ngã, nặng

# Prompt tạo ảnh và nhạc

Các prompt viết bằng tiếng Anh vì phần lớn công cụ tạo ảnh hiểu tốt hơn. Dán nguyên khối, thay phần trong ngoặc vuông nếu có.

- **Không để AI vẽ chữ.** Dấu tiếng Việt thường bị sai; mọi chữ trên trang là HTML hoặc SVG.
- **Tạo mascot gốc trước**, rồi đính kèm ảnh đó làm ảnh tham chiếu cho cả 8 tư thế để nhân vật không đổi mặt.
- **Nền xanh lá trơn** giúp tách nền sạch quanh lông trắng.
- **Xuất tệp:** mascot cao 900 px, hình từ vựng 512 × 512 px, nền 1920 × 1080 px, tất cả nén WebP.

## Mascot gốc: thỏ Bông

```text
Original children's mascot character, a small chubby white baby rabbit named Bong, big head, short body, round rosy cheeks, large friendly dark eyes, tiny pink nose, one ear slightly folded. Wears sky-blue dungarees with one big yellow button, a sunny yellow scarf, and a backpack shaped like an orange pencil. Soft 3D clay toy look, smooth matte texture, warm soft studio light, gentle shadows, bright pastel colors. Full body, front view, standing, arms relaxed, happy open smile. Centered, transparent background, no text, no letters, no logo, no other characters.
```

## Tám tư thế

Mở đầu bằng khối dưới đây, thay `[POSE]` bằng nội dung trong bảng.

```text
Same rabbit character as the reference image: identical face, proportions, sky-blue dungarees, yellow scarf, orange pencil backpack, same soft 3D clay look and lighting. Pose: [POSE]. Full body, centered, transparent background, no text, no letters.
```

| Tệp            | \[POSE\]                                                                              |
| -------------- | ------------------------------------------------------------------------------------- |
| vay-tay.webp   | waving hello with the right paw, big smile                                            |
| dang-noi.webp  | talking cheerfully, mouth open, left paw raised as if explaining                      |
| lang-nghe.webp | leaning forward, one paw cupped behind a long ear, listening carefully, curious smile |
| chi-tay.webp   | pointing to the right side with the whole arm, looking at the viewer, encouraging     |
| cam-but.webp   | holding a big orange pencil with both paws, ready to write, focused and happy         |
| tho-may.webp   | wearing a small yellow safety helmet, holding a soft toy wrench, proud smile          |
| vui-mung.webp  | jumping in the air with both paws up, eyes closed with joy, ears flying up            |
| nghi-ngoi.webp | gently thinking, paw on chin, head tilted, kind and encouraging, not sad              |

## Nền

Thay `[SCENE]` bằng từng cảnh trong bảng.

```text
Children's storybook background in layered paper-cut style, 16:9. [SCENE]. Large calm empty area in the center for content. Torn-paper edges, soft shadows between paper layers, cheerful pastel colors. No characters, no text, no letters.
```

| Nền                         | \[SCENE\]                                                                                                                                                                                                  |
| --------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Vườn, trang bìa và bước 1–5 | bright blue sky with white scalloped paper clouds, simple yellow sun, soft rainbow, three layers of rolling green hills, a few fruit trees at the far left and right, small paper flowers along the bottom |
| Nhà máy, bước 6             | a cheerful toy factory interior, light blue brick wall, big purple and orange paper gears at the sides, red chimney pipe, sandy floor, empty space at the bottom for a conveyor belt                       |
| Khu rừng tìm chữ, bước 7    | a lively forest clearing with bushes, mushrooms, a small pond, tree hollows and a wooden bridge, many cozy hiding spots around the edges                                                                   |
| Ga tàu, bước 8              | a small countryside train station, straight empty railway track across the lower third, green hills, flower boxes, wooden platform                                                                         |

## Đạo cụ

```text
Cute paper-cut style [OBJECT] for a children's learning game, layered paper with soft shadow, rounded friendly shape, thick simple forms, front view, centered, transparent background, no text, no letters.
```

Thay `[OBJECT]` lần lượt bằng: `small house with a blank cream front wall and a triangular roof`, `toy steam train engine facing left`, `open toy train wagon with a blank sign`, `big magnifying glass with a purple handle`.

## 15 hình từ vựng cần tạo

Chín từ đầu không có trong bộ Fluent Emoji. Sáu từ cuối có hình nhưng chưa đúng nghĩa với bé Việt Nam.

```text
Single [OBJECT], cute simple 3D icon for a preschool flashcard, soft rounded shapes, smooth gradients, bright friendly colors, soft light from the top left, instantly recognizable, centered, fills 85 percent of the frame, transparent or plain white background, no text, no letters, no shadow on the ground.
```

| Từ       | \[OBJECT\]                                                                    |
| -------- | ----------------------------------------------------------------------------- |
| Ao cá    | small round pond with two orange fish and lily pads                           |
| Khăn     | folded soft blue bath towel                                                   |
| Đu đủ    | ripe papaya cut in half, orange flesh and black seeds, next to a whole papaya |
| Gối      | plump white pillow with blue stripes                                          |
| Hồ       | wide blue lake with small green hills behind it                               |
| Bi       | three shiny glass marbles with colorful swirls                                |
| Yếm      | cute baby bib with a duck pattern, tie strings at the neck                    |
| Chim yến | small dark swift bird with long curved wings, flying                          |
| Yên ngựa | brown leather horse saddle, side view                                         |
| Nón      | Vietnamese conical palm-leaf hat with a pink ribbon strap                     |
| Cỏ       | tuft of fresh green grass blades                                              |
| Quýt     | peeled mandarin showing its segments, next to a whole mandarin with a leaf    |
| Én       | barn swallow bird, dark blue back, white belly, forked tail, flying           |
| Tủ       | wooden wardrobe with two doors, one slightly open showing clothes             |
| Mứt      | glass jar full of red strawberry jam with a cloth lid                         |

## Nhạc nền

Dùng khi không tìm được bài ưng ý trên Pixabay.

```text
Gentle instrumental background music for a preschool learning app. Soft ukulele plucking, light marimba and glockenspiel, very light shaker, 80 BPM, major key, warm, playful and calm. Simple repeating melody, low dynamics, no drums, no vocals, no sudden changes. 75 seconds, seamless loop.
```

Trước khi dùng, xem gói đang dùng của công cụ tạo ảnh hoặc tạo nhạc có cho phép mục đích thương mại không.

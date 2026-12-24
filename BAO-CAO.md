# Báo cáo bản 29 chữ

Cập nhật 24/12/2026, nhánh `feat/29-chu`.

## Tình trạng

29 chữ × 8 bước chạy được từ đầu đến cuối, đủ hình và đủ 418 tệp giọng đọc (giọng máy tạm).

Dịch vụ `edge-tts` hay ngắt giọng tiếng Việt. Nếu cần tạo lại, xóa tệp muốn làm lại rồi chạy lệnh dưới, chạy nhiều lần đến khi báo `con thieu 0`:

```powershell
.\.venv\Scripts\python scripts\build_audio.py
```

## Đã kiểm tra

| Tiêu chí | Kết quả |
| --- | --- |
| Đi hết 8 bước, đủ 29 chữ, xen kẽ kéo và chạm | Đạt trên Chromium. L và M đạt cả trên WebKit |
| Nghe lại đúng câu, không chồng tiếng | Đạt trên Chromium và WebKit |
| Tô vốt nhanh nhận; tô ngược, đi tắt không tính | Đạt |
| Thả sai thì mảnh về chỗ cũ, sai 2 lần ô đúng sáng | Đạt |
| Không gửi yêu cầu nào ra ngoài | Đạt khi chơi trọn L và M |
| Học khi mất mạng | Đạt trên Chromium: ngắt mạng, tải lại trang, chữ đang học vẫn đủ hình và tiếng |
| Dấu Ắ Ấ Ộ Ự Ỵ | Đủ trong Mali và Andika. Playwrite VN chỉ dùng cho chữ mẫu viết thường |
| 418 tệp giọng | Đủ tệp, độ dài khớp với số tiếng trong câu. Chưa có người nghe |
| 87 dạng chữ | Đạt kiểm tra tự động và đã xem ảnh từng dạng |

| Dung lượng, tốc độ | Đo được | Tối đa |
| --- | --- | --- |
| JavaScript lần đầu (Brotli) | 35 KB | 60 KB |
| Lần mở đầu tiên, gồm phần lưu ngoại tuyến | 301 KB | 400 KB |
| Nhạc nền | 845 KB | 1 MB |
| Một chữ, chữ nặng nhất (Â) | 725 KB | 1,5 MB |
| Trang bìa trên 4G giả lập | 0,8 giây | 2,5 giây |

Test đi hết 8 bước chạy với bộ hẹn giờ tua nhanh 4–10 lần, không phải tốc độ thật.

## Khác với kế hoạch

- **Mascot và nền:** dùng 9 ảnh thỏ Bông và 4 ảnh nền được cung cấp, nén còn 33–147 KB mỗi ảnh. PNG gốc vẫn ở `public/img/`, không đưa vào git nên cần tự sao lưu.
- **Chữ I in hoa:** Andika vẽ có chân. Đã sửa thành một nét thẳng đứng cho khớp bảng nét.
- **Chữ ê viết tay:** Playwrite VN vẽ khác kiểu chữ e. Đã ghép lại từ chữ e và dấu mũ của font.
- **Nét theo font, khác bảng trong `overview.md`:**
  - Viết tay i, t, u, ư, y, p không có nét hất đầu.
  - Viết tay m, n bắt đầu bằng nét thẳng đứng, không phải móc xuôi.
  - Chữ t in thường là nét móc ngược, không phải thẳng đứng.

## Hiệu ứng (GSAP)

- Đổi màn lớn: mây khép lại, hiện chữ sắp học rồi mở ra, khoảng 1,5 giây. Các bước cùng khung cảnh thì trượt ngang.
- Rê chuột: nút và thẻ nhô lên, hình hoặc biểu tượng lắc nhẹ. Chỉ chạy với chuột, không chạy khi chạm.
- Máy bật "giảm chuyển động" thì đổi màn ngay, không có hiệu ứng.
- GSAP dùng giấy phép "Standard no charge" của gsap.com, không phải MIT. Đọc lại điều khoản trước khi bán sản phẩm.

## Cần người duyệt

- **Dòng kẻ ô li ở bước 1, 4 và 5:** chân chữ nằm đúng dòng đậm, chữ hoa cao 5 li, thân chữ thường cao 2 li. Phần nhô lên hoặc thò xuống (b, d, g, h, l, t, y...) theo dáng font nên chưa đúng số li chuẩn tiểu học.
- **Giọng đọc:** nghe đúng âm và đúng vùng miền chưa, nhất là các âm đơn. Giọng này chỉ để thử, chưa có quyền thương mại.
- **Giáo viên:** từ vựng, cách đọc K, P, Q, Y, thứ tự nét. Mở `npm run dev` rồi vào `#/duyet` để xem và nghe từng chữ.
- **Hình nên xem lại:** Bê dùng đầu bò trưởng thành, Đàn là ghi-ta điện, Y tá mặc áo bác sĩ, Quà và Hộp quà dùng chung một hình.
- **Nhạc nền:** được tổng hợp bằng máy, chưa có người nghe duyệt.
- **Máy thật:** iPad, điện thoại Android và cho 3–5 bé chơi thử.

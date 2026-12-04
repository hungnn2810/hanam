# HANAM website – ghi chú cho Claude

Website giới thiệu Công ty CP Đầu tư HANAM (thiết bị & giải pháp ngành nước), Astro 7 static, domain hanam.pro.vn.
Kỹ thuật, cấu trúc thư mục, quy ước code, token màu: xem `README.md`. File này chỉ ghi các quyết định và mong muốn của chủ dự án.

## Cách làm việc

- Trả lời tiếng Việt, ngắn gọn, chuyên nghiệp.
- Không commit / push khi chưa được yêu cầu. Khi được hỏi thì đưa commit message (tiếng Anh, có prefix `feat:` / `fix:` / `style:`).
- Kiểm tra kỹ toàn bộ web sau mỗi thay đổi giao diện, không chỉ trang đang sửa:
  - mọi trang ở 375 / 768 / 1024 / 1280 / 1440px, sáng và tối;
  - cả khung hình đầu khi hiệu ứng đang chạy (ảnh zoom, hiện dần);
  - tương tác: mega menu, menu mobile, lọc dự án, tìm sản phẩm, lightbox, form.
  Chủ dự án đã nhắc việc này – đừng chỉ đo tốc độ rồi báo xong.
- Xem trước: `npm run dev` (cổng 4321) hoặc bản build `hanam-dist` trong `.claude/launch.json` (cổng 4323).

## Nội dung & thương hiệu

- Site giới thiệu, KHÔNG bán hàng: không giỏ hàng, không giá, không dùng chữ "báo giá". Form là liên hệ – tư vấn – hợp tác.
- Dùng màu thương hiệu HANAM (xanh hoàng gia #0548b6 đo từ logo + navy, trong `src/styles/tokens.css`; đã bỏ xanh ngọc vì lệch logo), không dùng màu KZTEK cho site này.
- Nút Zalo đang ẩn (`site.zalo = null`) chờ HANAM xác nhận số – không phải lỗi.

## Song ngữ (12/2026)

- Tiếng Việt (URL gốc) + tiếng Anh Mỹ (`/en`, slug tiếng Anh). Tiếng Anh phải đúng ngữ pháp, giọng B2B kỹ thuật, thuật ngữ ngành nước chuẩn, chính tả Mỹ (sulfate, aluminum, color…).
- Sửa/thêm chữ hay nội dung nào thì sửa luôn bản tiếng Anh (`src/i18n/ui.ts`, khối `en:` trong content). Cách tổ chức: README mục "Song ngữ".
- Kiểm tra giao diện phải xem cả trang `/en` (chữ tiếng Anh thường dài/ngắn khác, dễ vỡ dòng).

## Hướng thiết kế (v2, 12/2026)

- Tham khảo chính: aquatech.com (chủ dự án thích nhất). Phụ: bermad.com, chỉ lấy mega menu và cột lọc sản phẩm.
- Đã bỏ hẳn arad.co.il – không dùng lại: số đếm tăng, dòng thời gian vòng tròn, huy hiệu "since" tròn, vòng trang trí.
- Giữ: logo đối tác chạy vô tận (marquee).
- Hoa văn đường ống (`.band.tint.lines`, `public/bg-pipes.svg`) chỉ dùng MỘT chỗ: khối "Về HANAM" trang chủ. Không thêm vào khối khác (chủ dự án đã bỏ ở Tầm nhìn, Giải pháp, Giải pháp liên quan).
- Không dùng: carousel cho nội dung chính, widget trợ năng, bong bóng chat, tiêu đề in hoa, form đăng ký bản tin, dải kêu gọi (CTA band) cuối trang.
- "Về HANAM" ở trang chủ: không ảnh; số liệu kiểu Aquatech = số lớn → đường kẻ mảnh → nhãn.
- Footer: chỉ 2 đường sóng mảnh làm ranh giới, không thêm đường kẻ thẳng. Nếu khối cuối trang nền xanh nhạt thì nền xanh đó chảy thành mép sóng + 1 sóng mảnh song song (không để nền xanh dừng cụt bằng đường thẳng).
- Ảnh sản phẩm nền trắng / tách nền → hiển thị contain (không `cover: true`); `cover: true` chỉ cho ảnh chụp cảnh.

## Hiệu năng (đã tối ưu, giữ nguyên)

Tải trước font Latin + tiếng Việt; dừng marquee khi khuất màn hình; không dùng backdrop-filter khi cuộn;
khoá cuộn khi mở menu mobile / lightbox; ảnh zoom phải nằm trong khung có `overflow: hidden`.
Đo gần nhất: cuộn ≤ 7ms/khung, CLS 0, không long task, 0 link hỏng.

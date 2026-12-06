# hanam.pro.vn

Website giới thiệu Công ty Cổ phần Đầu tư HANAM – site tĩnh dựng bằng [Astro](https://astro.build).

## Chạy

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # astro check + build ra dist/
npm run preview   # xem bản build
```

## Các trang

| URL | Nội dung |
|---|---|
| `/` | Trang chủ (tóm tắt, dẫn sang trang con) |
| `/gioi-thieu` | Lời ngỏ, tầm nhìn, lĩnh vực, sơ đồ tổ chức, chứng nhận, đối tác |
| `/san-pham` → `/san-pham/<nhóm>` → `/san-pham/<nhóm>/<sản-phẩm>` | Danh mục, trang nhóm, chi tiết |
| `/giai-phap` → `/giai-phap/<giải-pháp>` | Mảng HANAM tự thiết kế, sản xuất, thi công |
| `/du-an` | Ảnh công trình, lọc theo nhóm |
| `/lien-he` | Kênh liên hệ (điện thoại, email, Zalo nếu có, 2 văn phòng) + form "Gửi lời nhắn" (`#gui-loi-nhan`), bản đồ 2 văn phòng |
| `/chinh-sach-bao-mat` | Chính sách bảo mật (form thu họ tên, SĐT, email → thông báo theo Nghị định 13/2023/NĐ-CP). Nội dung: `ui.ts → privacyPage`, số tháng lưu: `site.privacyRetentionMonths`. Link ở chân trang và ngay trên nút Gửi của form |
| `/en`, `/en/about`, `/en/products/<category>/<product>`, `/en/solutions/<solution>`, `/en/projects`, `/en/contact`, `/en/privacy` | Bản tiếng Anh (Mỹ) của toàn bộ các trang trên, slug tiếng Anh |

## Song ngữ (vi / en)

- Tiếng Việt ở URL gốc, tiếng Anh Mỹ dưới `/en`. Ngôn ngữ của trang suy ra từ URL (`langOf` trong `src/i18n/index.ts`), component tự lấy – không truyền prop.
- Chữ giao diện: `src/i18n/ui.ts` (`vi` và `en` cùng cấu trúc; thiếu khóa là lỗi build). Đường dẫn trang tĩnh: `paths` trong `src/i18n/index.ts`.
- Nội dung: khối `en:` ngay trong file content – `products/*.md` (slug, name, summary, specs, body), `categories.yaml`, `solutions.yaml` (có `slug`), `projects.yaml` (caption), `certificates.yaml` (tên, nếu khác). Tên nhóm ảnh công trình dịch ở `ui.ts → gallery.groups`. Mục nào thiếu `en:` thì không có trang tiếng Anh (không bao giờ hiện nửa Anh nửa Việt).
- `src/lib/catalog.ts → getCatalog(lang)` trả dữ liệu đã chọn ngôn ngữ, kèm `url` đúng ngôn ngữ.
- Trang: nội dung nằm trong `src/views/*.astro`; `src/pages/...` (vi) và `src/pages/en/...` chỉ là vỏ gọi view. Thêm trang mới = thêm view + 2 file vỏ + khóa trong `paths`.
- Nút EN / VI trên header dẫn sang đúng trang tương ứng; `<head>` có `hreflang` vi-VN / en-US / x-default. Trang 404 dùng chung, có dòng tiếng Anh.
- Form liên hệ bản tiếng Anh nhận số điện thoại quốc tế; tiêu đề email gửi về có `[EN]`.

## Sửa nội dung

| Muốn sửa | File |
|---|---|
| Hotline, email, địa chỉ, số liệu, menu | `src/config/site.ts` (bản tiếng Anh của tên, địa chỉ, slogan: `src/i18n/ui.ts → en.site`) |
| Thêm/sửa sản phẩm | `src/content/products/<slug>.md` (ảnh đặt trong `src/assets/img/`). Tài liệu PDF: đặt file vào `public/tai-lieu/`, khai báo `docs: [{ label: 'Catalogue', file: '/tai-lieu/ten-file.pdf' }]` – có thì trang sản phẩm hiện tab "Tài liệu" |
| Nhóm sản phẩm (tên, đoạn giới thiệu, ảnh `banner` dùng cho ô ở trang chủ, menu và đầu trang nhóm) | `src/content/categories.yaml` |
| Giải pháp (phạm vi, ảnh, nhóm SP/ảnh liên quan) | `src/content/solutions.yaml` |
| Ảnh công trình | `src/content/projects.yaml` |
| Chứng nhận | `src/content/certificates.yaml` |
| Logo đối tác | `src/assets/img/partners/*.{svg,png}` + danh sách trong `src/components/sections/Partners.astro` |
| Màu, bo góc, font, khoảng cách | `src/styles/tokens.css` |

Thêm sản phẩm: copy một file `.md` có sẵn, đổi tên file (= URL `/san-pham/<nhóm>/<tên-file>`), sửa frontmatter, kể cả khối `en:` (bỏ khối này thì sản phẩm chỉ có ở bản tiếng Việt). Build sẽ báo lỗi nếu thiếu trường hoặc sai đường dẫn ảnh.

## Cấu trúc thư mục

```
src/
├─ pages/                 # mỗi file = một URL; pages/en/ = bản tiếng Anh. File chỉ là vỏ gọi view
├─ views/                 # nội dung từng trang, dùng chung cho vi và en
├─ i18n/                  # ngôn ngữ: index.ts (langOf, paths, href), ui.ts (chữ giao diện vi + en)
├─ layouts/Base.astro     # khung HTML chung: <head>, SEO, header, footer
├─ components/
│  ├─ layout/             # phần khung xuất hiện mọi trang: Header, Footer, Icons
│  ├─ sections/           # khối nội dung lớn của trang: Hero, Stats, Partners…
│  └─ ui/                 # thành phần nhỏ tái sử dụng: SectionHead, PageHead, ProductCard…
├─ content/ + content.config.ts   # dữ liệu (sản phẩm, nhóm, giải pháp…) và schema kiểm tra
├─ config/site.ts         # thông tin công ty, menu
├─ lib/catalog.ts         # getCatalog(lang): dữ liệu đã chọn ngôn ngữ + URL
├─ scripts/site.ts        # JS phía trình duyệt (menu, lightbox, mục lục)
├─ styles/
│  ├─ global.css          # chỉ @import 4 file dưới
│  ├─ tokens.css          # biến thiết kế (màu, bo góc, bóng, font, z-index)
│  ├─ base.css            # reset, chữ, phần tử HTML gốc, tiện ích truy cập
│  ├─ layout.css          # khung trang, dải nền, lưới 2 cột, tiêu đề khối
│  └─ components.css      # thành phần dùng ở nhiều nơi: nút, thẻ, chip, bảng…
└─ assets/img/            # ảnh được tối ưu khi build (astro:assets)
```

Quy ước:

- Import dùng alias `@/` (= `src/`), ví dụ `import Hero from '@/components/sections/Hero.astro'`. Chuyển file không phải sửa `../../`.
- CSS chỉ dùng ở một component/trang thì đặt trong `<style>` của file `.astro` đó (Astro tự giới hạn phạm vi, chỉ tải ở trang có dùng). Chỉ đưa vào `src/styles/` khi lớp được dùng ở từ 2 nơi trở lên.
- Phần tử do component con tạo ra (`<Image>`, nội dung Markdown, `<html>`/`<body>`) phải bọc `:global(...)` trong selector.
- Thêm khối mới: tạo `components/sections/TenKhoi.astro` gồm markup + `<style>` của nó; thêm trang mới: tạo view trong `views/` + file vỏ trong `pages/` và `pages/en/`.
- Nền khối gán bằng tay: `<section class="band">` trắng, `band tint` xanh nhạt, `band tint lines` xanh nhạt có hoa văn đường sóng, `band dark` navy. Xếp xen kẽ trắng/xanh nhạt, không để 2 khối xanh nhạt liền nhau (2 khối trắng liền nhau tự bỏ khoảng trên). `PageHead` có `image` là ảnh bo góc có lớp phủ navy và chữ trắng; không ảnh thì là nền xanh nhạt.
- Tiêu đề khối: `<SectionHead pre="Giải pháp" title="liên quan" />` – phần `pre` tô xanh logo. Nhóm sản phẩm có trường `icon` trong `src/content/categories.yaml` (id biểu tượng trong `Icons.astro`).
- Hiện dần khi cuộn tới: thẻ `.card`, tiêu đề khối và mọi phần tử có `data-reveal` (danh sách trong `src/styles/base.css` và `REVEAL` trong `src/scripts/site.ts` phải khớp nhau). Tắt khi người dùng bật giảm chuyển động.

## Hướng thiết kế (v2 – 12/2026)

Làm lại toàn bộ giao diện theo 2 website cùng ngành (đã xem trang chủ, sản phẩm, chi tiết, giải pháp, giới thiệu, liên hệ, menu và bản mobile):

| Lấy từ | Áp dụng |
|---|---|
| [Aquatech](https://www.aquatech.com/) – **hướng chính** | Nền trắng xen xanh nhạt `--tint` + hoa văn đường sóng, tiêu đề chữ mảnh (400) xanh đậm `--ink` có phần nhấn xanh logo, nút viên thuốc `--fill`, ảnh đầu trang chủ cắt đường cong S, ảnh/thẻ mép dưới gợn sóng (`.wave`), cột sản phẩm có icon, số liệu lớn + đường kẻ mảnh + nhãn, liên kết "… ›", footer trắng nhiều cột |
| [Bermad](https://www.bermad.com/) | Menu lớn (mega menu) toàn chiều rộng dưới header, trang sản phẩm có cột lọc bên trái (ô tìm + danh mục có số lượng, `ProductBrowser`) |

Font Plus Jakarta Sans. Mọi màu xanh cùng sắc độ logo HANAM (#0548b6, hue ≈ 218°): `--accent` cho chữ, link, icon; `--fill` / `--fill-dk` cho nền đặc có chữ trắng (nút, chip đang chọn); `--accent-hi` chỉ cho chữ lớn và đường kẻ. Không pha xanh ngọc. Không dùng: băng chuyền (carousel) cho nội dung chính, số đếm tăng, widget trợ năng, bong bóng chat, tiêu đề in hoa, form đăng ký bản tin, dải kêu gọi cuối trang. Logo đối tác giữ dạng chạy vô tận (marquee).

## Kích thước & khoảng cách

Chỉnh 12/2026 sau khi đo (cùng một cách đo, khổ 1440px / 375px) và đối chiếu chuẩn:

| Hạng mục | Giá trị | Căn cứ |
|---|---|---|
| Chữ nội dung | 16px (giữ nguyên) | USWDS tối thiểu 16px – [Typography](https://designsystem.digital.gov/components/typography/); Butterick 15–25px – [Point size](https://practicaltypography.com/point-size.html) |
| H1 trang con | 32 → 48px | GOV.UK H1 32/48px – [Type scale](https://design-system.service.gov.uk/styles/type-scale/); USWDS tối đa 48px – [Font size](https://designsystem.digital.gov/design-tokens/typesetting/font-size/) |
| H1 ảnh đầu trang chủ | 34 → 56px | Tingee 56px |
| H2 | 24 → 32px | GOV.UK 27/36px; Tingee 30, MISA 32, Stripe 32px |
| Khoảng trên/dưới mỗi khối | 48 → 88px (≈130px giữa 2 khối trên mobile, ≈210px trên desktop) | Tingee ~241, Base ~248, MISA ~200, Stripe ~141px (desktop); Tingee ~127px (mobile) |
| Ảnh đầu trang chủ trên điện thoại | cao theo nội dung | để thấy phần tiếp theo ngay màn hình đầu |
| Nút bấm | cao 48–52px (giữ nguyên) | WCAG 2.2 – [Target size](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html) (24px tối thiểu, 44px khuyến nghị) |
| Độ dài dòng mô tả | tối đa 60ch | Baymard 50–75 ký tự – [Line length](https://baymard.com/blog/line-length-readability) |

## Trang Liên hệ & form

Website giới thiệu doanh nghiệp (không bán hàng online), nên form là kênh **liên hệ – tư vấn – hợp tác**, phụ cho hotline/email; không có giỏ hàng, giá hay "báo giá".

Bố cục `/lien-he` (khảo sát 12/2026):

| Phần | Lý do / tham khảo |
|---|---|
| Kênh liên hệ trực tiếp đặt đầu trang, số điện thoại chính đứng đầu, mỗi kênh 1 dòng mô tả mục đích | [NN/g – Contact Us pages](https://www.nngroup.com/articles/contact-us-pages/); [Tingee](https://tingee.vn/lien-he) (phân kênh theo mục đích), [Base](https://base.vn/lien-he) |
| Form đặt cạnh thông tin liên hệ (mobile: thông tin trước, form sau), ít ô | NN/g (form không thay thế điện thoại/email, 3–5 ô); [Stripe](https://stripe.com/contact/sales), [MISA](https://www.misa.vn/lien-he) |
| Mỗi văn phòng: địa chỉ + bản đồ + "Chỉ đường" | Base, Tingee |
| Giờ làm việc cạnh số điện thoại (`site.hours`, đang ẩn chờ HANAM xác nhận) | NN/g; Base ghi "(trong giờ hành chính)" |
| Thông tin pháp lý (tên, MST, người đại diện) ở footer chung, không lặp ở trang Liên hệ | Tingee, Base, MISA (đặt ở footer) |
| Không bắt đăng nhập/OTP trước khi gửi | NN/g; MISA dùng OTP – tăng ma sát, không làm theo |

Component `src/components/sections/ContactForm.astro`, đặt ở `/lien-he#gui-loi-nhan`. Nút "Gửi câu hỏi" ở trang sản phẩm (cả thanh đáy mobile) và "Gửi lời nhắn" ở dải CTA cuối trang dẫn về đây; từ trang sản phẩm sẽ điền sẵn tên sản phẩm vào ô Nội dung qua `?ve=…`.

- Gửi qua [Web3Forms](https://docs.web3forms.com): đặt `PUBLIC_WEB3FORMS_KEY` (xem `.env.example`). Chưa có key thì nút Gửi mở ứng dụng email với nội dung soạn sẵn.
- Chống spam: Web3Forms tự lọc phía máy chủ. Không dùng honeypot `botcheck` vì tài liệu Web3Forms ghi là không khuyến nghị; nếu bị spam nhiều, bật hCaptcha theo [hướng dẫn](https://docs.web3forms.com/getting-started/customizations/spam-protection).

Nguồn cho thiết kế form:

| Quyết định | Nguồn |
|---|---|
| Chỉ hỏi thông tin cần thiết (2 ô bắt buộc: họ tên, điện thoại; 2 ô tuỳ chọn: email, nội dung) | [W3C WAI – Forms Tutorial](https://www.w3.org/WAI/tutorials/forms/); [NN/g – Website Forms Usability](https://www.nngroup.com/articles/web-form-design/) |
| 1 cột, nhãn đặt trên ô, không dùng placeholder thay nhãn | [Baymard – Avoid Multi-Column Forms](https://baymard.com/blog/avoid-multi-column-forms); NN/g (như trên) |
| Đánh dấu * cho mọi ô bắt buộc (ghi chú "không bắt buộc" là tuỳ chọn, đã bỏ cho gọn) | [NN/g – Marking Required Fields](https://www.nngroup.com/articles/required-fields/) |
| Kiểm tra khi bấm Gửi; hộp tóm tắt lỗi đầu form có link tới từng ô, focus vào hộp | [GOV.UK – Recover from validation errors](https://design-system.service.gov.uk/patterns/validation/); [GOV.UK – Error summary](https://design-system.service.gov.uk/components/error-summary/) |
| Lỗi dưới nhãn từng ô, gắn `aria-describedby`; hộp lỗi `role="alert"`, thông báo kết quả `role="status"` | [W3C WAI – User Notification](https://www.w3.org/WAI/tutorials/forms/notifications/) |
| Lỗi đã hiện thì tự xoá ngay khi gõ đúng | [Baymard – Inline Form Validation](https://baymard.com/blog/inline-form-validation) |
| Chấp nhận số điện thoại có dấu cách/chấm; form `novalidate`, không dùng `required` của trình duyệt | GOV.UK – Recover from validation errors |
| Báo lỗi bằng chữ + viền + vạch trái, không chỉ bằng màu | NN/g – Website Forms Usability |

## Deploy (Cloudflare Pages)

Build command `npm run build`, output `dist`, Node 22.23.4 trở lên. Biến **build** (Settings → Build → Variables):

- `PUBLIC_WEB3FORMS_KEY` – access key Web3Forms để form gửi thẳng về email (tạo tài khoản tại web3forms.com bằng email nhận thư). Bỏ trống = nút Gửi mở ứng dụng email của khách.
- `SITE_URL` – URL gốc site đang chạy (canonical, OG, sitemap, robots). Bỏ trống = `https://hanam.pro.vn`. Khi chưa gắn domain thật: `https://hanam.hungnn2810.workers.dev`.

Đổi biến xong phải build lại (Deployments → Retry/Redeploy) vì giá trị được ghi vào HTML lúc build.

Tiêu đề bảo mật (HSTS, nosniff, chống nhúng khung, Referrer-Policy, Content-Security-Policy) và cache dài cho `/_astro/*` khai trong `public/_headers`. Thêm dịch vụ bên ngoài mới (script, iframe, API) thì thêm tên miền vào CSP trong file này, nếu không trình duyệt sẽ chặn.

Khi gắn domain thật: bật **SSL/TLS → Edge Certificates → Always Use HTTPS** trên Cloudflare để `http://` tự chuyển sang `https://` (trên `workers.dev` không tự bật được).

Mô tả trang (meta description) nên 50–160 ký tự; build in cảnh báo `[meta description]` nếu lệch. Nhóm sản phẩm / giải pháp có `intro` dài thì thêm trường `desc` (và `en.desc`).

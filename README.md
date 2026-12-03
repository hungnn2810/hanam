# hanam.pro.vn

Website giới thiệu Công ty Cổ phần Đầu tư HANAM – site tĩnh dựng bằng [Astro](https://astro.build).

## Chạy

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # astro check + build ra dist/
npm run preview   # xem bản build
```

## Sửa nội dung

| Muốn sửa | File |
|---|---|
| Hotline, email, địa chỉ, số liệu | `src/config/site.ts` |
| Thêm/sửa sản phẩm | `src/content/products/<slug>.md` (ảnh đặt trong `src/assets/img/`) |
| Nhóm sản phẩm | `src/content/categories.yaml` |
| Ảnh công trình | `src/content/projects.yaml` |
| Chứng nhận | `src/content/certificates.yaml` |

Thêm sản phẩm: copy một file `.md` có sẵn, đổi tên file (= URL `/san-pham/<tên-file>`), sửa frontmatter. Build sẽ báo lỗi nếu thiếu trường hoặc sai đường dẫn ảnh.

## Form liên hệ

Dùng [Web3Forms](https://web3forms.com): tạo access key bằng email nhận yêu cầu, đặt vào biến môi trường `PUBLIC_WEB3FORMS_KEY` (xem `.env.example`). Chưa có key thì form báo khách gọi hotline.

## Deploy (Cloudflare Pages)

Build command `npm run build`, output `dist`, Node 22. Biến **build** (Settings → Build → Variables):

- `PUBLIC_WEB3FORMS_KEY` – key form liên hệ.
- `SITE_URL` – URL gốc site đang chạy (canonical, OG, sitemap, robots). Bỏ trống = `https://hanam.pro.vn`. Khi chưa gắn domain thật: `https://hanam.hungnn2810.workers.dev`.

Đổi biến xong phải build lại (Deployments → Retry/Redeploy) vì giá trị được ghi vào HTML lúc build.

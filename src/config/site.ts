// Thông tin công ty dùng chung toàn site. Nguồn: hồ sơ năng lực (PDF).
export const site = {
  name: 'Công ty Cổ phần Đầu tư HANAM',
  shortName: 'HANAM',
  intlName: 'HANAM INVESTMENT JOINT STOCK COMPANY',
  taxId: '0104751402',
  foundingYear: 2010,
  // Theo hồ sơ năng lực: 'hơn 10 năm kinh nghiệm'. Cập nhật khi khách đổi.
  yearsExperience: 10,
  // Số đối tác hiển thị ở khối số liệu (theo demo đã duyệt).
  partnerCount: 18,
  slogan: 'Chất lượng – Uy tín – Phát triển bền vững',
  description:
    'HANAM sản xuất, cung cấp và lắp đặt thiết bị ngành nước, đồng hồ nước DAEHAN, van công nghiệp, nội thất & thiết bị phòng thí nghiệm, hóa chất công nghiệp và thi công hệ thống xử lý nước.',
  // Địa chỉ theo cơ quan thuế (cập nhật 08/2025, sau sáp nhập phường). Trước đây: P. Mai Động, Q. Hoàng Mai.
  headOffice: 'Số 7 Ngách 36, Ngõ 296 Phố Minh Khai, Phường Tương Mai, Hà Nội',
  // Người đại diện theo pháp luật (tra cứu MST trên thongtincongty.vn, 08/2025).
  legalRep: 'Hoàng Văn Bảo',
  tradingOffice:
    'T2511 Feliz Homes Hoàng Mai, Số 297 Đường Hoàng Mai, P. Hoàng Văn Thụ, Q. Hoàng Mai, Hà Nội',
  hotlines: [
    { label: '0866 560 866', tel: '0866560866' },
    { label: '0983 275 945', tel: '0983275945' },
  ],
  // TODO(khách xác nhận): PDF ghi cả Sales@ và Sale@hanam.pro.vn
  email: 'sales@hanam.pro.vn',
  emailLabel: 'Sales@hanam.pro.vn',
  // Website chính thức hiển thị trong thông tin liên hệ (không phụ thuộc domain đang deploy – xem SITE_URL).
  website: 'https://hanam.pro.vn',
  // Giờ làm việc hiển thị cạnh số điện thoại ở trang Liên hệ (NN/g khuyên ghi rõ). null = ẩn.
  // TODO(khách xác nhận): ví dụ 'Thứ 2 – Thứ 7, 8:00 – 17:30'
  hours: null as string | null,
  // Link Zalo (vd. 'https://zalo.me/<số>' hoặc link Zalo OA). Để null = ẩn mọi nút Zalo.
  // 12/2026: số hotline 0866 560 866 chưa có tài khoản Zalo → tạm ẩn, chờ HANAM xác nhận.
  zalo: null as string | null,
} as const;

// Hai văn phòng hiển thị ở trang Liên hệ (kèm bản đồ Google Maps theo địa chỉ).
export const offices = [
  { label: 'Văn phòng giao dịch', address: site.tradingOffice, map: 'Feliz Homes, 297 Hoàng Mai, Hoàng Mai, Hà Nội' },
  { label: 'Trụ sở chính', address: site.headOffice, map: 'Số 7 Ngách 36 Ngõ 296 Minh Khai, Mai Động, Hoàng Mai, Hà Nội' },
] as const;

// Menu chính. Mục con của "Sản phẩm" và "Giải pháp" lấy từ content (Header tự ghép).
export const nav = [
  { href: '/gioi-thieu', label: 'Giới thiệu', sub: 'about' },
  { href: '/san-pham', label: 'Sản phẩm', sub: 'categories' },
  { href: '/giai-phap', label: 'Giải pháp', sub: 'solutions' },
  { href: '/du-an', label: 'Dự án' },
  { href: '/lien-he', label: 'Liên hệ' },
] as const;

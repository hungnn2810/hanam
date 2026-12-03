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
  headOffice: 'Số 7 Ngách 36, Ngõ 296 Phố Minh Khai, P. Mai Động, Q. Hoàng Mai, Hà Nội',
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
  zalo: 'https://zalo.me/0866560866',
} as const;

export const nav = [
  { id: 'gioi-thieu', label: 'Giới thiệu' },
  { id: 'linh-vuc', label: 'Lĩnh vực' },
  { id: 'san-pham', label: 'Sản phẩm' },
  { id: 'du-an', label: 'Dự án' },
  { id: 'nang-luc', label: 'Năng lực' },
  { id: 'lien-he', label: 'Liên hệ' },
] as const;

// Lựa chọn "Nhu cầu" thêm vào form, ngoài các nhóm sản phẩm.
export const extraNeeds = ['Thi công hệ thống xử lý nước'];

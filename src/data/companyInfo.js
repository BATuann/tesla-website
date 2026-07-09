// Thông tin doanh nghiệp dùng chung toàn site.
// Thay đổi tại đây sẽ áp dụng cho mọi component.
export const companyInfo = {
  legalName: "CÔNG TY TNHH ĐẦU TƯ VÀ PHÁT TRIỂN CÔNG NGHỆ TESLA VIỆT NAM",
  brand: "TESLA",
  tagline: "Digital Transformation Partner",
  taxCode: "0107751231",
  address: "Số 79, Lô 4, Đường Láng Yên, Tổ 37B, Phường Hồng Hà, Hà Nội",
  founded: "07/03/2017",
  employees: 20,
  phone: "024 1234 5678",
  email: "teslavietnam2017@gmail.com",
  workingHours: "Thứ 2 - Thứ 6: 8:30 - 17:30",
  fields: [
    "Tư vấn chuyển đổi số",
    "Tư vấn quản lý dự án CNTT",
    "Tư vấn giải pháp công nghệ",
    "Tư vấn dữ liệu",
    "Tư vấn an toàn thông tin",
  ],
};

// Điều hướng chính của site.
export const navItems = [
  { label: "Trang chủ", to: "/" },
  { label: "Giới thiệu", to: "/gioi-thieu" },
  { label: "Dịch vụ", to: "/dich-vu" },
  { label: "Liên hệ", to: "/lien-he" },
];

// Ảnh placeholder (Unsplash). Đổi sang ảnh thật của doanh nghiệp khi có.
export const images = {
  hero: "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1100&q=80",
  about: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1100&q=80",
  ctaPattern: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1100&q=80",
};

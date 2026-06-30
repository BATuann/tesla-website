# Website TESLA Việt Nam

Landing page / website giới thiệu dịch vụ tư vấn chuyển đổi số cho
**CÔNG TY TNHH ĐẦU TƯ VÀ PHÁT TRIỂN CÔNG NGHỆ TESLA VIỆT NAM**.

> Lưu ý: Đây là công ty công nghệ tại Việt Nam tên TESLA, **không liên quan tới Tesla Inc.**
> Logo và nhận diện trong dự án là thiết kế riêng.

## Công nghệ

- React 18 + Vite 5
- React Router v6 (4 trang: Trang chủ / Giới thiệu / Dịch vụ / Liên hệ)
- Tailwind CSS 3
- lucide-react (icon line đồng bộ)

## Yêu cầu

- Node.js >= 18

## Cài đặt & chạy

```bash
npm install      # cài dependencies
npm run dev      # chạy dev server (mặc định http://localhost:5173)
npm run build    # build production -> thư mục dist/
npm run preview  # xem thử bản build
```

## Cấu trúc thư mục

```
src/
├── main.jsx                # entry + BrowserRouter
├── App.jsx                 # layout + routes + scroll-to-top
├── index.css               # Tailwind + base styles
├── data/
│   ├── companyInfo.js      # thông tin doanh nghiệp, menu, ảnh
│   └── services.js         # 8 dịch vụ, preview, giá trị cốt lõi
├── pages/
│   ├── Home.jsx
│   ├── About.jsx
│   ├── Services.jsx
│   └── Contact.jsx
└── components/
    ├── Header.jsx          # header cố định + hamburger
    ├── Logo.jsx            # logo riêng (icon + wordmark)
    ├── Button.jsx          # các biến thể nút
    ├── icons.jsx           # bảng ánh xạ icon
    ├── Hero.jsx
    ├── ServicePreview.jsx
    ├── ServiceCard.jsx
    ├── ServiceModal.jsx    # popup "Xem chi tiết"
    ├── ServicesGrid.jsx
    ├── AboutSection.jsx
    ├── ContactForm.jsx     # form + validate cơ bản
    ├── ContactInfo.jsx
    ├── CTASection.jsx
    └── Footer.jsx
```

## Tùy chỉnh nhanh

- **Thông tin công ty / SĐT / email / địa chỉ:** sửa `src/data/companyInfo.js`.
- **Nội dung dịch vụ:** sửa `src/data/services.js`.
- **Ảnh:** thay URL Unsplash trong `companyInfo.js` (`images`) bằng ảnh thật của doanh nghiệp.
- **Màu chủ đạo:** chỉnh trong `tailwind.config.js`
  (`navy #08266F`, `gold #FFC400`, `light #F6F9FF`).
- **Kết nối form gửi thật:** xử lý tại hàm `submit` trong `ContactForm.jsx`
  (hiện đang giả lập gửi thành công).

## Responsive

- Desktop: container tối đa 1280px, lưới dịch vụ 4 cột.
- Tablet: lưới dịch vụ 2 cột.
- Mobile: lưới 1 cột, header chuyển hamburger, hero xếp dọc, CTA full width.

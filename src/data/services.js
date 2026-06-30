// 8 nhóm dịch vụ tư vấn. `icon` trỏ tới key trong bảng iconMap (xem ServiceCard).
export const services = [
  {
    id: "01",
    icon: "strategy",
    title: "Tư vấn chiến lược chuyển đổi số",
    summary:
      "Đánh giá hiện trạng, xác định mục tiêu, xây dựng lộ trình và mô hình vận hành số phù hợp với chiến lược phát triển của doanh nghiệp.",
    details: [
      "Đánh giá hiện trạng vận hành, nhân sự, quy trình và hệ thống công nghệ.",
      "Xác định mục tiêu chuyển đổi số.",
      "Xây dựng lộ trình chuyển đổi số theo từng giai đoạn.",
      "Tư vấn mô hình tổ chức và quản trị số.",
    ],
  },
  {
    id: "02",
    icon: "process",
    title: "Tối ưu quy trình & vận hành",
    summary:
      "Chuẩn hóa, số hóa và tự động hóa quy trình nghiệp vụ nhằm nâng cao hiệu suất, giảm lãng phí và tăng khả năng phối hợp liên phòng ban.",
    details: [
      "Khảo sát và phân tích quy trình hiện tại.",
      "Chuẩn hóa quy trình nội bộ.",
      "Số hóa quy trình thủ công.",
      "Tư vấn tự động hóa nghiệp vụ.",
    ],
  },
  {
    id: "03",
    icon: "tech",
    title: "Tư vấn giải pháp công nghệ",
    summary:
      "Tư vấn lựa chọn nền tảng, phần mềm và giải pháp công nghệ phù hợp với quy mô, ngân sách và mục tiêu vận hành của tổ chức.",
    details: [
      "Tư vấn lựa chọn ERP, CRM, HRM, kế toán, bán hàng, quản lý kho.",
      "Đề xuất giải pháp Cloud, Data, AI, IoT, Automation.",
      "Tư vấn tích hợp hệ thống.",
      "Đánh giá nhà cung cấp giải pháp công nghệ.",
    ],
  },
  {
    id: "04",
    icon: "data",
    title: "Dữ liệu & báo cáo quản trị",
    summary:
      "Chuẩn hóa dữ liệu, xây dựng dashboard và hệ thống báo cáo thông minh giúp lãnh đạo ra quyết định kịp thời, chính xác hơn.",
    details: [
      "Chuẩn hóa dữ liệu từ nhiều hệ thống.",
      "Thiết kế dashboard quản trị.",
      "Xây dựng báo cáo tự động.",
      "Phân tích dữ liệu kinh doanh, tài chính, vận hành, khách hàng.",
    ],
  },
  {
    id: "05",
    icon: "project",
    title: "Tư vấn quản lý dự án và triển khai theo quy định",
    summary:
      "Hỗ trợ tổ chức trong quá trình chuẩn bị, triển khai, giám sát, kiểm thử, nghiệm thu và bàn giao dự án công nghệ thông tin/chuyển đổi số theo đúng quy định.",
    wide: true, // card rộng + bullet 2 cột
    details: [
      "Tư vấn quản lý dự án.",
      "Tư vấn lập khảo sát.",
      "Tư vấn lập báo cáo nghiên cứu khả thi.",
      "Tư vấn lập báo cáo kinh tế - kỹ thuật.",
      "Tư vấn thẩm tra.",
      "Tư vấn đấu thầu.",
      "Tư vấn giám sát.",
      "Tư vấn kiểm thử.",
    ],
  },
  {
    id: "06",
    icon: "training",
    title: "Đào tạo & thay đổi nhận thức",
    summary:
      "Đào tạo nhân sự, xây dựng tài liệu hướng dẫn và truyền thông nội bộ để đội ngũ sẵn sàng thích ứng với môi trường làm việc số.",
    details: [
      "Đào tạo sử dụng hệ thống mới.",
      "Tư vấn truyền thông nội bộ.",
      "Xây dựng tài liệu hướng dẫn.",
      "Hỗ trợ thay đổi thói quen làm việc.",
    ],
  },
  {
    id: "07",
    icon: "security",
    title: "An toàn thông tin & quản trị rủi ro",
    summary:
      "Đánh giá rủi ro, tư vấn phân quyền, bảo vệ dữ liệu và xây dựng chính sách an toàn thông tin phù hợp với hoạt động của tổ chức.",
    details: [
      "Đánh giá rủi ro an toàn thông tin.",
      "Tư vấn phân quyền truy cập dữ liệu.",
      "Tư vấn bảo mật hệ thống và tài khoản.",
      "Xây dựng quy trình sao lưu, khôi phục dữ liệu.",
    ],
  },
  {
    id: "08",
    icon: "measure",
    title: "Đo lường hiệu quả chuyển đổi số",
    summary:
      "Xây dựng bộ chỉ số đo lường, đánh giá hiệu quả triển khai và đề xuất cải tiến liên tục để tối ưu giá trị đầu tư.",
    details: [
      "Xây dựng KPI chuyển đổi số.",
      "Đo lường hiệu quả trước và sau triển khai.",
      "Đánh giá mức độ sử dụng hệ thống.",
      "Báo cáo kết quả và đề xuất cải tiến.",
    ],
  },
];

// 4 block nhỏ dưới hero (trang chủ).
export const servicePreview = [
  {
    icon: "strategy",
    title: "Tư vấn chiến lược chuyển đổi số",
    text: "Định hướng rõ ràng, lộ trình phù hợp.",
  },
  {
    icon: "process",
    title: "Tối ưu quy trình vận hành",
    text: "Chuẩn hóa, tự động hóa, nâng cao hiệu suất.",
  },
  {
    icon: "data",
    title: "Dữ liệu & báo cáo thông minh",
    text: "Khai thác dữ liệu, hỗ trợ ra quyết định.",
  },
  {
    icon: "partner",
    title: "Đồng hành hiệu quả",
    text: "Cam kết kết quả, đồng hành lâu dài.",
  },
];

// 4 giá trị cốt lõi (trang giới thiệu).
export const coreValues = [
  {
    icon: "strategy",
    title: "Tư duy chiến lược",
    text: "Định hướng đúng, giải pháp phù hợp.",
  },
  {
    icon: "experience",
    title: "Kinh nghiệm thực tiễn",
    text: "Đồng hành cùng nhiều mô hình doanh nghiệp.",
  },
  {
    icon: "team",
    title: "Đội ngũ chuyên gia",
    text: "Chuyên môn sâu, tận tâm và trách nhiệm.",
  },
  {
    icon: "commit",
    title: "Cam kết hiệu quả",
    text: "Kết quả đo lường được, đồng hành lâu dài.",
  },
];
